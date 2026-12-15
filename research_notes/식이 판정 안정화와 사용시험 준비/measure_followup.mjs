import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const out = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(out, '../..');
const app = path.join(root, 'mvp/food-roulette');
const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const { applyMealScope, applyDiningScope } = await import(pathToFileURL(path.join(app, 'src/catalog.js')));
const { applyDietaryCorrections } = await import(pathToFileURL(path.join(app, 'src/corrections.js')));
const { evaluateFood, getPool, DEFAULT_STATE } = await import(pathToFileURL(path.join(app, 'src/engine.js')));
const dataFile = file => path.join(app, 'public/data', file);
const base = applyDiningScope(applyMealScope(await read(dataFile('catalog.json')),
  await read(dataFile('meal-scope-country.json'))), await read(dataFile('dining-scope-census.json')));
const oldOverlay = await read(path.join(out, 'previous_dietary-corrections.json'));
const overlay = await read(dataFile('dietary-corrections.json'));
const { applyIngredientGuards } = await import(pathToFileURL(path.join(app, 'src/ingredient-guards.js')));
const before = applyDietaryCorrections(base, oldOverlay), after = applyIngredientGuards(applyDietaryCorrections(base, overlay), await read(dataFile('ingredient-guards.json')));
const previousIds = new Set(oldOverlay.foods.map(food => food.foodId));
for (const patch of oldOverlay.foods) {
  if (JSON.stringify(patch) !== JSON.stringify(overlay.foods.find(food => food.foodId === patch.foodId))) throw Error('Previous correction modified');
}
const previous = new Map(before.foods.map(food => [food.id, food]));
const next = new Map(after.foods.map(food => [food.id, food]));
const pools = new Map();
function poolFor(state) {
  const key = JSON.stringify(state);
  if (!pools.has(key)) pools.set(key, getPool(after, state));
  return pools.get(key);
}
const checks = [], kindCounts = {}, transitions = {};
for (const patch of overlay.foods.filter(food => !previousIds.has(food.foodId))) {
  const food = next.get(patch.foodId);
  for (const decision of patch.decisions) {
    const expected = ['core', 'required_any_of'].includes(decision.kind) ? 'fail' : 'unknown';
    const state = { ...DEFAULT_STATE, country: food.availableCountries[0], selectedOptions: [decision.optionId], mode: 'explore', foodScope: 'all' };
    const old = evaluateFood(previous.get(food.id), state, before), actual = evaluateFood(food, state, after);
    const poolChecks = [];
    for (const country of food.availableCountries) for (const mode of ['strict', 'explore']) for (const foodScope of ['all', 'everyday']) {
      const pool = poolFor({ ...state, country, mode, foodScope });
      const included = pool.all.some(item => item.id === food.id), visible = pool.visible.some(item => item.id === food.id);
      poolChecks.push({ country, mode, foodScope, inAll: included, visible, pass: !visible });
    }
    const compound = poolFor({ ...state, selectedOptions: [...new Set([decision.optionId, 'E001', 'P008'])] });
    const combinedNotVisible = !compound.visible.some(item => item.id === food.id);
    const key = `${old.status}${old.excludedFromExploration ? '_held' : ''}->${actual.status}${actual.excludedFromExploration ? '_held' : ''}`;
    transitions[key] = (transitions[key] || 0) + 1; kindCounts[decision.kind] = (kindCounts[decision.kind] || 0) + 1;
    checks.push({ foodId: food.id, nameEn: food.nameEn, optionId: decision.optionId, kind: decision.kind,
      before: { status: old.status, held: old.excludedFromExploration },
      after: { status: actual.status, held: actual.excludedFromExploration },
      expectedStatus: expected, poolChecks, combinedNotVisible,
      pass: actual.status === expected && (expected === 'fail' || actual.excludedFromExploration)
        && poolChecks.every(check => check.pass) && combinedNotVisible });
  }
}
const preservedFields = ['id', 'compositionId', 'countries', 'availableCountries', 'everydayCountries', 'evaluations'];
for (const food of after.foods) for (const field of preservedFields) {
  if (JSON.stringify(previous.get(food.id)[field]) !== JSON.stringify(food[field])) throw Error(`Historical field changed: ${food.id}/${field}`);
}
let previousFiles = 0;
for (const [file, digest] of Object.entries(await read(path.join(out, 'previous_research_hashes.json')))) {
  if (hash(await fs.readFile(path.join(root, file))) !== digest) throw Error(`Previous research changed: ${file}`);
  previousFiles++;
}
const result = { measuredAt: new Date().toISOString(), status: checks.every(check => check.pass) ? 'PASS' : 'FAIL',
  scope: 'Source-reviewed followup decisions and actual pools; regression result, not independent accuracy',
  previous134PatchesUnchanged: true, previousResearchFilesUnchanged: previousFiles,
  foods: new Set(checks.map(check => check.foodId)).size, decisions: checks.length,
  actualPoolChecks: checks.reduce((sum, check) => sum + check.poolChecks.length, 0), combinedOptionChecks: checks.length,
  kindCounts, transitions, population: { foods: after.foods.length, countries: after.countries.length,
    mealFoods: after.foods.filter(food => food.everydayCountries.length).length,
    mealLinks: after.foods.reduce((sum, food) => sum + food.everydayCountries.length, 0) }, checks };
await fs.writeFile(path.join(out, 'followup_regression.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ ...result, checks: undefined }, null, 2));
if (result.status !== 'PASS') process.exitCode = 2;
