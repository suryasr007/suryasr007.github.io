import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
const root = 'dist';
const gzipSize = data => gzipSync(data).length;
const html = await readFile(join(root, 'index.html'));
const assets = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (/\.(css|m?js)$/.test(path)) assets.push({ path, size: gzipSize(await readFile(path)) });
  }
}
await walk(root);
const total = gzipSize(html) + assets.reduce((n, a) => n + a.size, 0);
const js = assets.filter(a => /\.m?js$/.test(a.path)).reduce((n, a) => n + a.size, 0);
console.log('Home HTML + local CSS/JS (gzip): ' + total + ' bytes / 32768');
console.log('External JS (gzip): ' + js + ' bytes / 2048');
if (total > 32768 || js > 2048) process.exitCode = 1;
