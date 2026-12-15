import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { applyIngredientDetails, ingredientDetailTermIds, ingredientSourceItems, INGREDIENT_DETAIL_POLICY, INGREDIENT_DETAIL_DIETARY_EFFECT } from '../src/ingredient-details.js';
import { ingredientDetailMarkup } from '../src/ingredient-detail-view.js';
import { evaluateFood, getPool, DEFAULT_STATE, sanitizeState } from '../src/engine.js';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
const url = 'https://en.wikipedia.org/wiki/Fixture';
const source = { id:'s1', url, reviewReceipts:[{id:'r1',url,status:'read',readDate:'2026-11-04',section:'Lead',provenance:'new_component_review'}] };
const original = { id:'old',termId:'sauce',raw:'sauce',language:'en',nameEn:'Sauce',nameKo:'소스',presence:'optional',status:'supported',sourceUrls:[url] };
const fixture = () => ({countries:[{code:'KR'}],options:[{id:'E001'},{id:'P001'}],terms:[{id:'sauce',raw:'sauce',language:'en',nameEn:'Sauce'},{id:'milk',raw:'milk',language:'en',nameEn:'Milk'}],profiles:[],
 foods:[{id:'food',compositionId:'composition',scope:'Fixture composition',identityStatus:'supported',nameEn:'Fixture',countries:['KR'],availableCountries:['KR'],everydayCountries:['KR'],categories:['meal'],ingredients:[structuredClone(original)],evaluations:{}}]});
const fresh = patch => ({id:'R41_i1',assertionId:'R41_i1',termId:'R41_TERM_leek',nameKo:'리크',nameEn:'leek',raw:'leek',language:'en',foodId:'food',compositionId:'composition',presence:'optional',role:'component',status:'source_reviewed',provenance:'new_source_reviewed_assertion',semanticReviewStatus:'new_specific_composition_reviewed',exactExclusionEligible:true,displayActive:true,evidenceKo:'원문에서 선택 재료로 기록했다.',sourceIds:['s1'],sourceUrls:[url],reviewReceiptIds:['r1'],definitionIds:[],...patch});
const overlay = (row=fresh({})) => ({schemaVersion:1,policyVersion:INGREDIENT_DETAIL_POLICY,meta:{automaticDietaryOptionEffect:INGREDIENT_DETAIL_DIETARY_EFFECT,exactIngredientEffect:'source_reviewed_direct_holds_only'},sources:[structuredClone(source)],terms:[{id:'R41_TERM_leek',raw:'leek',language:'en',nameEn:'leek',nameKo:'리크',provenance:'new_source_reviewed_scoped_term'}],compoundDefinitions:[],foods:[{foodId:'food',compositionId:'composition',scope:'Fixture composition',automaticDietaryOptionEffect:INGREDIENT_DETAIL_DIETARY_EFFECT,assertions:[{...structuredClone(original),provenance:'existing_catalog_assertion',originalAssertion:structuredClone(original),displayActive:true,definitionIds:[]},row]}]});
const selected = termId => ({...DEFAULT_STATE,excludedTerms:[termId],mode:'explore',foodScope:'all'});

test('new direct exact-term statements are conservative holds for core, optional and OR variants', () => {
 for (const patch of [{presence:'core'},{presence:'typical'},{presence:'optional'},{presence:'variant_only'},{presence:'core',choiceGroupId:'g',choiceOperator:'OR'}]) {
  const before=fixture(),data=applyIngredientDetails(before,overlay(fresh(patch)));
  const result=evaluateFood(data.foods[0],selected('R41_TERM_leek'),data);
  assert.equal(result.status,'unknown');assert.equal(result.requirements[0].result,'UNKNOWN');assert.equal(result.excludedFromExploration,true);
  assert.equal(getPool(data,selected('R41_TERM_leek')).visible.length,0);
  assert.equal(getPool(data,{...DEFAULT_STATE,foodScope:'all'}).visible.length,1);
  assert.deepEqual(data.foods[0].ingredients,before.foods[0].ingredients);
  assert.ok(ingredientDetailTermIds(data.foods[0]).includes('R41_TERM_leek'));
 }
});

