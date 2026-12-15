import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
import { DEFAULT_STATE, evaluateFood, getPool } from '../src/engine.js';
const read = async name => JSON.parse(await readFile(new URL(`../public/data/${name}`, import.meta.url), 'utf8'));
const base = applyDietaryCorrections(applyDiningScope(applyMealScope(await read('catalog.json'), await read('meal-scope-country.json')), await read('dining-scope-census.json')), await read('dietary-corrections.json'));
const data = applyIngredientGuards(base, await read('ingredient-guards.json'));
const food = id => data.foods.find(f => f.id === id);
const assess = (id, opt) => evaluateFood(food(id), { ...DEFAULT_STATE, selectedOptions: [opt] }, data);

test('documented meat alternatives exclude the group without making each species mandatory', () => {
  for (const id of ['WP_D696', 'WP5_EUX_004']) {
    for (const opt of ['E001', 'E002', 'E003', 'E004', 'E005']) assert.equal(assess(id, opt).status, 'fail');
  }
  assert.equal(assess('WP_D696', 'P001').status, 'unknown');
  assert.equal(assess('WP5_EUX_004', 'P002').status, 'unknown');
  assert.equal(assess('WP5_EUX_004', 'P008').status, 'fail');
  const pool = getPool(data, { ...DEFAULT_STATE, country: 'TH', foodScope: 'all', mode: 'explore', selectedOptions: ['E005', 'P008'] });
  assert.ok(!pool.visible.some(f => f.id === 'WP_D696'));
});

test('ghee evidence affects dairy exclusion while generic broad recipes keep possible status', () => {
  for (const opt of ['E001', 'E004']) assert.equal(assess('WP_D500', opt).status, 'fail');
  for (const [id, opts] of [['WP_D508', ['E001', 'E002', 'E003', 'E004', 'E005', 'P002', 'P008']], ['WP_D095', ['E001', 'E002', 'E003', 'E004']], ['WP9_AS_013', ['E001', 'E002', 'E003', 'E004']], ['WP_D569', ['E005']]]) {
    for (const opt of opts) {
      const value = assess(id, opt);
      assert.equal(value.status, 'unknown', `${id}/${opt}`);
      assert.equal(value.excludedFromExploration, true, `${id}/${opt}`);
      assert.notEqual(value.reasons[0].type, 'documented_possible_ingredient_conflict', 'Reviewed dish decision must retain priority');
    }
  }
  // Torly's reviewed evidence does not identify pig origin. Missing that proof
  // remains UNKNOWN; the group review cannot silently impose a pig hold.
  assert.equal(assess('WP_D508', 'P001').status, 'unknown');
  assert.equal(assess('WP_D508', 'P001').excludedFromExploration, false);
});

test('Bibimbap ingredient links now hold it from vegan exploration without inventing definite incompatibility', () => {
  const value = assess('WP_D001', 'E001');
  assert.equal(value.status, 'unknown');
  assert.equal(value.reasons[0].type, 'documented_possible_ingredient_conflict');
  assert.ok(value.reasons[0].ingredientIds.length);
  assert.equal(value.venueSuitability, 'UNKNOWN');
  const state = { ...DEFAULT_STATE, country: 'KR', mode: 'explore', foodScope: 'everyday', selectedOptions: ['E001'] };
  assert.ok(!getPool(data, state).visible.some(f => f.id === 'WP_D001'));
  assert.ok(getPool(data, { ...state, selectedOptions: [] }).visible.some(f => f.id === 'WP_D001'));
});

test('generic meat and seafood links close the gap while animal species remain unassigned', () => {
  for (const opt of ['E001', 'E002', 'E003', 'E004', 'P003']) {
    const result = assess('WP_D158', opt);
    assert.equal(result.status, 'unknown');
    assert.equal(result.excludedFromExploration, true);
    assert.equal(result.reasons[0].type, 'documented_possible_ingredient_conflict');
  }
  for (const opt of ['P001', 'P002']) {
    const result = assess('WP_D158', opt);
    assert.equal(result.status, 'unknown');
    assert.equal(result.excludedFromExploration, false);
  }
});
