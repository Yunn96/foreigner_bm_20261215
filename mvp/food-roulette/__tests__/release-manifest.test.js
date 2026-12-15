import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {RELEASE, DATA_FILES, ruleFiles, computeManifest, diffManifest} from '../scripts/release-manifest.mjs';

const app = fileURLToPath(new URL('../', import.meta.url));
const manifestPath = fileURLToPath(new URL('../release/1.0/manifest.json', import.meta.url));
let computed;
const manifest = async () => (computed ??= await computeManifest(app));

test('release 1.0 records its version, data cut-off and freeze date', () => {
  assert.equal(RELEASE.version, '1.0.0');
  assert.equal(RELEASE.dataAsOf, '2026-12-02');
  assert.equal(RELEASE.frozenOn, '2026-12-08');
});

test('the frozen inputs are the data files the runtime build reads plus the illustration index', () => {
  for (const name of ['catalog', 'meal-usage-updates', 'recipe-suitability-48', 'food-art']) assert.ok(DATA_FILES.includes(name), name);
  const build = readFileSync(new URL('../scripts/build-runtime.mjs', import.meta.url), 'utf8');
  for (const [, name] of build.matchAll(/read\('([a-z0-9-]+)'\)/g)) assert.ok(DATA_FILES.includes(name), name);
});

test('rule files follow the import graph of the engine and runtime loader, not the screens', () => {
  const rules = ruleFiles(app);
  for (const file of ['src/engine.js', 'src/recipe-suitability.js', 'src/policy.js', 'src/religion.js', 'src/runtime-catalog.js', 'src/dish-intro.js', 'scripts/build-runtime.mjs']) assert.ok(rules.includes(file), file);
  for (const file of ['src/app.js', 'src/night-ui.js', 'src/food-share.js']) assert.ok(!rules.includes(file), file);
});

test('the manifest reproduces the 2 December local-meal counts and the reviewed verdicts', async () => {
  const m = await manifest();
  assert.equal(m.counts.countries, 83);
  assert.equal(m.counts.foods, 3810);
  assert.equal(m.counts.everydayLinks, 4438);
  assert.deepEqual(m.counts.byCountry.KR, {everyday: 69, all: 81});
  assert.equal(m.counts.recipes, 395);
  assert.equal(m.verdicts.singleConditionPools, 83 * 2 * 9);
  assert.match(m.verdicts.sha256, /^[a-f0-9]{64}$/);
  assert.match(m.runtimeVersion, /^[a-f0-9]{20}$/);
});

test('any changed input or verdict is reported as drift', async () => {
  const m = await manifest();
  assert.deepEqual(diffManifest(m, structuredClone(m)), []);
  const changed = structuredClone(m);
  changed.files[0].sha256 = '0'.repeat(64);
  changed.verdicts.sha256 = '1'.repeat(64);
  const drift = diffManifest(m, changed);
  assert.equal(drift.length, 2);
  assert.ok(drift.some(line => line.includes(m.files[0].path)));
});

test('the committed 1.0 manifest still matches the working files', {skip: !existsSync(manifestPath)}, async () => {
  const frozen = JSON.parse(readFileSync(manifestPath, 'utf8'));
  assert.deepEqual(diffManifest(frozen, await manifest()), []);
});
