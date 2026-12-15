import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyMealScope, applyDiningScope, getMealReview, getDisplayName } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
import { applyIngredientDetails, ingredientSourceItems } from '../src/ingredient-details.js';
import { DEFAULT_STATE, getPool, evaluateFood } from '../src/engine.js';
import { OPTION_POLICY } from '../src/policy.js';
import { sourceLinkItems } from '../src/sources.js';

const read = name => JSON.parse(readFileSync(new URL(`../public/data/${name}.json`, import.meta.url)));
const base = applyMealScope(read('catalog'), read('meal-scope-country'));
const prior = ['dining-scope-census', 'meal-enrichment', 'meal-expansion-45'].map(read);
const additions = read('meal-expansion-46');
const previous = applyDiningScope(base, ...prior);
const current = applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(
  applyDiningScope(base, ...prior, additions), read('dietary-corrections')),
  read('ingredient-guards')), read('ingredient-details'));
const byId = new Map(current.foods.map(food => [food.id, food]));

test('each regional meal appears once in its actual country pool with readable evidence', () => {
  for (const country of current.countries) {
    const state = { ...DEFAULT_STATE, country:country.code };
    const oldIds = getPool(previous, state).visible.map(food => food.id);
    const added = additions.links.filter(row => row.country === country.code);
    const expected = new Set([...oldIds, ...added.map(row => row.foodId)]);
    assert.equal(expected.size, oldIds.length + added.length, country.code);
    const all = getPool(current, {...state, foodScope:'all'}).visible.map(food => food.id);
    for (const row of additions.duplicateMeals.filter(row => row.country === country.code)) {
      assert.ok(expected.delete(row.foodId) && expected.has(row.retainedFoodId));
      assert.ok(!all.includes(row.foodId) && all.includes(row.retainedFoodId));
    }
    const pool = getPool(current, state);
    assert.equal(pool.visible.length, expected.size, country.code);
    assert.deepEqual(new Set(pool.visible.map(food => food.id)), expected, country.code);
    assert.equal(country.everydayCount, expected.size, country.code);
    for (const row of added) {
      const evidence = getMealReview(byId.get(row.foodId), country.code).usageEvidence;
      const urls = new Set(evidence.map(entry => entry.url));
      assert.ok(urls.size && row.reasonKo && row.reasonEn);
      assert.equal(sourceLinkItems([...urls], { mealUsage:true, sources:current.mealSources,
        approvedHosts:current.mealScopeMeta.approvedMealUsageHosts }).length, urls.size);
    }
    assert.ok(pool.visible.length >= 50, country.code + ' needs 50 default meal candidates');
  }
});

test('each regional evidence link is a single absolute source address', () => {
  const urls = new Set([
    ...additions.sources.map(source => source.url),
    ...additions.ingredientReferences.map(source => source.url),
    ...additions.foods.flatMap(food => food.sourceUrls),
    ...additions.foods.flatMap(food => food.ingredients.flatMap(item => item.sourceUrls))
  ]);
  for (const url of urls) {
    assert.equal(new URL(url).protocol, 'https:', url);
    assert.doesNotMatch(url, /\s|\/wiki\/turn\d/, url);
    assert.equal(url.split('://').length, 2, url);
  }
});

test('a verified meal does not grant dietary approval to a new preparation', () => {
  for (const {id} of additions.foods) {
    const food = byId.get(id);
    assert.ok(food.ingredients.length && food.sourceUrls.length && food.mapQuery);
    for (const item of food.ingredients) {
      assert.ok(item.sourceUrls.length);
      assert.equal(ingredientSourceItems(item.sourceUrls, current).length, item.sourceUrls.length, item.id);
    }
    for (const option of Object.keys(OPTION_POLICY)) {
      const result = evaluateFood(food, {...DEFAULT_STATE, selectedOptions:[option], mode:'explore'}, current);
      assert.equal(result.excludedFromExploration, true, id + ' ' + option);
      if (food.evaluations[option]) assert.equal(result.status, 'fail', id + ' ' + option);
    }
  }
});

test('survey and field cookbook identities retain the local evidence for each preparation', () => {
  for (const food of additions.foods) {
    const proof = food.identityEvidence;
    if (!proof) {
      assert.ok(food.sourceUrls.some(url => /\.wikipedia\.org$/.test(new URL(url).hostname)), food.id);
      continue;
    }
    assert.ok(['institutional_field_survey','attributed_culinary_fieldwork'].includes(proof.type));
    const cookbook = proof.type === 'attributed_culinary_fieldwork';
    if (cookbook) {
      const reference = additions.ingredientReferences.find(source => source.url === proof.recipeUrl);
      for (const field of ['author', 'cook', 'location', 'mealContext']) {
        assert.ok(proof[field]?.trim());
        assert.equal(reference[field], proof[field]);
      }
      assert.equal(reference.sourceType, proof.type);
    }
    assert.ok(food.countries.includes(proof.country));
    assert.ok(proof.publisher && proof.communityOrRegion && proof.readScope && proof.methodUrl !== proof.recipeUrl);
    assert.equal(new URL(proof.methodUrl).protocol, 'https:');
    assert.ok(food.sourceUrls.includes(proof.recipeUrl));
    const [recipe] = ingredientSourceItems([proof.recipeUrl], current);
    assert.equal(recipe.culinaryFieldwork, cookbook, food.id);
    assert.equal(recipe?.institutional, !cookbook, food.id);
    assert.equal(recipe.label, proof.publisher);
    const meal = getMealReview(byId.get(food.id), proof.country);
    assert.ok(meal.usageEvidence.some(item => item.url === proof.recipeUrl));
  }
});

test('field cookbook ingredient links require attribution, place, meal context and an ingredient role', () => {
  const recipe = additions.ingredientReferences.find(row => row.sourceType === 'attributed_culinary_fieldwork');
  assert.ok(recipe);
  for (const field of ['author', 'cook', 'location', 'mealContext', 'recipeScope', 'sourceRole']) {
    const incomplete = { ...recipe, [field]: field === 'sourceRole' ? 'meal_usage_only' : '' };
    assert.deepEqual(ingredientSourceItems([recipe.url], { mealIngredientReferences:[incomplete] }), []);
  }
});

test('a culinary origin outside the destination list stays distinct from the place serving the dish', () => {
  const food = byId.get('WP46_PA_RCAP');
  assert.deepEqual(food.countries, ['VE']);
  assert.equal(current.culinaryCountries.find(country => country.code === 'VE').nameKo, '베네수엘라');
  assert.ok(!current.countries.some(country => country.code === 'VE'));
  assert.deepEqual(food.availableCountries, ['PA']);
  assert.equal(getMealReview(food, 'PA').relationType, 'adopted_international');
  assert.ok(getPool(current, {...DEFAULT_STATE, country:'PA'}).visible.some(item => item.id === food.id));
});

test('destination names follow the selected country and preserve the documented identity elsewhere', () => {
  const food = { nameEn: 'Kenyan nyama choma', nameKo: '케냐 냐마 초마', diningReviews: { TZ: { destinationName: { en: 'Nyama choma', ko: '냐마 초마' } } } };
  assert.equal(getDisplayName(food, 'TZ', 'en'), 'Nyama choma');
  assert.equal(getDisplayName(food, 'TZ', 'ko'), '냐마 초마');
  assert.equal(getDisplayName(food, 'KE', 'ko'), '케냐 냐마 초마');
  assert.equal(getDisplayName({ raw: 'salt' }, 'TZ', 'ko'), 'salt');
});
