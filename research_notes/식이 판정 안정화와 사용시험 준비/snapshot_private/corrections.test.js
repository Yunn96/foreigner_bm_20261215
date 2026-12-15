import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections, validCorrection } from '../src/corrections.js';
import { DEFAULT_STATE, evaluateFood, getPool } from '../src/engine.js';

const read = async file => JSON.parse(await readFile(new URL(`../public/data/${file}`, import.meta.url), 'utf8'));
const base = applyDiningScope(applyMealScope(await read('catalog.json'), await read('meal-scope-country.json')), await read('dining-scope-census.json'));
const overlay = await read('dietary-corrections.json');
const before = JSON.stringify(base);
const data = applyDietaryCorrections(base, overlay);
const scopeProposal = JSON.parse(await readFile(new URL('../../../research_notes/음식 판정 교정과 재검증/scope_patches.json', import.meta.url), 'utf8'));
const select = (food, optionId) => ({ ...DEFAULT_STATE, country: food.availableCountries[0], selectedOptions: [optionId], foodScope: 'all', mode: 'explore' });
const confirmed = {
  WP_D1206: ['E001', 'E004'], WP5_ASX_026: ['P003', 'P008'], WP_D1335: ['E003', 'E004', 'E005'],
  WP7_EU_278: ['E002', 'E003', 'E005'], WP8_OT_001: ['E002', 'E004', 'P008'],
  WP_D784: ['E001', 'E003'], WP_D1138: ['E001', 'E003', 'P008'],
};

test('all 18 source-adjudicated misses fail and leave actual exploration/draw pools', () => {
  let pairs = 0;
  for (const [id, options] of Object.entries(confirmed)) {
    const food = data.foods.find(item => item.id === id);
    for (const optionId of options) {
      const state = select(food, optionId);
      assert.equal(evaluateFood(food, state, data).status, 'fail', `${id}/${optionId}`);
      assert.ok(!getPool(data, state).visible.some(item => item.id === id), `${id}/${optionId}`);
      pairs++;
    }
  }
  assert.equal(pairs, 18);
});

test('correction layer preserves historical data, food counts, countries, identities and meal links', () => {
  assert.equal(JSON.stringify(base), before);
  assert.equal(data.foods.length, 2244);
  assert.deepEqual(data.countries, base.countries);
  for (let i = 0; i < base.foods.length; i++) for (const field of ['id', 'compositionId', 'identityStatus', 'countries', 'availableCountries', 'everydayCountries', 'evaluations']) {
    assert.deepEqual(data.foods[i][field], base.foods[i][field], `${base.foods[i].id}/${field}`);
  }
  assert.throws(() => applyDietaryCorrections(data, overlay), /Stale|Duplicate/);
});

test('mandatory alternatives do not turn an individual species or optional meat into a definite conflict', () => {
  for (const [id, optionIds] of [['WP7_EU_278', ['P001']], ['WP8_OT_001', ['P002', 'P003', 'E005']], ['WP_D1138', ['E002', 'P001', 'P002']]]) {
    const food = data.foods.find(item => item.id === id);
    for (const optionId of optionIds) assert.notEqual(evaluateFood(food, select(food, optionId), data).status, 'fail', `${id}/${optionId}`);
  }
});

test('each required branch and source-scoped mandatory group is necessary to sustain a reviewed exclusion', () => {
  const source = data.foods.find(item => item.id === 'WP7_EU_278');
  for (const mutate of [
    food => { food.reviewedExclusions.E002.choiceGroup.required = false; },
    food => { food.reviewedExclusions.E002.choiceGroup.exhaustive = false; },
    food => { food.reviewedExclusions.E002.choiceGroup.alternatives[1].ingredientIds = []; },
    food => { food.reviewedExclusions.E002.choiceGroup.alternatives.pop(); },
    food => { food.ingredients.find(item => item.id === food.reviewedExclusions.E002.ingredientIds[0]).presence = 'optional'; },
    food => { food.ingredients.find(item => item.id === food.reviewedExclusions.E002.ingredientIds[0]).nameEn = 'tofu'; },
    food => { food.reviewedExclusions.E002.evidenceUrls = ['https://example.com']; },
    food => { food.compositionId = 'another-composition'; },
    food => { food.reviewedExclusions.E002.policyVersion = 'unreviewed'; },
  ]) {
    const food = structuredClone(source); mutate(food);
    const result = evaluateFood(food, select(food, 'E002'), data);
    assert.equal(result.status, 'unknown');
    assert.equal(result.excludedFromExploration, true);
  }
});

test('unsupported predicates, stale inputs and unreviewed additions cannot enter the layer', () => {
  for (const mutate of [
    patch => { patch.foods[0].expectedNameEn = 'another-food'; },
    patch => { patch.foods[0].expectedIngredients = []; },
    patch => { patch.foods[0].foodId = 'held_or_unknown_food'; },
    patch => { patch.foods[0].decisions[0].optionId = 'A001'; },
    patch => { patch.foods[0].decisions[0].kind = 'pass'; },
    patch => { patch.foods[0].decisions[0].ingredientIds = ['missing']; },
  ]) {
    const patch = structuredClone(overlay); mutate(patch);
    assert.throws(() => applyDietaryCorrections(base, patch));
  }
});

test('all applied review decisions have valid proof and no corrected option creates TRUE', () => {
  for (const food of data.foods) for (const decision of Object.values(food.reviewedExclusions || {})) {
    assert.equal(validCorrection(food, decision), true, `${food.id}/${decision.optionId}`);
    const result = evaluateFood(food, select(food, decision.optionId), data);
    assert.notEqual(result.status, 'pass');
    if (['possible', 'unknown'].includes(decision.kind)) {
      assert.equal(result.status, 'unknown');
      assert.equal(result.excludedFromExploration, true);
    }
  }
});

test('all 33 prior scope holds have explicit prospective scope, with uncertain versions still withheld', () => {
  let pairs = 0;
  for (const patch of scopeProposal.foods) {
    const food = data.foods.find(item => item.id === patch.foodId);
    assert.equal(food.nameEn, patch.nameEn);
    assert.ok(food.dietaryReview.scopeNoteKo);
    for (const decision of patch.decisions) {
      const result = evaluateFood(food, select(food, decision.optionId), data);
      assert.equal(result.status, decision.kind === 'core' ? 'fail' : 'unknown', `${food.id}/${decision.optionId}`);
      if (decision.kind !== 'core') assert.equal(result.excludedFromExploration, true);
      pairs++;
    }
    if (patch.resolutionMode === 'explicit_existing_composition') assert.equal(food.mapQueryEnglish, food.nameEn);
  }
  assert.equal(pairs, 33);
});
