#!/usr/bin/env node
/**
 * Copy rules from CONTRIBUTING.md ("Search titles and descriptions") that
 * a schema cannot express, checked on every record file and on the built
 * home and collection pages.
 *
 * Errors fail `pnpm seo:check`; warnings are printed so they can be fixed
 * over time. `scripts/review-submission.mjs` runs the same rules on the
 * records a pull request touches.
 *
 * Usage: `pnpm build && node scripts/check-content-rules.mjs`
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const RECORDS = 'content/records';
const CACHE = 'data/cache/github';

/** Counts that change every day and belong on the page, not in the copy. */
const LIVE_COUNT =
  /\b\d[\d,.]*\s?k?\+?\s+(?:GitHub\s+)?(?:stars?|forks|downloads|installs|commits|contributors)\b/i;
const DATED_TITLE = /\b(?:best|top)\b|\b20\d\d\b/i;
const TITLE_SEPARATOR = /\||\s-\s|[–—]/;
const BARE_LICENCE_END =
  /\b(?:MIT|GPL-[23]\.0|AGPL-3\.0|LGPL-[23]\.[01]|Apache-2\.0|MPL-2\.0|BSD-[23]-Clause|ISC|AAL)\.?$/;
const MATURITY_CAVEAT = /young project|early-stage|small community|first release/i;

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  return match ? { data: parse(match[1]) ?? {}, body: text.slice(match[0].length) } : null;
}

function stars(slug) {
  const file = join(CACHE, `${slug}.json`);
  if (!existsSync(file)) return undefined;
  return JSON.parse(readFileSync(file, 'utf8')).github?.repository?.stargazers_count;
}

/** One record's problems as `{ level, rule, message }`. */
export function checkRecord(slug, data, body) {
  const problems = [];
  const add = (level, rule, message) => problems.push({ level, rule, message });
  const seo = data.seo ?? {};
  const title = typeof seo.title === 'string' ? seo.title.trim() : '';
  const description = typeof seo.description === 'string' ? seo.description.trim() : '';
  const reviewed = data.curation?.reviewed === true;
  const evidencedAlternative = (data.relations ?? []).some(
    (relation) => relation.type === 'alternative-to' && relation.evidence,
  );

  if (!title) add('warning', 'search title', 'no seo.title');
  else {
    if (title.length > 48) add('error', 'search title', `seo.title is ${title.length} chars (max 48)`);
    if (DATED_TITLE.test(title)) add('error', 'search title', `seo.title has "best", "top" or a year: ${title}`);
    if (TITLE_SEPARATOR.test(title)) add('error', 'search title', `seo.title uses "|" or a dash: ${title}`);
    if (/\breview\b/i.test(title) && !reviewed) {
      add('error', 'search title', 'seo.title says "Review" but the record is not reviewed');
    }
    if (/\balternative\b/i.test(title) && !evidencedAlternative) {
      add('error', 'search title', 'seo.title says "Alternative" without an alternative-to relation with evidence');
    }
  }

  if (!description) add('warning', 'search description', 'no seo.description');
  else {
    if (description.length > 160) add('error', 'search description', `seo.description is ${description.length} chars (max 160)`);
    if (description.length < 110) add('warning', 'search description', `seo.description is ${description.length} chars (aim for 120–155)`);
    if (description.includes('`')) add('error', 'search description', 'seo.description has code formatting');
    if (BARE_LICENCE_END.test(description)) add('warning', 'search description', 'seo.description ends on a bare licence id');
  }

  if (String(data.summary ?? '').includes('`')) add('error', 'summary', 'summary has code formatting');

  const copy = [
    data.summary,
    data.description,
    seo.title,
    seo.description,
    ...(data.whyListed ?? []),
    ...(data.bestFor ?? []),
    ...(data.caveats ?? []),
    body,
  ]
    .filter(Boolean)
    .join('\n');
  const count = copy.match(LIVE_COUNT);
  if (count) add('error', 'counts in copy', `"${count[0]}" — stars, downloads and commits are shown live`);

  const starCount = stars(slug);
  if (typeof starCount === 'number' && starCount < 100) {
    const first = (data.caveats ?? [])[0] ?? '';
    if (!MATURITY_CAVEAT.test(first)) {
      add('warning', 'maturity caveat', 'under 100 stars: the first caveat should say the project is young or small');
    }
  }
  return problems;
}

/** Adult-content apps never headline the home page or an indexed list. */
function checkShowcase(adultSlugs) {
  const problems = [];
  if (!existsSync('dist')) return problems;
  const pages = ['dist/index.html'];
  if (existsSync('dist/collections')) {
    for (const entry of readdirSync('dist/collections', { withFileTypes: true })) {
      if (entry.isDirectory()) pages.push(join('dist/collections', entry.name, 'index.html'));
    }
  }
  for (const page of pages) {
    if (!existsSync(page)) continue;
    const html = readFileSync(page, 'utf8');
    const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
    if (/noindex/.test(robots) && page !== 'dist/index.html') continue;
    for (const slug of adultSlugs) {
      if (html.includes(`href="/apps/${slug}/"`)) {
        problems.push({ level: 'error', rule: 'showcase', message: `${page.slice(4)} links ${slug}, which is tagged adult` });
      }
    }
  }
  return problems;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const errors = [];
  const warnings = [];
  const adult = [];
  for (const file of readdirSync(RECORDS).filter((name) => name.endsWith('.md')).sort()) {
    const slug = file.slice(0, -3);
    const parsed = frontmatter(readFileSync(join(RECORDS, file), 'utf8'));
    if (!parsed) continue;
    if ((parsed.data.tags ?? []).includes('adult')) adult.push(slug);
    for (const problem of checkRecord(slug, parsed.data, parsed.body)) {
      (problem.level === 'error' ? errors : warnings).push(`${slug}: ${problem.rule}: ${problem.message}`);
    }
  }
  for (const problem of checkShowcase(adult)) errors.push(`${problem.rule}: ${problem.message}`);

  for (const line of warnings) console.log(`warning ${line}`);
  for (const line of errors) console.log(`error ${line}`);
  console.log(`content-rules: ${errors.length} error(s), ${warnings.length} warning(s).`);
  if (errors.length > 0) process.exit(1);
}
