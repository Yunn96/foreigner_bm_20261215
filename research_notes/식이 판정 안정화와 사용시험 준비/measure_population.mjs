import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const app = path.join(root, 'mvp/food-roulette');
const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const save = (name, value) => fs.writeFile(path.join(here, name), JSON.stringify(value, null, 2) + '\n');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const { applyMealScope, applyDiningScope } = await import(pathToFileURL(path.join(app, 'src/catalog.js')));
const { applyDietaryCorrections } = await import(pathToFileURL(path.join(app, 'src/corrections.js')));
const { applyIngredientGuards } = await import(pathToFileURL(path.join(app, 'src/ingredient-guards.js')));
const { evaluateFood, getPool, DEFAULT_STATE } = await import(pathToFileURL(path.join(app, 'src/engine.js')));
const dataFile = name => path.join(app, 'public/data', name);
const options = ['E001', 'E002', 'E003', 'E004', 'E005', 'P001', 'P002', 'P003', 'P008'];
const base = applyDiningScope(applyMealScope(await read(dataFile('catalog.json')), await read(dataFile('meal-scope-country.json'))), await read(dataFile('dining-scope-census.json')));
const before = applyDietaryCorrections(base, await read(path.join(here, 'previous_dietary-corrections.json')));
const corrections = await read(dataFile('dietary-corrections.json'));
const corrected = applyDietaryCorrections(base, corrections);
const guards = await read(dataFile('ingredient-guards.json'));
const after = applyIngredientGuards(corrected, guards);
const byId = new Map(after.foods.map(f => [f.id, f]));
const currentPairs = new Map(), beforePairs = new Map();
const compact = e => ({ status: e.status, held: e.excludedFromExploration, explorationEligible: e.discoverable && e.status !== 'fail' && !e.excludedFromExploration, reasonTypes: e.reasons.map(r => r.type) });
for (const [data, target] of [[before, beforePairs], [after, currentPairs]]) for (const food of data.foods) for (const optionId of options) {
  const value = evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [optionId] }, data);
  if (value.status === 'pass' || value.requirements.some(r => r.result === 'TRUE')) throw Error('Unexpected positive suitability');
  target.set(`${food.id}/${optionId}`, compact(value));
}
const records = [];
for (const letter of ['a', 'b']) {
  const validation = await read(path.join(here, `validation_${letter}.json`));
  for (const [file, digest] of Object.entries(validation.freezeSha256 || validation.hashes)) {
    if (hash(await fs.readFile(path.join(here, file))) !== digest) throw Error(`Adjudication freeze changed: ${file}`);
  }
  records.push(...(await read(path.join(here, `adjudication_${letter}.json`))).cases);
}
if (records.length !== 47 || new Set(records.map(r => r.foodId)).size !== 47) throw Error('Re-adjudication case mismatch');
const rereadFoods = new Set(records.map(r => r.foodId));
const newPatches = corrections.foods.filter(f => rereadFoods.has(f.foodId));
const newDecisions = newPatches.flatMap(f => f.decisions);
const kindTotals = newDecisions.reduce((a, d) => { a[d.kind] = (a[d.kind] || 0) + 1; return a; }, {});
const confirmed = records.flatMap(r => r.confirmedDefectOptionIds.map(optionId => ({ foodId: r.foodId, optionId, key: `${r.foodId}/${optionId}` })));
if (confirmed.length !== 47 || new Set(confirmed.map(r => r.foodId)).size !== 13) throw Error('Confirmed defect count mismatch');
for (const row of confirmed) if (currentPairs.get(row.key).status !== 'fail' || currentPairs.get(row.key).explorationEligible) throw Error('Confirmed defect persists: ' + row.key);

