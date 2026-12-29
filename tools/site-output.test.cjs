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

test('home pages and translated articles have reciprocal SEO metadata with no visible language control on articles', () => {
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
  assert.ok(read('en/search.html').includes('var path = "/en/"'));
  assert.ok(read('en/search.xml').includes('&lt;install&gt;'));
  const sitemap = read('en/sitemap.xml');
  for (const slug of slugs) assert.ok(sitemap.includes(origin + '/en/' + slug + '/'));
  assert.ok(read('robots.txt').includes(origin + '/en/sitemap.xml'));
});

function checkSwitch(file, target) {
  const html = read(file);
  const links = [...html.matchAll(/<a class="site-language" href="([^"]+)"/g)];
  assert.deepEqual(links.map(match => match[1]), [target], file);
  assert.doesNotMatch(html.match(/<div id="nav">[\s\S]*?<\/div>/)[0], /class="site-language"/);
  assert.ok(fs.existsSync('public' + target + (target.endsWith('/') ? 'index.html' : '')), target);
}

test('non-article navigation switches to the corresponding edition without dead links', () => {
  for (const [zh, en] of [
    ['/about/', '/en/about.html'],
    ['/archives/', '/en/archives/'],
    ['/category.html', '/en/category.html'],
    ['/search.html', '/en/search.html'],
  ]) {
    checkSwitch(zh.slice(1) + (zh.endsWith('/') ? 'index.html' : ''), en);
    checkSwitch(en.slice(1) + (en.endsWith('/') ? 'index.html' : ''), zh);
  }
  checkSwitch('page/2/index.html', '/en/');
  checkSwitch('archives/2026/index.html', '/en/archives/');
});

test('About has localized biographies and shared profile information', () => {
  const zh = read('about/index.html');
  const en = read('en/about.html');
  assert.match(zh, /來自台灣的軟體開發者/);
  assert.match(en, /software developer from Taiwan/);
  for (const html of [zh, en]) {
    assert.match(html, /class="post about-page"/);
    for (const item of ['STUDY4', '.NET Conf', '500', 'poypost@gmail.com', '/assets/images/mvp_logo.png', 'https://ghchart.rshah.org/poychang']) {
      assert.ok(html.includes(item), item);
    }
  }
});

test('both editions share the same width shell and About uses the theme grid', () => {
  const pairs = [
    ['index.html', 'en/index.html'],
    ['about/index.html', 'en/about.html'],
    ['archives/index.html', 'en/archives/index.html'],
    ['category.html', 'en/category.html'],
    ['search.html', 'en/search.html'],
    ['pwa-in-the-ai-era/index.html', 'en/pwa-in-the-ai-era/index.html'],
  ];
  for (const file of pairs.flat()) {
    assert.match(read(file), /<body class="max-width mx-auto px3\b/, file);
  }
  for (const root of ['', 'en/']) {
    assert.match(read(root + 'css/style.css'), /scrollbar-gutter:\s*stable/);
  }
  for (const file of pairs[1]) {
    const html = read(file);
    assert.match(html, /class="about-profile"/);
    assert.doesNotMatch(html, /bootstrap-grid\.min\.css/);
  }
});
