const { execFileSync } = require('node:child_process');
const { cpSync, mkdirSync, rmSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const work = path.join(root, '.hexo-en');
const stage = path.join(work, 'site');
const destination = path.join(root, 'public', 'en');

mkdirSync(work, { recursive: true });
// --output isolates Hexo's db.json and combined config from the Chinese build.
execFileSync(process.execPath, [
  require.resolve('hexo/bin/hexo'), 'generate', '--bail',
  '--config', '_config.yml,_config.en.yml', '--output', work,
], { cwd: root, stdio: 'inherit' });

// Publish /en only after generation succeeds. Replace files from earlier builds.
mkdirSync(path.dirname(destination), { recursive: true });
rmSync(destination, { recursive: true, force: true });
cpSync(stage, destination, { recursive: true });
