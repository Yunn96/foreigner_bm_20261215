import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyMealScope, applyDiningScope, getMealReview } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
import { applyIngredientDetails } from '../src/ingredient-details.js';
import { getPool, DEFAULT_STATE, evaluateFood } from '../src/engine.js';
import { OPTION_POLICY } from '../src/policy.js';
import { PENDING_FOOD_REVIEWS } from '../src/pending-food-reviews.js';
import { sourceLinkItems } from '../src/sources.js';

const read = name => JSON.parse(readFileSync(new URL(`../public/data/${name}.json`, import.meta.url)));
const reviewed = applyMealScope(read('catalog'), read('meal-scope-country'));
const census = read('dining-scope-census');
const prior = applyDiningScope(reviewed, census);
const enrichment = read('meal-enrichment');
const current = applyDiningScope(reviewed, census, enrichment);
const live = applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(current, read('dietary-corrections')), read('ingredient-guards')), read('ingredient-details'));
const meals = (data, country, filters) => getPool(data, { ...DEFAULT_STATE, country, ...filters });

test('every previously under-target destination gains documented meals, and every prior meal is retained', () => {
  const targets = prior.countries.filter(c => c.everydayCount < 50).map(c => c.code);
  assert.deepEqual(new Set(enrichment.links.map(r => r.country)), new Set(targets));
  for (const country of prior.countries) {
    const before = meals(prior, country.code).visible.map(f => f.id);
    const after = meals(live, country.code).visible.map(f => f.id);
    assert.ok(before.every(id => after.includes(id)), country.code);
    const links = enrichment.links.filter(r => r.country === country.code);
    assert.equal(after.length - before.length, links.length, country.code);
    for (const row of links) {
      const food = live.foods.find(f => f.id === row.foodId);
      assert.ok(after.includes(food.id));
      const evidence = getMealReview(food, country.code).usageEvidence;
      const sourceLinks = sourceLinkItems(evidence.map(e => e.url), {mealUsage:true, sources:live.mealSources, approvedHosts:live.mealScopeMeta.approvedMealUsageHosts});
      assert.equal(sourceLinks.length, new Set(evidence.map(e => e.url)).size);
    }
  }
  assert.equal(meals(prior, 'LK').visible.length, 8);
  assert.equal(meals(live, 'LK').visible.length, 19);
});

test('filtered exploration omits held preparations and confirmed conflicts and reuses only the visible pool', () => {
  const filtered = { selectedOptions: ['E001'] };
  const strict = meals(live, 'LK', filtered);
  const explore = meals(live, 'LK', {...filtered, mode:'explore'});
  assert.equal(strict.visible.length, 0);
  assert.ok(strict.unknown.length > 0);
  assert.deepEqual(explore.visible, strict.unknown);
  for (const food of strict.excluded) assert.ok(!explore.visible.includes(food));
  const newIds = new Set(enrichment.foods.map(food => food.id));
  for (const id of [...newIds, ...Object.keys(PENDING_FOOD_REVIEWS)]) {
    const food = live.foods.find(f => f.id === id);
    assert.ok(evaluateFood(food, DEFAULT_STATE, live).discoverable);
    for (const option of Object.keys(OPTION_POLICY)) {
      const e = evaluateFood(food, {selectedOptions:[option]}, live);
      assert.ok(e.excludedFromExploration, id + ' ' + option);
    }
    assert.ok(evaluateFood(food, {excludedTerms:[live.terms[0].id]}, live).excludedFromExploration);
    if (!newIds.has(id)) continue;
    for (const op of Object.keys(food.evaluations)) {
      assert.equal(evaluateFood(food, {selectedOptions:[op]}, live).status, 'fail', id + ' ' + op);
    }
  }
});
