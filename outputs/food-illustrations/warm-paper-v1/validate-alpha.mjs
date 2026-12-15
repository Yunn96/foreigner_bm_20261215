// Read-only alpha inspection. This script never changes generated PNG files.
import fs from 'node:fs';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
const manifest = JSON.parse(fs.readFileSync(new URL('./manifest.json', import.meta.url)));
const reportPath = new URL('./alpha-validation.json', import.meta.url);
const previous = fs.existsSync(reportPath) ? JSON.parse(fs.readFileSync(reportPath)) : {rows: []};
const cached = new Map(previous.rows.map(row => [row.id, row]));
function inspect(file) {
  const png = fs.readFileSync(file), idat = [];
  let width, height, channels;
  if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw Error('Not PNG');
  for (let offset = 8; offset < png.length;) {
    const length = png.readUInt32BE(offset), type = png.toString('ascii', offset + 4, offset + 8), data = png.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      if (data[8] !== 8 || ![4, 6].includes(data[9]) || data[12] !== 0) throw Error('Unsupported alpha encoding');
      channels = data[9] === 6 ? 4 : 2;
    }
    if (type === 'IDAT') idat.push(data);
    offset += length + 12;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), stride = width * channels;
  if (raw.length !== height * (stride + 1)) throw Error('Unexpected decoded length');
  let above = new Uint8Array(width), minimum = 255, maximum = 0;
  const corners = [];
  for (let y = 0; y < height; y++) {
    const row = new Uint8Array(width), start = y * (stride + 1), filter = raw[start];
    if (filter > 4) throw Error('Unknown row filter');
    for (let x = 0; x < width; x++) {
      const left = x ? row[x - 1] : 0, up = above[x], upperLeft = x ? above[x - 1] : 0;
      let prediction = 0;
      if (filter === 1) prediction = left;
      if (filter === 2) prediction = up;
      if (filter === 3) prediction = Math.floor((left + up) / 2);
      if (filter === 4) {
        const p = left + up - upperLeft, a = Math.abs(p - left), b = Math.abs(p - up), c = Math.abs(p - upperLeft);
        prediction = a <= b && a <= c ? left : b <= c ? up : upperLeft;
      }
      const alpha = (raw[start + 1 + x * channels + channels - 1] + prediction) & 255;
      row[x] = alpha; minimum = Math.min(minimum, alpha); maximum = Math.max(maximum, alpha);
    }
    if (y === 0 || y === height - 1) corners.push(row[0], row[width - 1]);
    above = row;
  }
  return {alphaRange: [minimum, maximum], corners};
}
const rows = manifest.foods.filter(food => food.status === 'generated').map(food => {
  const actualHash = crypto.createHash('sha256').update(fs.readFileSync(food.file)).digest('hex');
  if (actualHash !== food.sha256) throw Error(`Hash mismatch: ${food.id}`);
  const old = cached.get(food.id);
  const detail = old?.sha256 === actualHash && old.alphaRange && old.corners ? old : inspect(food.file);
  const {alphaRange, corners} = detail;
  return {id: food.id, sha256: actualHash, passed: alphaRange[0] === 0 && alphaRange[1] === 255 && corners.every(n => n === 0), alphaRange, corners};
});
const failed = rows.filter(row => !row.passed).length;
const report = {
  checkedAt: new Date().toISOString(),
  scope: 'Read-only PNG alpha decoding. Contains transparent and opaque pixels; four-corner exact-zero check is reported separately. Not a recipe or complete background-cleanliness test.',
  checked: rows.length, failed, strictZeroCornerFailures: failed,
  hasTransparentAndVisiblePixels: rows.filter(row => row.alphaRange[0] === 0 && row.alphaRange[1] === 255).length,
  cornersAtMostOneOf255: rows.filter(row => row.corners.every(n => n <= 1)).length,
  interpretation: 'Alpha 1/255 is 0.392% opacity. Such corner pixels remain recorded as strict-zero exceptions; no generated pixels are changed. Corner checks do not establish that every background pixel is clear.',
  rows
};
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({...report, rows: undefined}));
