const fs = require('node:fs');
const path = require('node:path');

const { readEnglishSlugs } = require(path.join(hexo.base_dir, 'tools/english-slugs.cjs'));

const postsDir = path.join(hexo.base_dir, 'source-en', '_posts');
const translated = new Set(fs.existsSync(postsDir) ? readEnglishSlugs(hexo.base_dir) : []);

hexo.extend.helper.register('blog_language', function () {
  const english = this.config.language === 'en';
  const route = String(this.page.path || '').replace(/^\/+|(?:\/)?index\.html$|\/+$/g, '');
  const home = this.is_home() && !route;
  const paired = home || (this.is_post() && translated.has(route));
  const slug = paired && route ? route + '/' : '';
  return {
    english, home, paired,
    zh: '/' + slug,
    en: '/en/' + slug,
    target: english ? '/' + slug : '/en/' + slug,
    label: english ? '繁體中文' : 'English',
    targetLanguage: english ? 'zh-TW' : 'en',
  };
});
