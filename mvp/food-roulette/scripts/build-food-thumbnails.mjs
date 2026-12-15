// Build the small UI images from the reviewed originals (macOS Image I/O).
// Run from any directory: node scripts/build-food-thumbnails.mjs
import { execFile } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { indexFoodArt } from '../src/food-art.js';

const run = promisify(execFile);
const app = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('public/data/food-art.json', app), 'utf8'));
const reviewed = [...indexFoodArt(manifest, manifest.foods).values()];
if (!reviewed.length || reviewed.length !== manifest.foods.length) throw new Error('Invalid illustration manifest');
const output = fileURLToPath(new URL('public/illustrations/warm-paper-v1/thumbs/', app));
await mkdir(output, { recursive: true });
for (let start = 0; start < reviewed.length; start += 32) {
  const paths = reviewed.slice(start, start + 32).map(row => fileURLToPath(new URL('.' + row.url, app)));
  await run('sips', ['--resampleHeightWidthMax', '144', ...paths, '--out', output]);
}
console.log(`Built ${reviewed.length} food thumbnails.`);
