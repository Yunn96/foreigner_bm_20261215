import test from 'node:test';
import {ingredientDetailMarkup} from '../src/ingredient-detail-view.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyMealScope, applyDiningScope} from '../src/catalog.js';
import {applyDietaryCorrections} from '../src/corrections.js';
import {applyIngredientGuards} from '../src/ingredient-guards.js';
import {applyIngredientDetails} from '../src/ingredient-details.js';
import {applyRegionalIngredientReviews, REGIONAL_OPTIONS} from '../src/regional-ingredient-reviews.js';
import {DEFAULT_STATE, evaluateFood, getPool, getDrawCandidates} from '../src/engine.js';
const read = name => JSON.parse(readFileSync(new URL('../public/data/'+name+'.json', import.meta.url)));
const links = read('meal-expansion-46');
const prior = applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(applyDiningScope(
  applyMealScope(read('catalog'),read('meal-scope-country')),read('dining-scope-census'),read('meal-enrichment'),
  read('meal-expansion-45'),links),read('dietary-corrections')),read('ingredient-guards')),read('ingredient-details'));
const layer = read('ingredient-reviews-47');
const data = applyRegionalIngredientReviews(prior,layer);
const byId = new Map(data.foods.map(f => [f.id,f]));
const reviewIds = new Set(links.foods.map(f => f.id));

test('regional source review covers each preparation, and its nine decisions reach the engine', () => {
  assert.deepEqual(new Set(layer.foods.map(x => x.foodId)),reviewIds);
  for (const review of layer.foods) {
    const f = byId.get(review.foodId);
    for (const optionId of REGIONAL_OPTIONS) {
      const e = evaluateFood(f,{...DEFAULT_STATE,selectedOptions:[optionId]},data);
      const expected = review.decisions[optionId];
      assert.equal(e.requirements.find(r => r.optionId === optionId).result,expected.result,f.id+' '+optionId);
      assert.equal(e.status,expected.result === 'FALSE' ? 'fail' : 'unknown');
      if (expected.result === 'FALSE') assert.ok(e.reasons.some(r => r.optionId === optionId && r.ingredientIds.length && r.evidenceUrls.length));
      else assert.equal(e.excludedFromExploration,true);
    }
  }
});

test('country, meal scope and exploration mode use the same validated exclusion in actual draw candidates', () => {
  for (const {code:country} of data.countries) for (const foodScope of ['all','everyday']) {
    const state = {...DEFAULT_STATE,country,foodScope};
    const plain = getPool(data,state);
    const baseIds = new Set(getDrawCandidates(getPool(prior,state)).map(f => f.id));
    assert.deepEqual(new Set(getDrawCandidates(plain).map(f => f.id)),baseIds,country+' '+foodScope);
    for (const row of links.links.filter(x => x.country===country && reviewIds.has(x.foodId))) assert.ok(baseIds.has(row.foodId),row.foodId);
    for (const optionId of REGIONAL_OPTIONS) for (const mode of ['strict','explore']) {
      const pool = getPool(data,{...state,mode,selectedOptions:[optionId]});
      assert.ok(getDrawCandidates(pool).every(f => !reviewIds.has(f.id)),country+' '+optionId+' '+mode);
      assert.equal(pool.all.length,plain.all.length);
    }
  }
});
test('household variants preserve disjunctions and raw evidence, including exact custom exclusions', () => {
  const f = byId.get('WP46_KH_RVWAT');
  const app = (options,terms=[]) => evaluateFood(f,{...DEFAULT_STATE,mode:'explore',selectedOptions:options,excludedTerms:terms},data);
  assert.equal(app(['E003']).status,'fail');
  assert.equal(app(['P003']).status,'unknown');
  assert.equal(app(['P003']).excludedFromExploration,true);
  const egg = f.ingredients.find(x => x.raw === 'Egg, duck, whole');
  assert.ok(egg && f.ingredients.some(x => x.raw === 'Sauce, fish' && x.presence === 'variant_only'));
  assert.ok(app([], [egg.termId]).excludedFromExploration);
  assert.equal(app(['E003','P003']).status,'fail');
});
test('invalid sources, composition and attempted suitability do not enter the application', () => {
  const x=layer.foods.find(x => x.kind==='household');
  for (const bad of [{...x,scope:'other preparation'}, {...x,receipts:x.receipts.map(r=>({...r,url:'https://example.com/other'}))},
    {...x,decisions:{...x.decisions,E001:{result:'TRUE',ingredientIds:[],basis:'absence_unverified'}}}]) {
    assert.throws(()=>applyRegionalIngredientReviews(prior,{...layer,foods:layer.foods.map(r=>r===x ? bad : r)}));
  }
});

test('Guanacaste maize dish omits the rice explicitly negated in its source', () => {
  const food = byId.get('WP46_CR_RARR');
  assert.ok(food.ingredients.some(row => row.raw === 'maize'));
  assert.ok(food.ingredients.some(row => row.raw === 'chicken'));
  assert.ok(!food.ingredients.some(row => row.raw === 'rice'));
  assert.equal(evaluateFood(food, {...DEFAULT_STATE, selectedOptions:['E005']}, data).status, 'fail');
  assert.match(ingredientDetailMarkup(food, data), /대조한 원문 위치/);
});

test('a meat or fish filling excludes vegetarian draws while fish remains preparation dependent', () => {
  const food = byId.get('WP46_SG_YT');
  const evaluate = option => evaluateFood(food, {...DEFAULT_STATE, mode:'explore', selectedOptions:[option]}, data);
  assert.ok(evaluate('E002').reasons.some(row => row.type === 'regional_documented_alternatives'));
  assert.equal(evaluate('P003').status, 'unknown');
  assert.equal(evaluate('P003').excludedFromExploration, true);
  assert.ok(food.ingredients.some(row => row.raw === 'tofu' && row.presence !== 'core'));
});