test('compound definition children remain separate from dish components and exact exclusions', () => {
 const patch=overlay();patch.foods[0].assertions=patch.foods[0].assertions.slice(0,1);
 patch.foods[0].assertions[0].definitionIds=['sauce-definition'];
 patch.compoundDefinitions=[{id:'sauce-definition',nameKo:'소스',nameEn:'Sauce',status:'source_reviewed',language:'en',exactRawNames:['sauce'],sourceUrls:[url],inheritToDietaryEngine:false,components:[{id:'child',nameEn:'milk',nameKo:'우유',raw:'milk',presence:'typical'}]}];
 const data=applyIngredientDetails(fixture(),patch);
 assert.equal(getPool(data,selected('milk')).visible.length,1);
 assert.ok(!ingredientDetailTermIds(data.foods[0]).includes('milk'));
 const markup=ingredientDetailMarkup(data.foods[0],data,'en');
 assert.match(markup,/General composition/);assert.match(markup,/product or recipe used in this dish may differ/);
 assert.match(markup,/milk/);
});

test('missing proof, stale composition, imprecise names, unread receipts and forged URLs reject new assertions', () => {
 const mutations=[
  x=>x.foods[0].compositionId='old-composition',x=>x.foods[0].scope='changed',
  x=>x.foods[0].assertions[1].sourceIds=[],x=>x.foods[0].assertions[1].reviewReceiptIds=[],
  x=>x.sources[0].reviewReceipts[0].status='not_read',x=>x.sources[0].reviewReceipts[0].section='',
  x=>x.foods[0].assertions[1].raw='Leek',x=>x.foods[0].assertions[1].language='fr',
  x=>x.foods[0].assertions[1].sourceUrls=['javascript:alert(1)'],
  x=>x.foods[0].assertions[1].compositionId='wrong',x=>x.foods[0].assertions.push({...x.foods[0].assertions[1]}),
 ];
 for (const mutate of mutations) {
  const patch=overlay();mutate(patch);const data=applyIngredientDetails(fixture(),patch);
  assert.ok(!data.terms.some(term=>term.id==='R41_TERM_leek'));
  assert.deepEqual(data.foods[0].ingredients,[original]);
  assert.ok(!ingredientDetailTermIds(data.foods[0]).includes('R41_TERM_leek'));
 }
});

test('runtime proof changes stay held and superseded rows only hide with validated replacements', () => {
 const data=applyIngredientDetails(fixture(),overlay());
 data.foods[0].ingredientDetails.assertions[1].raw='other';
 assert.equal(evaluateFood(data.foods[0],selected('R41_TERM_leek'),data).reasons[0].type,'invalid_ingredient_detail_evidence');
 assert.equal(getPool(data,selected('R41_TERM_leek')).visible.length,0);
 const patch=overlay();patch.foods[0].assertions[0].displayActive=false;
 assert.equal(applyIngredientDetails(fixture(),patch).foods[0].ingredientDetails.assertions[0].displayActive,true);
 patch.foods[0].assertions[1].replacesAssertionIds=['old'];
 const replaced=applyIngredientDetails(fixture(),patch);
 assert.equal(replaced.foods[0].ingredientDetails.assertions[0].displayActive,false);
 assert.equal(getPool(replaced,selected('sauce')).visible.length,0);
});

test('invalid optional layer degrades to original catalog and stale saved new terms remain blocking', () => {
 for (const value of [null,{}, {schemaVersion:7},'bad']) {
  const data=applyIngredientDetails(fixture(),value);
  assert.equal(data.ingredientDetailsStatus,'unavailable');
  assert.equal(getPool(data,{...DEFAULT_STATE,foodScope:'all'}).visible.length,1);
  assert.match(ingredientDetailMarkup(data.foods[0],data,'en'),/could not be loaded/);
  assert.equal(sanitizeState(selected('R41_TERM_missing'),data).invalidSelectionCount,1);
 }
});

