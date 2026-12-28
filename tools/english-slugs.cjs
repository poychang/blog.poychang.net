const { readdirSync } = require('node:fs');
const path = require('node:path');

function readEnglishSlugs(root) {
  return readdirSync(path.join(root, 'source-en', '_posts'), { withFileTypes: true })
    .filter(entry => entry.isFile() && /^[A-Za-z0-9][A-Za-z0-9._-]*\.md$/.test(entry.name))
    .map(entry => entry.name.slice(0, -3));
}

module.exports = { readEnglishSlugs };
