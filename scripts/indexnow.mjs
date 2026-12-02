#!/usr/bin/env node
/**
 * Tell IndexNow search engines (Bing, Yandex, Seznam, Naver…) which pages
 * changed, so they recrawl them without waiting for the sitemap.
 *
 * Reads the live sitemap and submits every URL whose <lastmod> is on or
 * after --since (default: yesterday, UTC). The key is public by design:
 * IndexNow checks that https://<host>/<key>.txt holds it.
 *
 *   node scripts/indexnow.mjs                 # changed since yesterday
 *   node scripts/indexnow.mjs --since 2026-12-01
 *   node scripts/indexnow.mjs --all --dry-run # list, don't send
 *
 * Exit 0 sent (or nothing to send), 1 IndexNow refused, 2 network trouble.
 */
const KEY = 'ba74240a1cd98f2989c72dd0dca49e3c';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const site = (option('--site') ?? process.env.SITE_URL ?? 'https://openappscout.com').replace(/\/+$/, '');
const host = new URL(site).host;
const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
const since = flag('--all') ? '0000-00-00' : (option('--since') ?? yesterday);
const dryRun = flag('--dry-run');

if (!/^\d{4}-\d{2}-\d{2}$/.test(since)) {
  console.error(`indexnow: --since must be YYYY-MM-DD, got "${since}"`);
  process.exit(1);
}

async function get(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'open-apps-indexnow' } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
}

let sitemap;
try {
  sitemap = await get(`${site}/sitemap.xml`);
  const served = (await get(`${site}/${KEY}.txt`)).trim();
  if (served !== KEY) {
    console.error(`indexnow: ${site}/${KEY}.txt does not hold the key`);
    process.exit(1);
  }
} catch (error) {
  console.error(`indexnow: ${error.message}`);
  process.exit(2);
}

const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, entry]) => ({
    loc: entry.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim(),
    lastmod: entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? '',
  }))
  .filter((u) => u.loc && new URL(u.loc).host === host && u.lastmod.slice(0, 10) >= since)
  .map((u) => u.loc);

if (urls.length === 0) {
  console.log(`indexnow: nothing changed since ${since}.`);
  process.exit(0);
}

if (dryRun) {
  console.log(urls.join('\n'));
  console.log(`indexnow: ${urls.length} URL(s) changed since ${since} (dry run, not sent).`);
  process.exit(0);
}

// IndexNow takes up to 10,000 URLs per request.
let res;
try {
  res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key: KEY,
      keyLocation: `${site}/${KEY}.txt`,
      urlList: urls.slice(0, 10_000),
    }),
  });
} catch (error) {
  console.error(`indexnow: ${error.message}`);
  process.exit(2);
}

// 200 and 202 both mean accepted; 202 while the key is still being checked.
if (res.status === 200 || res.status === 202) {
  console.log(`indexnow: sent ${urls.length} URL(s) changed since ${since} (${res.status}).`);
  process.exit(0);
}
console.error(`indexnow: refused with ${res.status} ${await res.text()}`);
process.exit(res.status >= 500 || res.status === 429 ? 2 : 1);
