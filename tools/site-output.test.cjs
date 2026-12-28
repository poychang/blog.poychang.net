const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');

const origin = 'https://blog.poychang.net';
const read = route => fs.readFileSync('public/' + route, 'utf8');
const slugs = fs.readdirSync('source-en/_posts')
  .filter(name => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(name))
  .map(name => name.slice(0, -3));
const hrefs = html => [...html.matchAll(/\bhref="([^"]+)"/g)].map(match => match[1]);
const xmlUrls = xml => [...xml.matchAll(/<url>([^<]+)<\/url>/g)].map(match => match[1]);

function checkPair(slug) {
  const path = slug ? slug + '/' : '';
  const zh = read(path + 'index.html');
  const en = read('en/' + path + 'index.html');
  const zhUrl = origin + '/' + path;
  const enUrl = origin + '/en/' + path;
  assert.match(zh, /<html lang=zh(?:-|>)/);
  assert.match(en, /<html lang=en>/);
  assert.ok(hrefs(zh).includes('/en/' + path));
  assert.ok(hrefs(en).includes('/' + path));
  for (const html of [zh, en]) {
    assert.ok(html.includes('hreflang="zh-TW" href="' + zhUrl + '"'));
    assert.ok(html.includes('hreflang="en" href="' + enUrl + '"'));
  }
  assert.ok(zh.includes('rel="canonical" href="' + zhUrl + '"'));
  assert.ok(en.includes('rel="canonical" href="' + enUrl + '"'));
}

test('home pages and translated articles have reciprocal language links and canonical URLs', () => {
  for (const slug of ['git-in-the-age-of-ai', 'finding-the-freedom-to-annotate-with-ebooks', 'pwa-in-the-ai-era']) {
    assert.ok(slugs.includes(slug), 'missing requested translation: ' + slug);
  }
  checkPair('');
  slugs.forEach(checkPair);
});

test('each edition has an isolated index; untranslated posts remain at the root', () => {
  const home = hrefs(read('en/index.html'));
  const enSearch = read('en/search.xml');
  const zhSearch = read('search.xml');
  const zhOnly = 'github-agents-tab-beginners';
  assert.deepEqual(xmlUrls(enSearch).sort(), slugs.map(x => '/en/' + x + '/').sort());
  assert.ok(xmlUrls(zhSearch).map(x => x.replace(/^\/\//, '/')).includes('/' + zhOnly + '/'));
  assert.ok(!xmlUrls(zhSearch).some(x => x.startsWith('/en/')));
  assert.ok(!fs.existsSync('public/en/' + zhOnly + '/index.html'));
  assert.ok(hrefs(read(zhOnly + '/index.html')).includes('/en/'));
  for (const slug of slugs) assert.ok(home.includes('/en/' + slug + '/'));
});

test('English navigation, theme assets and sitemap are generated', () => {
  for (const file of ['about.html', 'category.html', 'search.html', 'archives/index.html', 'css/style.css', 'js/search.js', 'images/logo.png']) {
    assert.ok(fs.statSync('public/en/' + file).size > 0, 'missing /en/' + file);
  }
  assert.ok(read('en/search.html').includes('var path = "/en/"'));
  assert.ok(read('en/search.xml').includes('&lt;install&gt;'));
  const sitemap = read('en/sitemap.xml');
  for (const slug of slugs) assert.ok(sitemap.includes(origin + '/en/' + slug + '/'));
  assert.ok(read('robots.txt').includes(origin + '/en/sitemap.xml'));
});
