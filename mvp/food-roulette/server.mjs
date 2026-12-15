import http from 'node:http';
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { gzip } from 'node:zlib';
const root = dirname(fileURLToPath(import.meta.url));
if (!existsSync(resolve(root,'public/runtime/index.json'))) {
  execFileSync(process.execPath,[resolve(root,'scripts/build-runtime.mjs')],{stdio:'inherit'});
}
const port = Number(process.env.PORT || 5190);
const host = process.env.HOST || '127.0.0.1';
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
const compress = promisify(gzip);
const compressedFiles = new Map();
function acceptsGzip(header = '') {
  const encodings = header.toLowerCase().split(',').map(value => {
    const [name, ...parameters] = value.trim().split(';');
    const quality = parameters.map(p => p.trim()).find(p => p.startsWith('q='));
    return [name, quality === undefined ? 1 : Number(quality.slice(2))];
  });
  const match = encodings.find(([name]) => name === 'gzip') || encodings.find(([name]) => name === '*');
  return Boolean(match && match[1] > 0 && match[1] <= 1);
}
async function compressedFile(path, fileStat) {
  const version = `${fileStat.mtimeMs}:${fileStat.size}`;
  let cached = compressedFiles.get(path);
  if (!cached || cached.version !== version) {
    cached = { version, body: readFile(path).then(content => compress(content)) };
    compressedFiles.set(path, cached);
  }
  try { return await cached.body; }
  catch (error) {
    if (compressedFiles.get(path) === cached) compressedFiles.delete(path);
    throw error;
  }
}
const server = http.createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405, {'Allow':'GET, HEAD'}).end(); return; }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const path = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    const relative = path.slice(root.length + 1);
    const publicPath = ['index.html', 'explore.html', 'saved.html', 'recent.html', 'privacy.html', 'support.html'].includes(relative) || relative.startsWith('src' + sep) || relative.startsWith('public' + sep);
    if (!path.startsWith(root + sep) || !publicPath || relative.split(sep).some(p => p.startsWith('.'))) throw Error('Not found');
    const fileStat = await stat(path);
    if (!fileStat.isFile()) throw Error('Not found');
    const compressible = extname(path) === '.json';
    const compressed = compressible && acceptsGzip(req.headers['accept-encoding']);
    const content = compressed ? await compressedFile(path, fileStat) : await readFile(path);
    res.writeHead(200, {'Content-Type':mime[extname(path)] || 'application/octet-stream','Content-Length':content.length,...(compressible ? {'Vary':'Accept-Encoding'} : {}),...(compressed ? {'Content-Encoding':'gzip'} : {}),'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch { res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}).end('Not found'); }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, host, () => console.log(`BiteTrip ready: http://${host}:${server.address().port}`));
