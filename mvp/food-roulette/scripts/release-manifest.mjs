// BiteTrip 1.0 data freeze.
// Records the exact data and judgment-rule files the app reads, the counts they produce and a
// fingerprint of every reviewed single-condition pool, so the release can be rebuilt and checked.
//   node scripts/release-manifest.mjs freeze   → writes release/1.0/manifest.json
//   node scripts/release-manifest.mjs verify   → exits 1 if any input, count or verdict drifted
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

export const RELEASE = Object.freeze({version: '1.0.0', dataAsOf: '2026-12-02', frozenOn: '2026-12-08'});

// Same layer order as scripts/build-runtime.mjs, plus the illustration index (it pins every PNG by SHA-256).
export const DATA_FILES = Object.freeze(['catalog', 'meal-scope-country', 'dining-scope-census', 'meal-enrichment',
  'meal-expansion-45', 'meal-expansion-46', 'meal-usage-updates', 'dietary-corrections', 'ingredient-guards',
  'ingredient-details', 'ingredient-reviews-47', 'recipe-suitability-48', 'food-art']);

// Modules that decide which foods exist, how they are judged and how a winner is picked.
const RULE_ROOTS = ['engine.js', 'runtime-catalog.js', 'catalog.js', 'food-art.js', 'dish-intro.js', 'shuffle.js'];

const sha256 = body => createHash('sha256').update(body).digest('hex');

export function ruleFiles(app) {
  const seen = new Set();
  const visit = name => {
    if (seen.has(name)) return;
    seen.add(name);
    const source = readFileSync(join(app, 'src', name), 'utf8');
    for (const [, next] of source.matchAll(/from\s+'\.\/([a-z0-9-]+\.js)'/g)) visit(next);
  };
  RULE_ROOTS.forEach(visit);
  return [...[...seen].sort().map(name => 'src/' + name), 'scripts/build-runtime.mjs'];
}

export async function loadReleaseData(app) {
  const mod = name => import(pathToFileURL(join(app, 'src', name + '.js')));
  const [{applyMealScope, applyDiningScope}, {applyDietaryCorrections}, {applyIngredientGuards}, {applyIngredientDetails},
    {applyRegionalIngredientReviews, REGIONAL_OPTIONS}, {applyRecipeSuitability}, engine] = await Promise.all(
    ['catalog', 'corrections', 'ingredient-guards', 'ingredient-details', 'regional-ingredient-reviews', 'recipe-suitability', 'engine'].map(mod));
  const read = name => JSON.parse(readFileSync(join(app, 'public/data', name + '.json')));
  const meals = applyDiningScope(applyMealScope(read('catalog'), read('meal-scope-country')), read('dining-scope-census'),
    read('meal-enrichment'), read('meal-expansion-45'), read('meal-expansion-46'), read('meal-usage-updates'));
  const data = applyRegionalIngredientReviews(applyIngredientDetails(applyIngredientGuards(
    applyDietaryCorrections(meals, read('dietary-corrections')), read('ingredient-guards')), read('ingredient-details')), read('ingredient-reviews-47'));
  const layer = read('recipe-suitability-48');
  applyRecipeSuitability(data, layer);
  return {data, layer, engine, options: REGIONAL_OPTIONS};
}

function runtimeVersion(app) {
  const out = mkdtempSync(join(tmpdir(), 'bitetrip-runtime-'));
  try {
    const line = execFileSync(process.execPath, [join(app, 'scripts/build-runtime.mjs'), app, out], {encoding: 'utf8'});
    return line.trim().split(/\s+/)[0];
  } finally { rmSync(out, {recursive: true, force: true}); }
}

export async function computeManifest(app, {runtime = false} = {}) {
  const {data, layer, engine, options} = await loadReleaseData(app);
  const {DEFAULT_STATE, getPool, getDrawCandidates, getAvailableCountries} = engine;
  const files = [...DATA_FILES.map(name => 'public/data/' + name + '.json'), ...ruleFiles(app)].map(path => {
    const body = readFileSync(join(app, path));
    return {path, bytes: body.length, sha256: sha256(body)};
  });
  const byCountry = {};
  for (const {code} of data.countries) {
    const foods = data.foods.filter(food => getAvailableCountries(food).includes(code));
    byCountry[code] = {everyday: foods.filter(food => (food.everydayCountries || []).includes(code)).length, all: foods.length};
  }
  const pools = {};
  const singles = {};
  let singleConditionPools = 0;
  for (const {code: country} of data.countries) for (const foodScope of ['everyday', 'all']) for (const id of options) {
    const pool = getPool(data, {...DEFAULT_STATE, country, foodScope, selectedOptions: [id]});
    const entries = getDrawCandidates(pool).map(food => food.id + '|' + pool.evaluationById[food.id].recipe?.id).sort();
    pools[[country, foodScope, id].join('/')] = entries;
    (singles[id] ??= {everyday: 0, all: 0})[foodScope] += entries.length;
    singleConditionPools++;
  }
  const art = JSON.parse(readFileSync(join(app, 'public/data/food-art.json')));
  return {
    release: RELEASE.version, dataAsOf: RELEASE.dataAsOf, frozenOn: RELEASE.frozenOn,
    runtimeVersion: runtime ? runtimeVersion(app) : JSON.parse(readFileSync(join(app, 'public/runtime/index.json'))).version,
    counts: {
      countries: data.countries.length, foods: data.foods.length, options: data.options.length,
      everydayLinks: Object.values(byCountry).reduce((sum, c) => sum + c.everyday, 0),
      allLinks: Object.values(byCountry).reduce((sum, c) => sum + c.all, 0),
      recipes: layer.recipes.length, seafoodFindings: (layer.seafoodFindings || []).length,
      illustrations: art.foods.length, byCountry,
    },
    verdicts: {options, singleConditionPools, candidatesByOption: singles, sha256: sha256(JSON.stringify(pools))},
    files,
  };
}

export function diffManifest(expected, actual) {
  const drift = [];
  const files = new Map(actual.files.map(file => [file.path, file]));
  for (const file of expected.files) {
    const now = files.get(file.path);
    if (!now) drift.push('missing ' + file.path);
    else if (now.sha256 !== file.sha256) drift.push('changed ' + file.path);
    files.delete(file.path);
  }
  for (const path of files.keys()) drift.push('new input ' + path);
  for (const key of ['release', 'dataAsOf', 'runtimeVersion']) if (expected[key] !== actual[key]) drift.push(`${key} ${expected[key]} → ${actual[key]}`);
  if (JSON.stringify(expected.counts) !== JSON.stringify(actual.counts)) drift.push('counts differ');
  if (expected.verdicts.sha256 !== actual.verdicts.sha256) drift.push('single-condition verdicts differ');
  return drift;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const target = join(app, 'release/1.0/manifest.json');
  const command = process.argv[2] || 'verify';
  const actual = await computeManifest(app, {runtime: true});
  if (command === 'freeze') {
    mkdirSync(dirname(target), {recursive: true});
    writeFileSync(target, JSON.stringify(actual, null, 2) + '\n');
    console.log(`BiteTrip ${actual.release} frozen: data ${actual.dataAsOf}, runtime ${actual.runtimeVersion}, ${actual.files.length} inputs`);
  } else {
    const drift = diffManifest(JSON.parse(readFileSync(target, 'utf8')), actual);
    if (drift.length) { console.error(drift.join('\n')); process.exitCode = 1; }
    else console.log(`BiteTrip ${actual.release} verified: runtime ${actual.runtimeVersion}, ${actual.files.length} inputs unchanged`);
  }
}
