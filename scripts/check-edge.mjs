#!/usr/bin/env node
/**
 * Checks the live site's edge rules: the 301s from worker/index.js and
 * public/_redirects, the 404 page, cache headers from public/_headers and
 * the robots header on parameter URLs. These are decided by Cloudflare at
 * request time, so the build cannot see them; this script asks the live
 * site instead.
 *
 * Exit 0: all good. Exit 1: a rule is wrong. Exit 2: the site could not
 * be reached (network trouble, not a broken rule).
 *
 * Usage: `node scripts/check-edge.mjs [origin]` (default https://openappscout.com)
 */
const origin = (process.argv[2] ?? 'https://openappscout.com').replace(/\/$/, '');

async function get(path, { retry = true } = {}) {
  try {
    return await fetch(path.startsWith('http') ? path : `${origin}${path}`, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    if (retry) return get(path, { retry: false });
    console.error(`unreachable ${path}: ${error.message}`);
    process.exit(2);
  }
}

const failures = [];
const expect = (label, ok, detail) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${ok ? '' : ` — ${detail}`}`);
  if (!ok) failures.push(label);
};
const location = (response, path) =>
  response.headers.get('location') ? new URL(response.headers.get('location'), `${origin}${path}`).href : '';

async function redirects(path, to) {
  const response = await get(path);
  const target = location(response, path);
  expect(`${path} → ${to}`, response.status === 301 && target === `${origin}${to}`, `${response.status} ${target}`);
}

async function status(path, code, { bodyHas } = {}) {
  const response = await get(path);
  const body = await response.text();
  const ok = response.status === code && (!bodyHas || body.includes(bodyHas));
  expect(`${path} answers ${code}${bodyHas ? ` with ${bodyHas}` : ''}`, ok, `${response.status}`);
}

async function header(path, name, pattern) {
  const response = await get(path);
  await response.arrayBuffer();
  const value = response.headers.get(name) ?? '';
  expect(`${path} ${name}`, pattern.test(value), value || '(missing)');
}

// Canonical redirects.
await redirects('/apps/zed', '/apps/zed/');
await redirects('/apps/zed/index.html', '/apps/zed/');
await redirects('/index.html', '/');
await redirects('/apps/opentag/', '/apps/openmeld/');
await redirects('/contributors/', '/community/');
await redirects('/collections/actively-maintained-flutter-apps/', '/stacks/flutter/');

// Pages that do not exist get the not-found page with a 404.
await status('/does-not-exist/', 404, { bodyHas: '<h1' });
await status('/apps/swiftterm/', 404, { bodyHas: '<h1' });
await status('/apps/zed/', 200);

// Parameter URLs are kept out of the index; their links are followed.
await header('/apps/?sort=recently-added', 'x-robots-tag', /noindex,\s*follow/);

// Cache rules from public/_headers.
const home = await (await get('/')).text();
const asset = home.match(/\/_astro\/[^"']+\.css/)?.[0];
if (asset) await header(asset, 'cache-control', /immutable/);
else expect('home page links a hashed stylesheet', false, 'none found');
await header('/og/home.png', 'cache-control', /max-age=86400/);
await header('/llms.txt', 'content-type', /text\/plain/);

// robots.txt still points at the sitemap and blocks nothing site-wide.
const robots = await (await get('/robots.txt')).text();
expect('robots.txt lists the sitemap', /^Sitemap: /m.test(robots), 'no Sitemap line');
expect('robots.txt does not block the site', !/^Disallow:\s*\/\s*$/m.test(robots), 'Disallow: /');

console.log(failures.length === 0 ? 'edge: all checks passed.' : `edge: ${failures.length} check(s) failed.`);
process.exit(failures.length === 0 ? 0 : 1);
