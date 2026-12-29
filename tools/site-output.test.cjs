const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const path = require('node:path');
const { readEnglishSlugs } = require('./english-slugs.cjs');

const origin = 'https://blog.poychang.net';
const read = route => fs.readFileSync('public/' + route, 'utf8');
const slugs = readEnglishSlugs(path.resolve(__dirname, '..'));
const hrefs = html => [...html.matchAll(/\bhref="([^"]+)"/g)].map(match => match[1]);
const xmlUrls = xml => [...xml.matchAll(/<url>([^<]+)<\/url>/g)].map(match => match[1].replace(/^\/+/, '/'));

function englishIndexLinks() {
  const pagination = 'public/en/page';
  const pages = fs.existsSync(pagination)
    ? fs.readdirSync(pagination, { withFileTypes: true })
        .filter(entry => entry.isDirectory() && /^\d+$/.test(entry.name))
        .map(entry => 'en/page/' + entry.name + '/index.html')
    : [];
  return new Set(['en/index.html', ...pages].flatMap(page => hrefs(read(page))));
}

function checkPair(slug) {
  const path = slug ? slug + '/' : '';
  const zh = read(path + 'index.html');
  const en = read('en/' + path + 'index.html');
  const zhUrl = origin + '/' + path;
  const enUrl = origin + '/en/' + path;
  assert.match(zh, /<html lang=zh(?:-|>)/);
  assert.match(en, /<html lang=en>/);
  if (!slug) {
    assert.match(zh, /<a class="site-language" href="\/en\/"[^>]*>English<\/a>/);
    assert.match(en, /<a class="site-language" href="\/"[^>]*>繁體中文<\/a>/);
    for (const html of [zh, en]) {
      assert.doesNotMatch(html.match(/<div id="nav">[\s\S]*?<\/div>/)[0], /class="site-language"/);
    }
  } else {
    assert.doesNotMatch(zh, /class="site-language"/);
    assert.doesNotMatch(en, /class="site-language"/);
  }
  for (const html of [zh, en]) {
    assert.ok(html.includes('hreflang="zh-TW" href="' + zhUrl + '"'));
    assert.ok(html.includes('hreflang="en" href="' + enUrl + '"'));
  }
  assert.ok(zh.includes('rel="canonical" href="' + zhUrl + '"'));
  assert.ok(en.includes('rel="canonical" href="' + enUrl + '"'));
}

test('home pages and translated articles have homepage-only language controls and reciprocal SEO metadata', () => {
  for (const slug of ['git-in-the-age-of-ai', 'finding-the-freedom-to-annotate-with-ebooks', 'pwa-in-the-ai-era']) {
    assert.ok(slugs.includes(slug), 'missing requested translation: ' + slug);
  }
  checkPair('');
  slugs.forEach(checkPair);
});

test('each edition has an isolated index; untranslated posts remain at the root', () => {
  const enSearch = read('en/search.xml');
  const zhUrls = new Set(xmlUrls(read('search.xml')));
  const translated = new Set(slugs.map(slug => '/' + slug + '/'));
  assert.deepEqual(xmlUrls(enSearch).sort(), [...translated].map(url => '/en' + url).sort());
  assert.ok(![...zhUrls].some(url => url.startsWith('/en/')), 'English URL leaked into Chinese search');
  const indexLinks = englishIndexLinks();
  for (const url of translated) {
    assert.ok(zhUrls.has(url), 'missing original in Chinese search: ' + url);
    assert.ok(indexLinks.has('/en' + url), 'missing translation across English index pages: ' + url);
  }

  const zhOnly = [...zhUrls].find(url => !translated.has(url));
  if (zhOnly) {
    const file = decodeURIComponent(zhOnly.slice(1)) + 'index.html';
    assert.ok(!fs.existsSync('public/en/' + file), 'untranslated post was published in English: ' + zhOnly);
    const html = read(file);
    assert.doesNotMatch(html, /class="site-language"/);
    assert.doesNotMatch(html, /<link\b(?=[^>]*\brel="?alternate"?\b)(?=[^>]*\bhreflang="en")[^>]*>/, 'untranslated post advertises an English alternate: ' + zhOnly);
  }
});

test('English navigation, theme assets and sitemap are generated', () => {
  for (const file of ['about.html', 'category.html', 'search.html', 'archives/index.html', 'css/style.css', 'js/search.js', 'images/logo.png']) {
    assert.ok(fs.statSync('public/en/' + file).size > 0, 'missing /en/' + file);
  }
  for (const file of ['about/index.html', 'en/about.html', 'page/2/index.html']) {
    assert.doesNotMatch(read(file), /class="site-language"/);
  }
  assert.ok(read('en/search.html').includes('var path = "/en/"'));
  assert.ok(read('en/search.xml').includes('&lt;install&gt;'));
  const sitemap = read('en/sitemap.xml');
  for (const slug of slugs) assert.ok(sitemap.includes(origin + '/en/' + slug + '/'));
  assert.ok(read('robots.txt').includes(origin + '/en/sitemap.xml'));
});
