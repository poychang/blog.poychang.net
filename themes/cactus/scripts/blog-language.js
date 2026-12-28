const fs = require('node:fs');
const path = require('node:path');

const postsDir = path.join(hexo.base_dir, 'source-en', '_posts');
const translated = new Set(
  fs.existsSync(postsDir)
    ? fs.readdirSync(postsDir)
        .filter(name => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(name))
        .map(name => name.slice(0, -3))
    : []
);

hexo.extend.helper.register('blog_language', function () {
  const english = this.config.language === 'en';
  const route = String(this.page.path || '').replace(/^\/+|(?:\/)?index\.html$|\/+$/g, '');
  const paired = (this.is_home() && !route) || (this.is_post() && translated.has(route));
  const slug = paired && route ? route + '/' : '';
  return {
    english, paired,
    zh: '/' + slug,
    en: '/en/' + slug,
    target: english ? '/' + slug : '/en/' + slug,
    label: english ? '繁體中文' : 'English',
    targetLanguage: english ? 'zh-TW' : 'en',
  };
});