test('institutional source links and holds require exact approved URL, source purpose and recipe scope', () => {
 const external='https://culinary.example.edu/recipes/one';
 const make=()=>{
  const patch=overlay();patch.meta.approvedIngredientSourceUrls=[external];
  Object.assign(patch.sources[0],{url:external,sourceRole:'food_ingredient_recipe',publisher:'Culinary fixture',institutionType:'professional_culinary_institution',recipeScope:'Specific published recipe',authorityVerified:true});
  patch.sources[0].reviewReceipts[0].url=external;patch.foods[0].assertions[1].sourceUrls=[external];return patch;
 };
 const good=applyIngredientDetails(fixture(),make());
 assert.equal(getPool(good,selected('R41_TERM_leek')).visible.length,0);
 assert.equal(ingredientSourceItems([external],good).length,1);
 assert.equal(ingredientSourceItems(['https://culinary.example.edu/recipes/unapproved'],good).length,0);
 for (const mutate of [x=>x.meta.approvedIngredientSourceUrls=[],x=>x.sources[0].authorityVerified=false,x=>x.sources[0].recipeScope='',x=>x.sources[0].sourceRole='meal_usage_only',x=>x.sources[0].institutionType='advertiser']) {
  const patch=make();mutate(patch);const data=applyIngredientDetails(fixture(),patch);
  assert.ok(!data.terms.some(term=>term.id==='R41_TERM_leek'));
  assert.equal(ingredientSourceItems([external],data).length,0);
 }
});

test('rendering escapes ingredient text, preserves alternatives and uses only safe source links', () => {
 const patch=overlay(fresh({nameKo:'<script>alert(1)</script>',choiceGroupId:'g',choiceOperator:'OR'}));
 const data=applyIngredientDetails(fixture(),patch),html=ingredientDetailMarkup(data.foods[0],data,'ko');
 assert.ok(!html.includes('<script>'));assert.match(html,/&lt;script&gt;/);assert.match(html,/대안·조합/);
 assert.equal(ingredientSourceItems(['https://user:pass@en.wikipedia.org/wiki/X','javascript:alert(1)','https://wikipedia.org.attacker.example/wiki/X'],data).length,0);
});

test('food details keep useful recipe questions without exposing research workflow or illustration instructions', () => {
 const patch=overlay();
 patch.foods[0].scopeNoteKo='기존 기록을 보존하고 구조화함';
 patch.foods[0].uncertainties=['국물 양념', '닭/메추라기 선택', '실제 대표 일러스트는 닭 조리형을 별도 선택해야 한다.', '감사에서 보류된 재료는 필터에 적용하지 않았습니다.', '하르초와 유사하다는 말로 소고기·호두를 전용할 수 없다. 조지아어 별도 문서는 열지 못함.', '읽지 못한 출처와 다른 음식의 성분으로 빈칸을 채우지 않음.'];
 patch.foods[0].assertions[1].evidenceKo='기존 마늘 기록을 보존하고 빠졌던 가금류 대안을 새로 분리한다.';
 const data=applyIngredientDetails(fixture(),patch),html=ingredientDetailMarkup(data.foods[0],data,'ko');
 assert.match(html,/국물 양념/);assert.match(html,/닭\/메추라기 선택/);assert.match(html,/레시피/);
 assert.doesNotMatch(html,/일러스트|구조화함|필터에 적용|기존 마늘|열지 못함|빈칸|전용할/);
 assert.equal(data.foods[0].ingredientDetails.assertions[1].evidenceKo,patch.foods[0].assertions[1].evidenceKo);
});

test('compound OR branches display the ingredients that belong together instead of making each an alternative', () => {
 const patch=overlay();patch.terms.push({id:'R41_TERM_water',raw:'water',language:'en',nameEn:'water',provenance:'new_source_reviewed_scoped_term'});
 patch.foods[0].assertions.push(fresh({id:'R41_i2',assertionId:'R41_i2',raw:'water',termId:'R41_TERM_water',nameEn:'water',nameKo:'물'}));
 patch.foods[0].alternativeGroups=[{id:'g',operator:'OR',assertionIds:['old','R41_i1','R41_i2'],branches:[{ingredientIds:['old']},{ingredientIds:['R41_i1','R41_i2']}]}];
 const data=applyIngredientDetails(fixture(),patch),html=ingredientDetailMarkup(data.foods[0],data,'en');
 assert.match(html,/\(Sauce\) \/ \(leek \+ water\)/);
 patch.foods[0].alternativeGroups[0].branches[1].ingredientIds.push('not-a-valid-row');
 assert.equal(applyIngredientDetails(fixture(),patch).foods[0].ingredientDetails.alternativeGroups.length,0);
});

