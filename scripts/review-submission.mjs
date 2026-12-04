#!/usr/bin/env node
/**
 * Render the "submission review" comment for a pull request that adds or
 * changes app records.
 *
 * Usage: node scripts/review-submission.mjs --out review.md <file>...
 *
 * The workflow copies ONLY the PR's record files into a checkout of main,
 * so everything here runs main's code on the PR's data. For each changed
 * record it reports the facts a reviewer would otherwise open files for:
 * taxonomy, links, duplicate repository, repository status and licence,
 * install-channel reachability, and whether a written review is present.
 *
 * Verdicts:
 * - blocked             — grove check errors, a duplicate, or a missing repository
 * - needs human review  — anything unknown, unreachable or missing
 * - ready               — every automated check passed; a human still decides
 *
 * Anything the script could not check (rate limit, no token, network) is
 * reported as "unknown", never as a pass. Exit status is always 0.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { basename } from 'node:path';
import { loadConfig, loadNormalizedRecords, validateProject } from '@grove-dev/core';
import { parse as parseYaml } from 'yaml';
import { checkRecord, DESCRIPTION_MAX, DESCRIPTION_MIN, TITLE_MAX } from './check-content-rules.mjs';

const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const out = outIndex >= 0 ? args[outIndex + 1] : 'review.md';
const files = args.filter((a, i) => a !== '--out' && i !== outIndex + 1 && /\.(md|ya?ml)$/.test(a));
const token = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN;

const PASS = '✅';
const FAIL = '❌';
const UNKNOWN = '❔';
const WARN = '⚠️';

function frontmatterOf(path) {
  const text = readFileSync(path, 'utf8');
  if (path.endsWith('.md')) {
    const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) return { data: null, body: text };
    return { data: parseYaml(match[1]) ?? {}, body: match[2] ?? '' };
  }
  return { data: parseYaml(text) ?? {}, body: '' };
}

async function github(path) {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (res.status === 404) return { status: 'missing' };
    if (!res.ok) return { status: 'unknown', reason: `GitHub ${res.status}` };
    return { status: 'ok', data: await res.json() };
  } catch (error) {
    return { status: 'unknown', reason: error.message };
  }
}

async function reachable(url) {
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
      headers: { 'User-Agent': 'Mozilla/5.0 (submission-review)' },
    });
    if (res.ok) return { mark: PASS, note: `${res.status}` };
    if (res.status === 403 || res.status === 429) return { mark: UNKNOWN, note: `${res.status} (bot-blocked?)` };
    return { mark: FAIL, note: `${res.status}` };
  } catch (error) {
    return { mark: UNKNOWN, note: error.name === 'TimeoutError' ? 'timeout' : 'network error' };
  }
}

const config = await loadConfig();
const validation = await validateProject(config);
const { records: existing } = await loadNormalizedRecords(config, process.cwd());

const sections = [];
let worst = 'ready';
const bump = (verdict) => {
  const order = ['ready', 'needs human review', 'blocked'];
  if (order.indexOf(verdict) > order.indexOf(worst)) worst = verdict;
};

for (const file of files) {
  const slug = basename(file).replace(/\.(md|ya?ml)$/, '');
  if (!existsSync(file)) {
    sections.push(`### \`${slug}\`\n\nRemoved in this PR — a maintainer should confirm the removal.`);
    bump('needs human review');
    continue;
  }
  let parsed;
  try {
    parsed = frontmatterOf(file);
  } catch (error) {
    // Broken YAML is the submitter's to fix: say where, don't crash.
    const where = error.linePos?.[0] ? ` (line ${error.linePos[0].line + 1} of the file)` : '';
    sections.push(
      `### \`${slug}\`\n\n${FAIL} The frontmatter is not valid YAML${where}: ${String(error.message).split('\n')[0].replace(/ at line \d+, column \d+:?$/, '')}.\n\n` +
        'A value that contains `: ` needs quotes, e.g. `summary: "A tool: it does X"`.',
    );
    bump('blocked');
    continue;
  }
  const { data, body } = parsed;
  if (!data || typeof data !== 'object' || !data.name) {
    // A Markdown file without record frontmatter is a review body for a
    // YAML record, or not a record at all.
    sections.push(`### \`${slug}\`\n\n${WARN} No record frontmatter (\`name\`) — not reviewed as a record.`);
    bump('needs human review');
    continue;
  }

  const rows = [];
  const add = (check, mark, note, verdict) => {
    rows.push(`| ${check} | ${mark} | ${note} |`);
    if (verdict) bump(verdict);
  };

  const issues = [...validation.errors, ...validation.warnings].filter(
    (issue) => issue.record === slug || issue.slug === slug || String(issue.message ?? '').includes(slug),
  );
  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity !== 'error');
  add(
    'grove check',
    errors.length ? FAIL : warnings.length ? WARN : PASS,
    errors.length || warnings.length
      ? [...errors, ...warnings].map((i) => `\`${i.code}\` ${i.message}`).join('<br>')
      : 'no errors or warnings',
    errors.length ? 'blocked' : warnings.length ? 'needs human review' : undefined,
  );

  const repoUrl = String(data.repoUrl ?? '');
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  const fullName = match ? `${match[1]}/${match[2].replace(/\.git$/, '')}`.toLowerCase() : '';
  const duplicate = existing.find(
    (entry) =>
      entry.slug !== slug &&
      String(entry.record?.repoUrl ?? '')
        .toLowerCase()
        .replace(/\.git$|\/+$/g, '')
        .endsWith(`github.com/${fullName}`),
  );
  add(
    'Duplicate',
    !fullName ? UNKNOWN : duplicate ? FAIL : PASS,
    !fullName ? 'repoUrl is not a GitHub repository' : duplicate ? `already listed as \`${duplicate.slug}\`` : 'not listed yet',
    !fullName ? 'needs human review' : duplicate ? 'blocked' : undefined,
  );

  let repoFacts = null;
  if (fullName) {
    const repo = await github(`/repos/${fullName}`);
    if (repo.status === 'missing') {
      add('Repository', FAIL, 'not found or private', 'blocked');
    } else if (repo.status === 'unknown') {
      add('Repository', UNKNOWN, repo.reason, 'needs human review');
    } else {
      const r = repo.data;
      repoFacts = r;
      add('Repository', PASS, `${r.stargazers_count}★ · last push ${String(r.pushed_at).slice(0, 10)}`);
      add('Archived', r.archived ? FAIL : PASS, r.archived ? 'archived' : 'active', r.archived ? 'needs human review' : undefined);
      const spdx = r.license?.spdx_id;
      add(
        'Licence',
        !spdx || spdx === 'NOASSERTION' ? WARN : PASS,
        spdx && spdx !== 'NOASSERTION' ? spdx : 'GitHub could not identify an open-source licence',
        !spdx || spdx === 'NOASSERTION' ? 'needs human review' : undefined,
      );
    }
  }

  add(
    'Taxonomy',
    data.category && data.stack ? PASS : WARN,
    `category \`${data.category ?? '—'}\` · stack \`${data.stack ?? '—'}\` · platforms ${(data.platforms ?? []).join(', ') || '—'}`,
    data.category && data.stack ? undefined : 'needs human review',
  );

  const channels = data.distribution?.channels ?? [];
  if (channels.length === 0) {
    add('Install channels', '—', 'none given (optional)');
  } else {
    for (const channel of channels) {
      const result = channel.url ? await reachable(channel.url) : { mark: FAIL, note: 'no URL' };
      add(
        `Channel: ${channel.label ?? channel.type}`,
        result.mark,
        `${result.note} · ${channel.url ?? ''} · ${channel.verified ? 'marked verified' : 'unverified (reviewer approves)'}`,
        result.mark === PASS ? undefined : 'needs human review',
      );
    }
  }

  const words = body.replace(/<!--[\s\S]*?-->/g, '').split(/\s+/).filter(Boolean).length;
  const todo = /\b(TODO|TBD)\b/.test(body);
  add(
    'Written review',
    words >= 80 && !todo ? PASS : WARN,
    words === 0 ? 'none — the page will show only the frontmatter lines' : `${words} words${todo ? ' · contains TODO/TBD' : ''}`,
    words >= 80 && !todo ? undefined : 'needs human review',
  );
  add(
    'Why listed / caveats',
    (data.whyListed ?? []).length ? PASS : WARN,
    `${(data.whyListed ?? []).length} why-listed · ${(data.bestFor ?? []).length} best-for · ${(data.caveats ?? []).length} caveats`,
    (data.whyListed ?? []).length ? undefined : 'needs human review',
  );

  // House rules the page check (scripts/check-page-meta.mjs) and
  // CONTRIBUTING.md enforce, flagged here so the contributor can fix them
  // before a maintainer looks.
  const caveats = (data.caveats ?? []).map(String);
  if (repoFacts) {
    const ageMonths = (Date.now() - Date.parse(repoFacts.created_at)) / (30.4 * 864e5);
    const stars = repoFacts.stargazers_count ?? 0;
    const needsMaturity = stars < 100 || ageMonths < 6;
    const hasMaturity = /young project|small community|early-stage|first release/i.test(caveats[0] ?? '');
    const needsException = stars < 50;
    const hasException = caveats.some((c) => /exception to the 50-star guideline/i.test(c));
    const ok = (!needsMaturity || hasMaturity) && (!needsException || hasException);
    add(
      'Maturity caveat',
      ok ? PASS : WARN,
      ok
        ? needsMaturity
          ? 'first caveat says the project is young or small'
          : 'not needed'
        : needsException
          ? 'under 50★: the first caveat should say why it is listed anyway ("Young project (first release …), listed as an exception to the 50-star guideline because …")'
          : 'under 100★ or under 6 months old: the first caveat should say the project is young or small',
      ok ? undefined : 'needs human review',
    );
  }

  const title = String(data.seo?.title ?? '');
  const titleOk = title && !/ [–—-] /.test(title) && title.length <= TITLE_MAX && !/\|/.test(title);
  add(
    'Search title',
    titleOk ? PASS : WARN,
    title
      ? `${title.length} chars${titleOk ? '' : ` · use "Name: Open Source …", ${TITLE_MAX} characters at most, no " | Open App Scout"`}`
      : `missing \`seo.title\` ("Name: Open Source …", ${TITLE_MAX} characters at most)`,
    titleOk ? undefined : 'needs human review',
  );
  const snippet = String(data.seo?.description ?? data.description ?? '');
  const snippetOk =
    snippet.length >= DESCRIPTION_MIN && snippet.length <= DESCRIPTION_MAX && !snippet.includes('`');
  add(
    'Search description',
    snippetOk ? PASS : WARN,
    `${snippet.length} chars${snippetOk ? '' : ` · keep \`seo.description\` between ${DESCRIPTION_MIN} and ${DESCRIPTION_MAX} characters, starting with the name, no code spans`}`,
    snippetOk ? undefined : 'needs human review',
  );

  const tags = (data.tags ?? []).map(String);
  const implied = new Set([data.category, data.stack, ...(data.platforms ?? [])].filter(Boolean).map(String));
  const noise = tags.filter(
    (t) =>
      implied.has(t) ||
      /^(open-?source|oss|foss|app|apps|application|real-app|desktop-app|mobile-app|web-app|cross-platform|desktop|mobile|mit|gpl.*|agpl.*|apache.*|hacktoberfest)$/.test(t),
  );
  const tagsOk = tags.length >= 3 && tags.length <= 8 && noise.length === 0;
  add(
    'Tags',
    tagsOk ? PASS : WARN,
    tagsOk
      ? tags.join(', ')
      : `${tags.length} tag(s)${noise.length ? ` · drop ${noise.map((t) => `\`${t}\``).join(', ')} (the page already shows category, stack and platforms)` : ''} · use 3–8 tags for what the app does`,
    tagsOk ? undefined : 'needs human review',
  );

  const stale = `${body}\n${caveats.join('\n')}`.match(
    /\b\d[\d,.]*k?\s+(?:GitHub\s+)?(?:stars|★|downloads|installs|forks|contributors|open issues|open PRs)\b/i,
  );
  if (stale) {
    add('Counts in copy', WARN, `"${stale[0]}" goes stale; the page shows live GitHub numbers`, 'needs human review');
  }

  // The rest of the copy rules (scripts/check-content-rules.mjs):
  // "Review" and "Alternative" claims, "best" and years, bare license
  // endings, code formatting and paths in the header bullets.
  const copyProblems = checkRecord(slug, data, body).filter(
    (problem) => !['counts in copy', 'maturity caveat'].includes(problem.rule),
  );
  if (copyProblems.length > 0) {
    add(
      'Copy rules',
      WARN,
      copyProblems.map((problem) => problem.message).join(' · '),
      'needs human review',
    );
  }

  sections.push(
    [
      `### ${data.name} (\`${slug}\`)`,
      '',
      `${repoUrl}${data.links?.website ? ` · ${data.links.website}` : ''}`,
      '',
      '| Check | | Result |',
      '|---|---|---|',
      ...rows,
    ].join('\n'),
  );
}

const verdictLine = {
  ready: `**Verdict: ready** — every automated check passed. A maintainer still decides.`,
  'needs human review': `**Verdict: needs human review** — see ${WARN} / ${UNKNOWN} rows.`,
  blocked: `**Verdict: blocked** — see ${FAIL} rows.`,
}[worst];

const markdown = [
  '## Submission review',
  '',
  files.length === 0 ? 'No record files changed.' : verdictLine,
  '',
  ...sections.flatMap((s) => [s, '']),
  '<details><summary>Reviewer checklist</summary>',
  '',
  '- [ ] A real, usable app (not a library, template or demo)',
  '- [ ] Category, stack and platforms are right',
  '- [ ] The review says something the GitHub description does not',
  '- [ ] Install channels open the right app (then mark them `verified: true`)',
  '- [ ] Below 50★: actively developed and worth it, with the reason in the first caveat',
  '',
  '</details>',
  '',
  '> **After merge:** the app page offers a "Featured on Open App Scout" README badge, and links from it to your site carry `ref=openappscout.com`. Add `submittedBy: <your GitHub login>` to the frontmatter to be credited on the page.',
  '',
  `<sub>${UNKNOWN} = could not be checked (rate limit, network, bot blocking) — never counted as a pass. Updated on every push.</sub>`,
].join('\n');

writeFileSync(out, `${markdown}\n`);
console.log(markdown);
