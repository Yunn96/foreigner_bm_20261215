import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyMealScope, applyDiningScope, getMealReview } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
import { applyIngredientDetails, ingredientSourceItems } from '../src/ingredient-details.js';
import { DEFAULT_STATE, getPool, evaluateFood } from '../src/engine.js';
import { OPTION_POLICY } from '../src/policy.js';
import { sourceLinkItems } from '../src/sources.js';

const read = name => JSON.parse(readFileSync(new URL(`../public/data/${name}.json`, import.meta.url)));
const base = applyMealScope(read('catalog'), read('meal-scope-country'));
const census = read('dining-scope-census');
const previous = read('meal-enrichment');
const expansion = read('meal-expansion-45');
const before = applyDiningScope(base, census, previous);
const after = applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(
  applyDiningScope(base, census, previous, expansion), read('dietary-corrections')),
  read('ingredient-guards')), read('ingredient-details'));
const foodById = new Map(after.foods.map(food => [food.id, food]));

test('each new destination meal has readable evidence and is actually in the unfiltered draw', () => {
  for (const country of before.countries) {
    const state = { ...DEFAULT_STATE, country: country.code };
    const oldIds = getPool(before, state).visible.map(food => food.id);
    const delta = expansion.links.filter(link => link.country === country.code);
    const expected = new Set([...oldIds, ...delta.map(link => link.foodId)]);
    const pool = getPool(after, state);
    assert.equal(expected.size, oldIds.length + delta.length, country.code);
    assert.deepEqual(new Set(pool.visible.map(food => food.id)), expected, country.code);
    assert.equal(after.countries.find(c => c.code === country.code).everydayCount, expected.size);
    if (country.everydayCount >= 50) assert.equal(delta.length, 0);
    for (const link of delta) {
      const review = getMealReview(foodById.get(link.foodId), country.code);
      const urls = review.usageEvidence.map(e => e.url);
      assert.ok(review.reasonKo && review.reasonEn && urls.length);
      assert.equal(sourceLinkItems(urls, { mealUsage:true, sources:after.mealSources,
        approvedHosts:after.mealScopeMeta.approvedMealUsageHosts }).length, new Set(urls).size);
    }
  }
  assert.ok(getPool(after, {...DEFAULT_STATE, country:'LK'}).visible.length >= 50);
});

test('new recipes retain ingredient-level citations and stay out of filtered draws during review', () => {
  for (const record of expansion.foods) {
    const food = foodById.get(record.id);
    for (const ingredient of food.ingredients) {
      assert.ok(ingredient.sourceUrls.length);
      assert.equal(ingredientSourceItems(ingredient.sourceUrls, after).length, ingredient.sourceUrls.length, ingredient.id);
    }
    for (const option of Object.keys(OPTION_POLICY)) {
      const decision = evaluateFood(food, {...DEFAULT_STATE, selectedOptions:[option], mode:'explore'}, after);
      assert.ok(decision.excludedFromExploration, food.id + ' ' + option);
      if (food.evaluations[option]) assert.equal(decision.status, 'fail', food.id + ' ' + option);
    }
  }
  const shakam = foodById.get('WP45_BT_SP');
  assert.equal(evaluateFood(shakam, {...DEFAULT_STATE, selectedOptions:['E001'], mode:'explore'}, after).status, 'unknown');
  assert.deepEqual(ingredientSourceItems(['https://example.org/unregistered-recipe'], after), []);
});

test('destination-specific names do not substitute a different country’s preparation', () => {
  const portugal = new Set(expansion.links.filter(row => row.country === 'PT').map(row => row.nameEn));
  assert.ok(portugal.has('Arroz de pato'));
  assert.ok(!portugal.has('Duck rice'));
  const sriLanka = new Set(getPool(after, {...DEFAULT_STATE, country: 'LK'}).visible.map(row => row.id));
  assert.ok(sriLanka.has('WP45_LK_AT') && sriLanka.has('WP45_LK_MI'));
  const fats = foodById.get('WP45_LK_GH').ingredients.filter(row => row.choiceOperator === 'OR');
  assert.equal(fats.length, 2);
  assert.equal(fats[0].choiceGroupId, fats[1].choiceGroupId);
});