const remaining = await read(path.join(here, 'remaining_candidates_before.json'));
if (remaining.total !== 2609 || remaining.pairs.length !== 2609) throw Error('Frozen remaining denominator changed');
const rows = remaining.pairs.map(row => {
  const food = byId.get(row.foodId), beforeValue = beforePairs.get(row.key), afterValue = currentPairs.get(row.key);
  const appliedRuleHold = afterValue.reasonTypes.includes('documented_possible_ingredient_conflict');
  const rawGuard = food.ingredientGuards?.[row.optionId];
  return { ...row, before: beforeValue, after: afterValue,
    directDishReAdjudicated: rereadFoods.has(row.foodId), exactIngredientIdentityReviewed: !!rawGuard,
    effectiveIngredientHold: appliedRuleHold,
    currentDisposition: afterValue.status === 'fail' ? 'fail' : afterValue.held ? 'unknown_held' : 'unknown_explore_exposed',
    sourceReviewScope: rereadFoods.has(row.foodId) ? 'dish_source_reread_this_round' : rawGuard ? 'ingredient_definition_review_only_existing_dish_assertion_not_reread' : 'dish_source_not_reread_this_round',
    guardRuleIds: Object.keys(rawGuard?.ruleSignatures || {}),
    unchangedLexicalFalsePositiveCandidate: row.lexicalFalsePositiveCandidate && !afterValue.held && afterValue.status !== 'fail',
  };
});
const counts = values => values.reduce((a, x) => { a[x] = (a[x] || 0) + 1; return a; }, {});
const count = predicate => rows.filter(predicate).length;
const guardProofs = [], poolCache = new Map();
const pool = (country, optionId, mode, foodScope) => {
  const key = JSON.stringify([country, optionId, mode, foodScope]);
  if (!poolCache.has(key)) poolCache.set(key, getPool(after, { ...DEFAULT_STATE, country, selectedOptions: [optionId], mode, foodScope }));
  return poolCache.get(key);
};
// Every effective common guard is exercised in all attached countries, both
// candidate scopes and both modes. These are runtime checks, not source reads.
for (const food of after.foods) for (const optionId of options) {
  const current = currentPairs.get(`${food.id}/${optionId}`);
  if (!current.reasonTypes.includes('documented_possible_ingredient_conflict')) continue;
  if (current.status !== 'unknown' || !current.held) throw Error('Guard promoted or not held');
  const checks = [];
  for (const country of food.availableCountries) for (const mode of ['strict', 'explore']) for (const foodScope of ['all', 'everyday']) {
    const result = pool(country, optionId, mode, foodScope);
    const visible = result.visible.some(f => f.id === food.id);
    if (visible) throw Error(`Guard exposed: ${food.id}/${optionId}/${country}`);
    checks.push({ country, mode, foodScope, inAll: result.all.some(f => f.id === food.id), visible });
  }
  guardProofs.push({ foodId: food.id, optionId, before: beforePairs.get(`${food.id}/${optionId}`), after: current, actualPoolChecks: checks });
}
const noFilter = [];
for (const country of after.countries) for (const foodScope of ['all', 'everyday']) {
  const state = { ...DEFAULT_STATE, country: country.code, foodScope };
  const a = getPool(before, state), b = getPool(after, state);
  if (JSON.stringify(a.visible.map(f => f.id)) !== JSON.stringify(b.visible.map(f => f.id))) throw Error('Unfiltered population changed');
  noFilter.push({ country: country.code, foodScope, count: b.visible.length });
}
// Common guards alone may not change any existing FALSE or previous hold.
for (const food of corrected.foods) for (const optionId of options) {
  const old = compact(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [optionId] }, corrected));
  const current = currentPairs.get(`${food.id}/${optionId}`);
  if ((old.status === 'fail' || old.held) && JSON.stringify(old) !== JSON.stringify(current)) throw Error('Common rule overrode prior decision');
}
let preserved = 0;
for (const [file, digest] of Object.entries(await read(path.join(here, 'previous_research_hashes.json')))) {
  if (hash(await fs.readFile(path.join(root, file))) !== digest) throw Error('Previous research changed: ' + file); preserved++;
}
const summary = {
  measuredAt: new Date().toISOString(), status: 'PASS', previousResearchFilesPreserved: preserved,
  adjudication: { cases: records.length, optionDispositions: 47 * 9, confirmedDefectFoods: 13, confirmedDefectPairs: 47,
    priorDefiniteMissSignals: 50, referenceOverstatements: 3,
    newlyPatchedFoods: newPatches.length, newDecisions: newDecisions.length, kinds: kindTotals,
    totalPatchedFoods: corrections.foods.length, totalDecisions: corrections.foods.reduce((n, f) => n + f.decisions.length, 0) },
  remainingCandidateCensus: {
    denominator: rows.length, foods: new Set(rows.map(r => r.foodId)).size,
    beforeDisposition: counts(rows.map(r => r.before.status === 'fail' ? 'fail' : r.before.held ? 'unknown_held' : 'unknown_explore_exposed')),
    afterDisposition: counts(rows.map(r => r.currentDisposition)),
    directlyDishReAdjudicatedPairs: count(r => r.directDishReAdjudicated),
    dishSourceNotRereadPairs: count(r => !r.directDishReAdjudicated),
    effectiveIngredientHolds: count(r => r.effectiveIngredientHold),
    exactIngredientGuardRecordedPairs: count(r => r.exactIngredientIdentityReviewed),
    newlyWithheldFromExplorationPairs: count(r => r.before.explorationEligible && !r.after.explorationEligible),
    unchangedLexicalFalsePositiveCandidates: count(r => r.unchangedLexicalFalsePositiveCandidate),
    stillExposedWithoutLexicalFalsePositiveFlag: count(r => r.after.explorationEligible && !r.lexicalFalsePositiveCandidate),
    note: 'Mechanical census and ingredient-definition mapping are not a direct reread of every dish source. New holdout outcomes are not deducted from this frozen denominator.',
  },
  ingredientGuardPopulation: { ...after.ingredientGuardMeta, effectiveHoldPairs: guardProofs.length,
    effectiveHoldFoods: new Set(guardProofs.map(r => r.foodId)).size,
    newlyWithheldPairs: guardProofs.filter(r => r.before.explorationEligible).length,
    actualPoolChecks: guardProofs.reduce((n, r) => n + r.actualPoolChecks.length, 0) },
  noFilterCountryScopeChecks: noFilter.length,
  population: { foods: after.foods.length, countries: after.countries.length, mealFoods: after.foods.filter(f => f.everydayCountries.length).length, mealLinks: after.foods.reduce((n,f) => n+f.everydayCountries.length,0) },
  noNewPositiveSuitability: true, priorExistingExclusionsPreservedByCommonRules: true,
};
await save('population_stabilization.json', { ...summary, candidates: rows, guardProofs, noFilter, confirmed });
await save('integration_summary.json', summary);
console.log(JSON.stringify(summary, null, 2));
