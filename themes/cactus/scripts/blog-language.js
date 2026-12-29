const fs = require('node:fs');
const path = require('node:path');

const { readEnglishSlugs } = require(path.join(hexo.base_dir, 'tools/english-slugs.cjs'));

const postsDir = path.join(hexo.base_dir, 'source-en', '_posts');
const translated = new Set(fs.existsSync(postsDir) ? readEnglishSlugs(hexo.base_dir) : []);

// Keep the existing public URL for each section, including the English .html pages.
const sections = new Map(Object.entries({
  '': { zh: '/', en: '/en/' },
  about: { zh: '/about/', en: '/en/about.html' },
  archives: { zh: '/archives/', en: '/en/archives/' },
  category: { zh: '/category.html', en: '/en/category.html' },
  search: { zh: '/search.html', en: '/en/search.html' },
}));

hexo.extend.helper.register('blog_language', function () {
  const english = this.config.language === 'en';
  const route = String(this.page.path || '').replace(/^\/+/, '').replace(/(?:^|\/)index\.html$/, '').replace(/\/+$/, '');
  const post = this.is_post();
  const section = post ? undefined : sections.get(route.replace(/\.html$/, ''));
  const article = post && translated.has(route) ? { zh: '/' + route + '/', en: '/en/' + route + '/' } : undefined;
  // Filtered and paginated views need not exist in the other edition.
  const fallback = route.startsWith('archives/') ? sections.get('archives')
    : route.startsWith('categories/') ? sections.get('category') : sections.get('');
  const pair = article || section;
  const { zh, en } = pair || fallback;
  return {
    english, paired: Boolean(pair), zh, en,
    target: english ? zh : en,
    label: english ? '繁體中文' : 'English',
    targetLanguage: english ? 'zh-TW' : 'en',
  };
});
