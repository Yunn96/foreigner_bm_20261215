import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
import { applyIngredientDetails } from '../src/ingredient-details.js';
import { DEFAULT_STATE, evaluateFood, getPool, getDrawCandidates, pickFood } from '../src/engine.js';
import { OPTION_POLICY } from '../src/policy.js';
import { PENDING_FOOD_REVIEWS } from '../src/pending-food-reviews.js';

const read = async name => JSON.parse(await readFile(new URL(`../public/data/${name}.json`, import.meta.url)));
let data = await read('catalog');
data = applyMealScope(data, await read('meal-scope-country'));
data = applyDiningScope(data, await read('dining-scope-census'));
data = applyDietaryCorrections(data, await read('dietary-corrections'));
data = applyIngredientGuards(data, await read('ingredient-guards'));
data = applyIngredientDetails(data, await read('ingredient-details'));
const targetIds = Object.keys(PENDING_FOOD_REVIEWS);
const foods = targetIds.map(id => data.foods.find(food => food.id === id));
const options = Object.keys(OPTION_POLICY);
const state = (food, extra = {}) => ({ ...DEFAULT_STATE, country: food.availableCountries[0], foodScope: 'all', mode: 'explore', ...extra });

test('six pending records bind to the expected current food identities', () => {
  assert.equal(foods.length, 6);
  for (const food of foods) assert.equal(food.nameEn, PENDING_FOOD_REVIEWS[food.id].nameEn);
});

test('all 511 combinations of nine conditions withhold each pending food without inventing TRUE/FALSE', () => {
  assert.equal(options.length, 9);
  for (let mask = 1; mask < 512; mask++) {
    const selectedOptions = options.filter((_, bit) => mask & (1 << bit));
    for (const food of foods) {
      const verdict = evaluateFood(food, state(food, { selectedOptions }), data);
      assert.ok(verdict.excludedFromExploration, `${food.id}/${mask}`);
      const hold = verdict.requirements.find(item => item.reason.type === 'pending_composition_review');
      assert.equal(hold.result, 'UNKNOWN');
      assert.deepEqual(hold.reason.ingredientIds, []);
      assert.equal(verdict.status, verdict.requirements.some(item => item.result === 'FALSE') ? 'fail' : 'unknown');
    }
  }
});

test('actual country pools and draws exclude six foods in both scopes and modes for single and combined conditions', () => {
  const selections = [...options.map(id => [id]), options];
  for (const food of foods) for (const selectedOptions of selections) for (const mode of ['strict', 'explore']) for (const foodScope of ['everyday', 'all']) {
    const pool = getPool(data, state(food, { selectedOptions, mode, foodScope }));
    assert.ok(!pool.visible.some(item => item.id === food.id));
    assert.ok(!getDrawCandidates(pool).some(item => item.id === food.id));
    for (const random of [0, 0.5, 0.999999]) assert.notEqual(pickFood(pool, { random: () => random })?.id, food.id);
    if (pool.all.some(item => item.id === food.id)) assert.ok(pool.excluded.some(item => item.id === food.id));
  }
});

test('ingredient-only and unsupported filters also hold pending foods; no-filter discovery keeps them with an explicit notice', () => {
  const unsupported = data.options.find(option => !OPTION_POLICY[option.id]);
  assert.ok(unsupported);
  for (const food of foods) {
    const absentTerm = data.terms.find(term => !food.ingredients.some(item => item.termId === term.id));
    for (const filters of [{ excludedTerms: [absentTerm.id] }, { selectedOptions: [unsupported.id] }]) {
      const selected = state(food, filters);
      assert.ok(evaluateFood(food, selected, data).excludedFromExploration);
      assert.ok(!getDrawCandidates(getPool(data, selected)).some(item => item.id === food.id));
    }
    const unfiltered = evaluateFood(food, state(food), data);
    assert.equal(unfiltered.status, 'unfiltered');
    assert.equal(unfiltered.excludedFromExploration, false);
    assert.ok(unfiltered.reasons.some(item => item.type === 'pending_composition_review'));
    assert.ok(getDrawCandidates(getPool(data, state(food))).some(item => item.id === food.id));
  }
});
