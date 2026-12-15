import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {applyMealScope, applyDiningScope} from '../src/catalog.js';
import {applyDietaryCorrections} from '../src/corrections.js';
import {applyIngredientGuards} from '../src/ingredient-guards.js';
import {applyIngredientDetails} from '../src/ingredient-details.js';
import {applyRegionalIngredientReviews, REGIONAL_OPTIONS} from '../src/regional-ingredient-reviews.js';
import {applyRecipeSuitability} from '../src/recipe-suitability.js';
import {DEFAULT_STATE, getPool, getDrawCandidates, pickFood} from '../src/engine.js';
const read = name => JSON.parse(readFileSync(new URL('../public/data/'+name+'.json', import.meta.url)));
const meals = applyDiningScope(applyMealScope(read('catalog'), read('meal-scope-country')),
  read('dining-scope-census'), read('meal-enrichment'), read('meal-expansion-45'), read('meal-expansion-46'), read('meal-usage-updates'));
const data = applyRegionalIngredientReviews(applyIngredientDetails(applyIngredientGuards(
  applyDietaryCorrections(meals,read('dietary-corrections')),read('ingredient-guards')),read('ingredient-details')),read('ingredient-reviews-47'));
const original = {...data};
const layer = read('recipe-suitability-48');
applyRecipeSuitability(data,layer);
const counts = {}, ledger = {}, evidence = {}, winners = new Set();
let draws = 0, poolChecks = 0;
for (const {code:country} of data.countries) {
  counts[country] = {};
  for (const foodScope of ['everyday','all']) {
    const state = {...DEFAULT_STATE,country,foodScope};
    const ids = p => getDrawCandidates(p).map(f => f.id);
    assert.deepEqual(ids(getPool(data,state)),ids(getPool(original,state)));
    counts[country][foodScope] = {};
    for (const id of REGIONAL_OPTIONS) {
      const selected = {...state,selectedOptions:[id]};
      const strict = getPool(data,selected);
      const prior = getPool(original,selected);
      const explore = new Set(ids(getPool(data,{...selected,mode:'explore'})));
      const candidates = getDrawCandidates(strict);
      counts[country][foodScope][id] = candidates.length;
      const byFamily = new Map();
      for (const f of candidates) {
        const e = strict.evaluationById[f.id];
        assert.equal(e.status,'pass');
        assert.equal(e.venueSuitability,'UNKNOWN');
        assert.ok(e.recipe.matches.includes(id) && explore.has(f.id));
        assert.notEqual(prior.evaluationById[f.id].status,'fail');
        const key = f.drawFamilyId || f.familyId || f.id;
        if (!byFamily.has(key)) byFamily.set(key,[]);
        byFamily.get(key).push(f.id);
      }
      const families = [...byFamily.values()];
      for (const [i,family] of families.entries()) for (const [j,foodId] of family.entries()) {
        const choices = [(i+0.5)/families.length,(j+0.5)/family.length];
        assert.equal(pickFood(strict,{random:()=>choices.shift()})?.id,foodId);
        draws++; winners.add(foodId);
      }
      if (!candidates.length) assert.equal(pickFood(strict),null);
      for (const f of strict.all) {
        const e = strict.evaluationById[f.id];
        const log = ledger[f.id] ||= {};
        const decision = log[id] ||= {pass:[],fail:[],unknown:[]};
        if (foodScope === 'all') {
          decision[e.status].push(country);
          const byOption = evidence[f.id] ||= {};
          const records = byOption[id] ||= [];
          const reasons = e.reasons.filter(r => !r.optionId || r.optionId === id);
          const proof = {
            status:e.status, recipeId:e.recipe?.id || null,
            reasons:[...new Set(reasons.map(r => r.type))],
            ingredientIds:[...new Set(reasons.flatMap(r => r.ingredientIds || []))],
            sources:[...new Set(reasons.flatMap(r => r.evidenceUrls || []))],
            exploreWithheld:!!e.excludedFromExploration,
          };
          const key = JSON.stringify(proof);
          let existing = records.find(record => record.key === key);
          if (!existing) {
            existing = {key,proof,countries:[]}; records.push(existing);
          }
          existing.countries.push(country);
        }
      }
      poolChecks++;
    }
  }
}
for (const f of data.foods) if (!ledger[f.id]) {
  assert.equal((f.availableCountries || f.countries).filter(c => counts[c]).length,0);
  ledger[f.id] = Object.fromEntries(REGIONAL_OPTIONS.map(id => [id,{pass:[],fail:[],unknown:[]}]));
}
assert.equal(Object.keys(ledger).length,data.foods.length);
const result = {countries:data.countries.length,foods:data.foods.length,poolChecks,draws,
  distinctDrawn:winners.size,counts,decisions:ledger};
if (process.argv[3]) {
  const compact = Object.fromEntries(Object.entries(evidence).map(([food,opts]) => [food,
    Object.fromEntries(Object.entries(opts).map(([id,rows]) => [id,rows.map(({proof,countries})=>({...proof,countries}))]))]));
  writeFileSync(process.argv[3],JSON.stringify(compact));
}
if (process.argv[2]) writeFileSync(process.argv[2],JSON.stringify(result));
console.log(JSON.stringify({countries:result.countries,foods:result.foods,poolChecks,draws,distinctDrawn:winners.size,
  everydayWithMatches:Object.values(counts).filter(c => Object.values(c.everyday).some(Boolean)).length,
  noMealMatches:Object.keys(counts).filter(c => !Object.values(counts[c].everyday).some(Boolean))}));