const read=name=>JSON.parse(fs.readFileSync(new URL(`../public/data/${name}.json`,import.meta.url),'utf8'));
const baseline=applyIngredientGuards(applyDietaryCorrections(applyDiningScope(applyMealScope(read('catalog'),read('meal-scope-country')),read('dining-scope-census')),read('dietary-corrections')),read('ingredient-guards'));
const reviewed=applyIngredientDetails(baseline,read('ingredient-details'));
const withPriorRules = () => ({ ...fixture(), options:[...fixture().options,{id:'P008'}],
 ingredientGuardMeta: structuredClone(baseline.ingredientGuardMeta),
 ingredientGuardRules: structuredClone(baseline.ingredientGuardRules), ingredientGuardSources: structuredClone(baseline.ingredientGuardSources) });

test('new direct optional or alternative ingredient + existing exact identity only adds an option hold', () => {
 for(const presence of ['core','typical','optional','variant_only','unknown']) {
  const data=applyIngredientDetails(withPriorRules(),overlay(fresh({presence,choiceGroupId:'alternative',choiceOperator:'OR'})));
  const result=evaluateFood(data.foods[0],{...DEFAULT_STATE,selectedOptions:['P008'],mode:'explore'},data);
  assert.equal(result.status,'unknown');assert.equal(result.excludedFromExploration,true);
  assert.equal(result.reasons[0].type,'new_direct_ingredient_option_avoided');
  assert.ok(result.reasons[0].evidenceUrls.some(url=>url.includes('/Leek')));
 }
 // A definition's child, case-folded spelling and a different language are not direct exact matches.
 for (const change of [{raw:'Leek'},{language:'fr'}]) {
  const patch=overlay(fresh(change));Object.assign(patch.terms[0],change);
  const data=applyIngredientDetails(withPriorRules(),patch);
  assert.equal(evaluateFood(data.foods[0],{...DEFAULT_STATE,selectedOptions:['P008'],mode:'explore'},data).excludedFromExploration,false);
 }
 const patch=overlay();patch.foods[0].assertions=patch.foods[0].assertions.slice(0,1);
 patch.foods[0].assertions[0].definitionIds=['sauce-definition'];
 patch.compoundDefinitions=[{id:'sauce-definition',nameEn:'Sauce',status:'source_reviewed',language:'en',exactRawNames:['sauce'],sourceUrls:[url],inheritToDietaryEngine:false,components:[{id:'child',raw:'leek',language:'en',presence:'core'}]}];
 const data=applyIngredientDetails(withPriorRules(),patch);
 assert.equal(evaluateFood(data.foods[0],{...DEFAULT_STATE,selectedOptions:['P008'],mode:'explore'},data).excludedFromExploration,false);
});

test('changed direct option proof, prior identity rule or rule source retains a hold without claiming incompatibility', () => {
 for(const mutate of [data=>data.foods[0].ingredientDetails.assertions[1].raw='changed',data=>data.ingredientGuardRules.find(rule=>rule.rawNames.includes('leek')).rawNames=[],data=>data.ingredientGuardSources.find(source=>source.id==='LEEK').status='not_read']) {
  const data=applyIngredientDetails(withPriorRules(),overlay());mutate(data);
  const result=evaluateFood(data.foods[0],{...DEFAULT_STATE,selectedOptions:['P008'],mode:'explore'},data);
  assert.equal(result.status,'unknown');assert.equal(result.excludedFromExploration,true);
  assert.equal(result.reasons[0].type,'invalid_ingredient_detail_option_evidence');
 }
 const invalidBase=withPriorRules();invalidBase.ingredientGuardSources.find(source=>source.id==='LEEK').status='not_read';
 const data=applyIngredientDetails(invalidBase,overlay());
 assert.equal(evaluateFood(data.foods[0],{...DEFAULT_STATE,selectedOptions:['P008'],mode:'explore'},data).excludedFromExploration,false);
 assert.equal(evaluateFood(data.foods[0],selected('R41_TERM_leek'),data).excludedFromExploration,true);
});

