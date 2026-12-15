import test from 'node:test';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import {readJson, loadCatalog} from '../src/runtime-catalog.js';

const respond = (body, status = 200) => new Response(body, {status});

test('plain catalogue files are read as JSON from their own address', async () => {
  const seen = [];
  const value = await readJson('./a.json', null, async url => { seen.push(url); return respond('{"ok":1}'); });
  assert.deepEqual(value, {ok: 1});
  assert.deepEqual(seen, ['./a.json']);
});

test('a gzip-packaged build reads the .gz file and inflates it in the page', async () => {
  const seen = [];
  const value = await readJson('./a.json', 'gzip', async url => { seen.push(url); return respond(gzipSync('{"food":"콩국수"}')); });
  assert.deepEqual(value, {food: '콩국수'});
  assert.deepEqual(seen, ['./a.json.gz']);
});

test('a missing file keeps its HTTP status so the loader can retry a newer release', async () => {
  await assert.rejects(readJson('./gone.json', 'gzip', async () => respond('', 404)), error => error.status === 404);
});

test('the loader follows the manifest encoding for every catalogue request', async () => {
  const seen = [];
  const files = {
    './public/runtime/index.json': JSON.stringify({version: 'a'.repeat(20), countries: ['KR'], encoding: 'gzip'}),
    [`./public/runtime/${'a'.repeat(20)}/shelf.json.gz`]: gzipSync(JSON.stringify({ids: [], countries: []})),
    [`./public/runtime/${'a'.repeat(20)}/country/KR.json.gz`]: gzipSync('[]'),
  };
  const original = globalThis.fetch;
  globalThis.fetch = async url => { seen.push(url); return url in files ? respond(files[url]) : respond('', 404); };
  try {
    const {data} = await loadCatalog('KR', null, true);
    assert.deepEqual(data.foods, []);
  } finally { globalThis.fetch = original; }
  assert.deepEqual(seen.sort(), Object.keys(files).sort());
});
