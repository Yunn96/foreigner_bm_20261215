import {applyDiningScope,applyMealScope} from '../src/catalog.js';
import {applyDietaryCorrections} from '../src/corrections.js';
import {applyIngredientGuards} from '../src/ingredient-guards.js';
import {applyIngredientDetails} from '../src/ingredient-details.js';
import {applyRegionalIngredientReviews,REGIONAL_OPTIONS} from '../src/regional-ingredient-reviews.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyRecipeSuitability, matchDocumentedRecipe} from '../src/recipe-suitability.js';
import {DEFAULT_STATE, sanitizeState, evaluateFood, getPool, getDrawCandidates, pickFood} from '../src/engine.js';

const read = id => JSON.parse(readFileSync(new URL('../public/data/'+id+'.json',import.meta.url)));
const layer = read('recipe-suitability-48');
const food = read('catalog').foods.find(row => row.id === 'WP_D005');
const forms = layer.recipes.filter(row => row.foodId === food.id);
const state = {...DEFAULT_STATE,country:'KR'};
const requirements = (...ids) => ids.map(optionId => ({optionId,result:'UNKNOWN'}));
function fixture(rows) {
  return applyRecipeSuitability({foods:[food]},{schemaVersion:1,recipes:rows});
}

test('the chosen Kongguksu recipe qualifies with cucumber and tomato; the egg-topped one does not qualify for vegan', () => {
  const db = read('catalog');
  applyRecipeSuitability(db,{schemaVersion:1,recipes:forms});
  const selected = {...state,selectedOptions:['E001','P008']};
  const evaluated = evaluateFood(food,selected,db);
  assert.equal(evaluated.status,'pass');
  assert.ok(evaluated.recipe.url.includes('korea.net'));
  assert.ok(evaluated.requirements.every(r => r.result === 'TRUE'));
  assert.equal(evaluated.venueSuitability,'UNKNOWN');
  assert.equal(pickFood(getPool(db,selected)).id,food.id);
  assert.equal(matchDocumentedRecipe(fixture(forms.filter(row=>row.parts.some(p=>p.type==='egg'))),food,state,requirements('E001')),null);
});

test('two individually valid preparations cannot be combined to qualify a mixed selection', () => {
  const db = fixture([{...forms[0],id:'one',parts:[{name:'onions',type:'allium'}]},
    {...forms[0],id:'two',parts:[{name:'eggs',type:'egg'}]}]);
  assert.ok(matchDocumentedRecipe(db,food,state,requirements('E001')));
  assert.ok(matchDocumentedRecipe(db,food,state,requirements('P008')));
  assert.equal(matchDocumentedRecipe(db,food,state,requirements('E001','P008')),null);
});

test('source-specific holds, unsupported options, location, conflict, stale filters and explicit ingredient requests block positive results', () => {
  const db = fixture([{...forms[0],parts:[{type:'plant',name:'rice'}],hold:['P001']}]);
  for (const args of [[state,requirements('P001')],[state,requirements('ALLERGY')],[{...state,country:'JP'},requirements('E001')],
    [{...state,invalidSelectionCount:1},requirements('E001')],[{...state,excludedTerms:['milk']},requirements('P002')],
    [state,[{optionId:'P002',result:'FALSE'}]]]) assert.equal(matchDocumentedRecipe(db,food,...args),null);
  const incomplete = fixture([{...forms[0],parts:[{type:'unknown',name:'seasoning'}]}]);
  assert.equal(matchDocumentedRecipe(incomplete,food,state,requirements('P001')),null);
});

test('corrupt scope, unclassified ingredients and unsafe URLs cannot produce a positive draw', () => {
  for (const changes of [{compositionId:'different'},{countries:['XX']},{url:'http://example.org/'},
    {parts:[{name:'sauce',type:'missing'}]},{passageHash:''},{componentSources:[{label:'source',url:'javascript:void(0)'}]}])
    assert.throws(()=>fixture([{...forms[0],...changes}]));
  const data=read('catalog');
  applyRecipeSuitability(data,null);
  assert.equal(evaluateFood(food,{...state,selectedOptions:['E001']},data).status,'unknown');
});

