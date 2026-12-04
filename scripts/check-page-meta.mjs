#!/usr/bin/env node
/**
 * Snippet copy on every indexable page in dist/. Google shows about 60
 * characters of a title and 155–160 of a description; past that it cuts
 * mid-word. Titles also keep one separator style and the brand rule,
 * and no page uses a repository slug as its H1. `seoDescription` in @grove-dev/astro clips anything longer
 * than 160 characters with an ellipsis, so a clipped description here
 * means the source copy (usually a record's `seo.description`) is too
 * long and has to be rewritten, not that the check is too strict.
 *
 * Every page, noindex included, is also checked for internal words
 * ("fixture", "TODO") that must never reach a visitor or a share card.
 *
 * Usage: `pnpm build && node scripts/check-page-meta.mjs`
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  BARE_LICENSE_END,
  DESCRIPTION_MAX as RECORD_DESCRIPTION_MAX,
  DESCRIPTION_MIN as RECORD_DESCRIPTION_MIN,
} from './check-content-rules.mjs';

const SITE_NAME = JSON.parse(readFileSync('data/generated/site-config.json', 'utf8')).name;
const TITLE_MAX = 65;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;
/** Counts that change with every app added never go in a title. */
const COUNT_IN_TITLE = /(?<![\w.-])\d[\d,]*\+?\s+(?:open[- ]source\s+)?(?:apps|projects|alternatives)\b/i;
/** QA and draft wording. "TODO" is matched in capitals only: to-do apps are listed. */
const INTERNAL_WORDS = /\bfixtures?\b|\blorem ipsum\b/i;
const INTERNAL_CAPS = /\bTODO\b|\bFIXME\b|\bTBD\b/;

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

function* pages(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* pages(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

/** Alternatives hubs and the collections index spend the room on a qualifier; every other page carries the brand. */
function wantsBrand(page) {
  if (page === '/collections/') return false;
  if (/^\/collections\/[^/]+-alternatives\/$/.test(page)) return false;
  return true;
}

/**
 * Text a visitor reads. Meta copy everywhere; the body only on pages
 * the site writes itself, since app and list notes may quote a
 * codebase ("a TODO referencing two issues", "lorem ipsum generators").
 */
function visibleText(html, page, title, description) {
  const meta = [...html.matchAll(/<meta (?:name|property)="(?:og|twitter):(?:title|description|image:alt)" content="([^"]*)"/g)]
    .map((match) => decode(match[1]))
    .join('\n');
  if (/^\/(?:apps|collections)\/[^/]+\//.test(page)) return `${title}\n${description}\n${meta}`;
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return `${title}\n${description}\n${meta}\n${decode(body)}`;
}

const errors = [];
let checked = 0;
let scanned = 0;
for (const file of pages('dist')) {
  const html = readFileSync(file, 'utf8');
  const page = file.slice('dist'.length).replace(/index\.html$/, '');
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');

  scanned += 1;
  const text = visibleText(html, page, title, description);
  const internal = text.match(INTERNAL_WORDS) ?? text.match(INTERNAL_CAPS);
  if (internal) errors.push(`${page}: internal word "${internal[0]}" in the page or its meta`);

  const robots = html.match(/<meta name="robots" content="([^"]*)"/i)?.[1] ?? '';
  if (/noindex/i.test(robots)) continue;
  checked += 1;

  if (title.length > TITLE_MAX) errors.push(`${page}: title is ${title.length} chars (max ${TITLE_MAX}): ${title}`);
  // One separator style: ":" inside the title, " | " before the brand.
  if (/ [–—] /.test(title)) errors.push(`${page}: title uses a dash separator: ${title}`);
  const branded = title.endsWith(` | ${SITE_NAME}`);
  if (wantsBrand(page) && !branded) errors.push(`${page}: title has no " | ${SITE_NAME}" suffix: ${title}`);
  if (!wantsBrand(page) && branded) errors.push(`${page}: alternatives hubs and indexes carry no brand suffix: ${title}`);
  const count = title.match(COUNT_IN_TITLE);
  if (count) errors.push(`${page}: title has a count that changes ("${count[0]}"): ${title}`);

  const h1 = decode(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').replace(/<[^>]+>/g, '').trim();
  if (/^[a-z0-9]+([-_][a-z0-9]+)+$/.test(h1)) errors.push(`${page}: H1 is a repo slug: ${h1}`);
  if (description.endsWith('…')) errors.push(`${page}: description is clipped — shorten the source copy`);
  else if (description.length > DESCRIPTION_MAX) errors.push(`${page}: description is ${description.length} chars`);
  if (description.length < DESCRIPTION_MIN) errors.push(`${page}: description is ${description.length} chars (min ${DESCRIPTION_MIN})`);
  if (description.includes('`')) errors.push(`${page}: description contains a code span`);
  if (BARE_LICENSE_END.test(description)) errors.push(`${page}: description ends on a bare license id: ${description}`);

  // An app page's description is the record's `seo.description`.
  const isRecord = /^\/apps\/(?!page\/)[^/]+\/$/.test(page);
  if (isRecord && (description.length < RECORD_DESCRIPTION_MIN || description.length > RECORD_DESCRIPTION_MAX)) {
    errors.push(
      `${page}: app description is ${description.length} chars (${RECORD_DESCRIPTION_MIN}–${RECORD_DESCRIPTION_MAX})`,
    );
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s) on ${checked} indexable pages (${scanned} pages scanned).`);
  process.exit(1);
}
console.log(`Page meta OK on ${checked} indexable pages (${scanned} pages scanned for internal words).`);
