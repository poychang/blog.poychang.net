const { rmSync } = require('node:fs');
const path = require('node:path');

rmSync(path.resolve(__dirname, '..', '.hexo-en'), { recursive: true, force: true });