test('Korean pork and beef exclusions keep distinct local recipes and require one preparation for a combined draw', () => {
  const db = read('catalog');
  // Include the later Korean catalog additions through the same layers as the app.
  const meals = applyDiningScope(applyMealScope(db,read('meal-scope-country')),
    read('dining-scope-census'),read('meal-enrichment'),read('meal-expansion-45'),read('meal-expansion-46'));
  const current = applyRegionalIngredientReviews(applyIngredientDetails(applyIngredientGuards(
    applyDietaryCorrections(meals,read('dietary-corrections')),read('ingredient-guards')),
    read('ingredient-details')),read('ingredient-reviews-47'));
  applyRecipeSuitability(current,layer);
  const pool = options => getPool(current,{...state, foodScope:'everyday',selectedOptions:options});
  const pork = pool(['P001']), beef = pool(['P002']), both = pool(['P001','P002']);
  const has = (p,id) => getDrawCandidates(p).some(f=>f.id===id);
  for (const id of ['WP_D004','WP_D156','WP_D157','WP_D159','WP5_AS_006']) {
    for (const p of [pork,beef,both]) assert.ok(has(p,id),id);
  }
  assert.ok(has(beef,'WP5_AS_001') && !has(pork,'WP5_AS_001'));
  assert.ok(has(pork,'WP_D152') && !has(beef,'WP_D152'));
  const tangsuyuk='WP5_AS_015';
  assert.match(pork.evaluationById[tangsuyuk].recipe.mapNames.local,/소고기/);
  assert.match(beef.evaluationById[tangsuyuk].recipe.mapNames.local,/돼지고기/);
  assert.equal(has(both,tangsuyuk),false);
  assert.ok(layer.recipes.filter(r=>r.id.startsWith('KR49_')).every(r=>
    r.countries.join()==='KR' &&
    REGIONAL_OPTIONS.filter(id=>id.startsWith('P') && id!=='P003').every(id=>r.hold.includes(id) === !['P001','P002'].includes(id))));
});

test('country meal pools keep both meat restrictions on one sourced recipe and draw it', () => {
  const meals = applyDiningScope(applyMealScope(read('catalog'),read('meal-scope-country')),
    read('dining-scope-census'),read('meal-enrichment'),read('meal-expansion-45'),read('meal-expansion-46'));
  const data = applyRegionalIngredientReviews(applyIngredientDetails(applyIngredientGuards(
    applyDietaryCorrections(meals,read('dietary-corrections')),read('ingredient-guards')),read('ingredient-details')),read('ingredient-reviews-47'));
  applyRecipeSuitability(data,layer);
  const choices = [['P001'],['P002'],['P001','P002']];
  for (const {code:country} of data.countries) {
    for (const selectedOptions of choices) {
      const pool = getPool(data,{...DEFAULT_STATE,country,foodScope:'everyday',selectedOptions});
      const candidates = getDrawCandidates(pool);
      assert.ok(candidates.length, country+' '+selectedOptions.join('+'));
      for (const food of candidates) {
        const recipe = pool.evaluationById[food.id].recipe;
        assert.ok(recipe.countries.includes(country) && selectedOptions.every(opt=>recipe.matches.includes(opt)));
        if (selectedOptions.includes('P001')) assert.ok(!recipe.parts.some(p=>p.type==='pork'));
        if (selectedOptions.includes('P002')) assert.ok(!recipe.parts.some(p=>p.type==='beef'));
      }
      assert.ok(candidates.includes(pickFood(pool)));
    }
  }
  const ids = (country,selectedOptions) => getDrawCandidates(getPool(data,
    {...DEFAULT_STATE,country,foodScope:'everyday',selectedOptions})).map(f=>f.id);
  assert.ok(ids('PH',['P001']).includes('WP46_PH_M339'));
  assert.ok(!ids('PH',['P002']).includes('WP46_PH_M339'));
  assert.ok(ids('VN',['P002']).includes('WP_D209'));
  assert.ok(!ids('VN',['P001','P002']).includes('WP_D209'));
  assert.ok(ids('BE',['P001','P002']).includes('WP5_EUX_006'));
});

test('seafood variants are withheld in exploration and an independently sourced alternative remains drawable', () => {
  const fish = {...forms[0], id:'anchovy', parts:[{name:'anchovy stock', type:'fish'}],hold:[]};
  const selected = {...state,selectedOptions:['P003']};
  const blocked = fixture([fish]);
  const uncertain = evaluateFood(food,selected,blocked);
  assert.equal(uncertain.status,'unknown');
  assert.equal(uncertain.excludedFromExploration,true);
  assert.ok(uncertain.reasons.some(r=>r.type==='seafood_variant' && r.evidenceUrls.includes(fish.url)));
  assert.equal(pickFood(getPool(blocked,{...selected,mode:'explore'})),null);
  const mixed = fixture([fish,forms[0]]);
  assert.equal(evaluateFood(food,selected,mixed).recipe.id,forms[0].id);
});

