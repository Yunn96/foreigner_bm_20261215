import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const child = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, HOST: '127.0.0.1', PORT: '0' }, stdio: ['ignore', 'pipe', 'pipe'] });
const digest = body => createHash('sha256').update(body).digest('hex');
let checks = 0;
const check = (condition, message) => { assert.ok(condition, message); checks++; };
try {
  const url = await new Promise((resolve, reject) => {
    let output = '', errors = '';
    child.stderr.on('data', chunk => { errors += chunk; });
    const timeout = setTimeout(() => reject(new Error('Server startup timeout')), 10000);
    child.stdout.on('data', chunk => {
      output += chunk;
      const match = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) { clearTimeout(timeout); resolve(match[0]); }
    });
    child.once('error', error => { clearTimeout(timeout); reject(error); });
    child.once('exit', code => { clearTimeout(timeout); reject(new Error(`Server exited: ${code}: ${errors}`)); });
  });
  const request = (path, encoding, method = 'GET') => new Promise((resolve, reject) => {
    const req = http.request(url + path, { method, headers: encoding === undefined ? {} : { 'Accept-Encoding': encoding } }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
      res.on('error', reject);
    });
    req.setTimeout(15000, () => req.destroy(new Error('Request timeout')));
    req.on('error', reject); req.end();
  });
  const files = ['catalog.json', 'meal-scope-country.json', 'dining-scope-census.json', 'dietary-corrections.json', 'ingredient-guards.json'];
  const measurements = [];
  for (const name of files) {
    const original = await readFile(resolve(root, 'public/data', name));
    const response = await request('/public/data/' + name, 'gzip');
    check(response.status === 200 && response.headers['content-encoding'] === 'gzip', `${name}: gzip response`);
    check(digest(gunzipSync(response.body)) === digest(original), `${name}: decoded bytes unchanged`);
    check(Number(response.headers['content-length']) === response.body.length && response.headers.vary === 'Accept-Encoding', `${name}: representation headers`);
    measurements.push({ name, rawBytes: original.length, gzipBytes: response.body.length, decodedSha256: digest(original) });
  }
  const path = '/public/data/ingredient-guards.json';
  const expected = measurements.at(-1);
  for (const encoding of [undefined, 'identity', 'gzip;q=0, *;q=1']) {
    const response = await request(path, encoding);
    check(response.status === 200 && !response.headers['content-encoding'] && digest(response.body) === expected.decodedSha256, `identity fallback: ${encoding}`);
  }
  const wildcard = await request(path, '*;q=0.5');
  check(wildcard.headers['content-encoding'] === 'gzip' && digest(gunzipSync(wildcard.body)) === expected.decodedSha256, 'wildcard encoding');
  const head = await request(path, 'gzip', 'HEAD');
  check(head.status === 200 && head.body.length === 0 && Number(head.headers['content-length']) === expected.gzipBytes && head.headers['content-encoding'] === 'gzip', 'HEAD uses correct compressed representation');
  for (const path of ['/server.mjs', '/package.json', '/public/.env', '/missing', '/%ZZ']) check((await request(path, 'gzip')).status === 404, `${path}: private or missing paths blocked`);
  check((await request('/', 'gzip', 'POST')).status === 405, 'unsupported method blocked');
  const home = await request('/', 'gzip');
  check(home.status === 200 && !home.headers['content-encoding'] && home.headers['content-security-policy'].includes("default-src 'self'"), 'HTML and security headers preserved');
  console.log(JSON.stringify({ status: 'PASS', validatedAt: new Date().toISOString(), checks, files: measurements, rawBytes: measurements.reduce((n, f) => n + f.rawBytes, 0), gzipBytes: measurements.reduce((n, f) => n + f.gzipBytes, 0), scope: 'Transport only; exact decoded data unchanged from frozen dietary audit inputs.' }, null, 2));
} finally {
  child.kill('SIGTERM');
}