test('all 20,196 food × option assessments preserve prior fails/holds and only add UNKNOWN holds; unfiltered pools stay identical', () => {
 const options=['E001','E002','E003','E004','E005','P001','P002','P003','P008'];
 assert.equal(baseline.foods.length,2244);
 let newHolds=0;
 for (let index=0;index<baseline.foods.length;index++) {
  const before=baseline.foods[index],after=reviewed.foods[index];
  assert.deepEqual(after.ingredients,before.ingredients,before.id);
  for (const option of options) {
   const state={...DEFAULT_STATE,selectedOptions:[option],mode:'explore',foodScope:'all'};
   const previous=evaluateFood(before,state,baseline),current=evaluateFood(after,state,reviewed);
   if(previous.status==='fail'||previous.excludedFromExploration) assert.deepEqual(current,previous,`${before.id}/${option}`);
   else if(current.excludedFromExploration) {
    assert.equal(previous.status,'unknown');assert.equal(current.status,'unknown');
    assert.equal(current.requirements[0].result,'UNKNOWN');
    assert.equal(current.requirements[0].reason.type,'new_direct_ingredient_option_avoided');newHolds++;
   } else assert.deepEqual(current,previous,`${before.id}/${option}`);
  }
 }
 assert.ok(newHolds>0);
 for (const country of baseline.countries) for (const foodScope of ['all','everyday']) {
  const state={...DEFAULT_STATE,country:country.code,foodScope};
  assert.deepEqual(getPool(reviewed,state).visible.map(f=>f.id),getPool(baseline,state).visible.map(f=>f.id));
 }
});

test('all accepted real newly read direct rows are withheld by exact term with no automatic FALSE', () => {
 assert.equal(reviewed.ingredientDetailsMeta.rejectedFoods,0);
 assert.equal(reviewed.ingredientDetailsMeta.rejectedAssertions,0);
 let count=0;
 for (const food of reviewed.foods) for (const row of food.ingredientDetails.assertions.filter(a=>a.provenance==='new_source_reviewed_assertion')) {
  const result=evaluateFood(food,selected(row.termId),reviewed);
  assert.ok(result.excludedFromExploration || result.status==='fail',`${food.id}/${row.id}`);
  const added=result.reasons.find(reason=>reason.type==='new_direct_ingredient_avoided');
  if(added) assert.equal(result.requirements[0].result,'UNKNOWN');
  count++;
 }
 assert.equal(count,reviewed.ingredientDetailsMeta.newReviewedAssertionCount);
 assert.ok(count>=595);
});

test('actual institutional direct facts render approved links and retain those sources in exact-term and option holds', () => {
 let rows=0, optionHolds=0;
 for(const food of reviewed.foods) for(const row of food.ingredientDetails.assertions.filter(row=>row.provenance==='new_source_reviewed_assertion')) {
  const external=row.sourceUrls.filter(url=>!url.includes('wikipedia.org/'));
  if(!external.length) continue;
  const html=ingredientDetailMarkup(food,reviewed,'en');
  const termResult=evaluateFood(food,selected(row.termId),reviewed);
  for(const url of external) {
   assert.equal(ingredientSourceItems([url],reviewed).length,1);
   assert.ok(html.includes(`href="${url.replaceAll('&','&amp;')}"`));
   assert.ok(termResult.reasons.some(reason=>reason.evidenceUrls?.includes(url)));
  }
  for(const optionId of ['E001','E002','E003','E004','E005','P001','P002','P003','P008']) {
   const result=evaluateFood(food,{...DEFAULT_STATE,selectedOptions:[optionId],mode:'explore'},reviewed);
   if(result.reasons.some(reason=>reason.type==='new_direct_ingredient_option_avoided'&&external.some(url=>reason.evidenceUrls.includes(url)))) optionHolds++;
  }
  rows++;
 }
 assert.ok(rows>=4);assert.ok(optionHolds>0);
});