test('seafood evidence is bound to the dish, composition and country, and a defining ingredient blocks a positive match', () => {
  const entry = {...layer.seafoodFindings.find(f=>f.scope==='core'),foodId:food.id,compositionId:food.compositionId,countries:['KR']};
  const assess = row => applyRecipeSuitability({foods:[food]},{schemaVersion:1,recipes:forms,seafoodFindings:[row]});
  assert.equal(evaluateFood(food,{...state,selectedOptions:['P003']},assess(entry)).status,'fail');
  for (const override of [{foodId:'ZZZ'},{countries:['QQ']},{url:'http://example.org'},{scope:'guess'}]) {
    assert.throws(()=>assess({...entry,...override}));
  }
});

test('seafood with either meat exclusion uses the same regional meal in Peru, Ecuador and Jamaica', () => {
  const meals = applyDiningScope(applyMealScope(read('catalog'),read('meal-scope-country')),
    read('dining-scope-census'),read('meal-enrichment'),read('meal-expansion-45'),read('meal-expansion-46'));
  const data = applyRegionalIngredientReviews(applyIngredientDetails(applyIngredientGuards(
    applyDietaryCorrections(meals,read('dietary-corrections')),read('ingredient-guards')),read('ingredient-details')),read('ingredient-reviews-47'));
  applyRecipeSuitability(data,layer);
  for (const [country,foodId,meat] of [
    ['PE','WP_D133','beef'], ['PE','WP_D562',null],
    ['EC','WP5_OT_005','beef'], ['EC','WP46_EC_RCHO',null],
    ['JM','WP45_JM_CK',null], ['JM','WP5_OTX_018',null], ['VN','WP_D220','pork'],
  ]) {
    for (const options of [['P001'],['P002'],['P001','P002']]) {
      const selectedOptions = ['P003',...options];
      const pool = getPool(data,{...DEFAULT_STATE,country,foodScope:'everyday',selectedOptions});
      const eligible = getDrawCandidates(pool).some(food=>food.id===foodId);
      const conflicts = (meat==='beef' && options.includes('P002')) || (meat==='pork' && options.includes('P001'));
      assert.equal(eligible,!conflicts,country+' '+foodId+' '+selectedOptions.join('+'));
      if (eligible) {
        const assessment = pool.evaluationById[foodId];
        assert.ok(assessment.recipe.countries.includes(country));
        assert.ok(selectedOptions.every(option=>assessment.recipe.matches.includes(option)));
        assert.ok(assessment.requirements.every(req=>req.reason.recipeId===assessment.recipe.id));
      }
    }
  }
});

test('plant diets use the selected recipe, including stock, fungus, fish and cheese coagulant', () => {
  const meals = applyDiningScope(applyMealScope(read('catalog'),read('meal-scope-country')),
    read('dining-scope-census'),read('meal-enrichment'),read('meal-expansion-45'),read('meal-expansion-46'));
  const data = applyRegionalIngredientReviews(applyIngredientDetails(applyIngredientGuards(
    applyDietaryCorrections(meals,read('dietary-corrections')),read('ingredient-guards')),read('ingredient-details')),read('ingredient-reviews-47'));
  applyRecipeSuitability(data,layer);
  const recipes = new Map(layer.recipes.map(row=>[row.id,row]));
  const profiles = ['E001','E002','E003','E004','E005'];
  for (const [country,food] of [['ID','WP_D240'],['ET','WP_D105'],['EG','WP_D104']]) {
    const selectedOptions = ['E001','P001','P002','P003'];
    const pool = getPool(data,{...DEFAULT_STATE,country,foodScope:'everyday',selectedOptions});
    assert.ok(getDrawCandidates(pool).some(item => item.id===food),country+' '+food);
    assert.ok(selectedOptions.every(option => pool.evaluationById[food].recipe.matches.includes(option)));
  }
  for (const [country,food,allowed] of [
    ['KR','WP_D159',profiles],
    ['PE','WP_D566',profiles],
    ['LA','WP46_LA_RKMW',profiles],
    ['EC','WP46_EC_RCHO',profiles],
    ['EC','WP5_OT_005',[]],
    ['PH','WP46_PH_RSIN',['E005']],
    ['OM','WP46_OM_RSHA',['E002','E004','E005']],
    ['BT','WP46_BT_RJAJ',['E002','E003','E005']],
  ]) {
    for (const option of profiles) {
      const pool = getPool(data,{...DEFAULT_STATE,country,foodScope:'everyday',selectedOptions:[option]});
      const evaluation = pool.evaluationById[food];
      assert.ok(evaluation,country+' '+food);
      const pass = getDrawCandidates(pool).some(row=>row.id===food);
      assert.equal(pass,allowed.includes(option),country+' '+food+' '+option);
      if (pass) {
        assert.ok(recipes.get(evaluation.recipe.id).countries.includes(country));
        assert.ok(evaluation.requirements.every(req=>req.reason.recipeId===evaluation.recipe.id));
        assert.equal(evaluation.venueSuitability,'UNKNOWN');
      }
    }
  }
});

