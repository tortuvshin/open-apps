import assert from 'node:assert/strict';
import { test } from 'node:test';
import { permanentRedirect } from './index.js';

const redirect = (href) => permanentRedirect(new URL(href));

test('http goes to https', () => {
  assert.equal(redirect('http://openappscout.com/apps/zed/'), 'https://openappscout.com/apps/zed/');
});

test('a page path gets its trailing slash, keeping the query', () => {
  assert.equal(redirect('https://openappscout.com/apps/zed'), 'https://openappscout.com/apps/zed/');
  assert.equal(
    redirect('https://openappscout.com/apps?tag=rust'),
    'https://openappscout.com/apps/?tag=rust',
  );
});

test('index.html goes to its directory', () => {
  assert.equal(redirect('https://openappscout.com/index.html'), 'https://openappscout.com/');
  assert.equal(redirect('https://openappscout.com/apps/zed/index.html'), 'https://openappscout.com/apps/zed/');
});

test('canonical URLs and files are left alone', () => {
  assert.equal(redirect('https://openappscout.com/'), null);
  assert.equal(redirect('https://openappscout.com/apps/zed/'), null);
  assert.equal(redirect('https://openappscout.com/apps/?sort=new'), null);
  assert.equal(redirect('https://openappscout.com/og/home.png'), null);
});