test('allium seasoning holds a regional variant in exploration and a single verified alternative can qualify', () => {
  const seasoned = {...forms[0], id:'shallot-oil', parts:[{name:'shallot oil',type:'allium'}]};
  const selected = {...state,selectedOptions:['P008'],mode:'explore'};
  const db = fixture([seasoned]);
  const evaluation = evaluateFood(food,selected,db);
  assert.equal(evaluation.status,'unknown');
  assert.equal(evaluation.excludedFromExploration,true);
  assert.ok(evaluation.reasons.some(r=>r.type==='allium_variant' && r.evidenceUrls.includes(seasoned.url)));
  assert.equal(pickFood(getPool(db,selected)),null);
  assert.ok(!evaluateFood(food,{...selected,country:'ES'},db).reasons.some(r=>r.type==='allium_variant'));
  const egg = {...forms[0],id:'plain-egg',parts:[{name:'egg',type:'egg'}],hold:[]};
  const mixed = fixture([seasoned,egg]);
  assert.equal(evaluateFood(food,selected,mixed).recipe.id,egg.id);
  assert.equal(pickFood(getPool(mixed,{...selected,selectedOptions:['P008','E001']})),null);
});

test('meal rules require an explicit selection, survive reload, and intersect on the same recipe', () => {
  const options=read('catalog').options;
  const original={...forms[0],id:'plant',hold:[],parts:[{name:'rice',type:'plant'}]};
  const fish={...forms[0],id:'fish',hold:[],parts:[{name:'sardines',type:'fish'}]};
  const db=fixture([fish,original]);db.options=options;db.countries=[{code:'KR'}];
  for (const id of ['E006','E007','E008']) {
    const raw={...state,selectedOptions:[id]};
    for (const value of [undefined,'stale','E008']) {
      const st=sanitizeState({...raw,mealRules:{[id]:value}},db);
      assert.equal(evaluateFood(food,st,db).excludedFromExploration,true);
      assert.equal(pickFood(getPool(db,{...st,mode:'explore'})),null);
    }
    const chosen=sanitizeState({...raw,mealRules:{[id]:'E005'}},db);
    assert.equal(chosen.mealRules[id],'E005');
    assert.equal(evaluateFood(food,chosen,db).recipe.id,id==='E008'?'plant':'fish');
    assert.equal(evaluateFood(food,{...chosen,selectedOptions:[id,'E001']},db).recipe.id,'plant');
    assert.deepEqual(sanitizeState({...chosen,selectedOptions:[]},db).mealRules,{});
  }
  const egg={...forms[0],id:'egg',hold:[],parts:[{name:'egg',type:'egg'},{name:'potato',type:'plant'}],plantBase:'potato'};
  const selected={...state,selectedOptions:['E008'],mealRules:{E008:'E004'}};
  assert.equal(evaluateFood(food,selected,fixture([egg])).recipe.id,'egg');
  assert.throws(()=>fixture([{...egg,plantBase:'egg'}]));
});
test('a known animal ingredient excludes that recipe in explore mode until a qualifying alternative is documented', () => {
  const stock={...forms[0],id:'stock',hold:[],parts:[{name:'chicken stock',type:'poultry'}]};
  for(const id of ['E001','E002','E003','E004','E005']){
    const st={...state,selectedOptions:[id],mode:'explore'},db=fixture([stock]);
    assert.ok(evaluateFood(food,st,db).reasons.some(r=>r.type==='animal_ingredient_variant'));
    assert.equal(pickFood(getPool(db,st)),null);
  }
});
