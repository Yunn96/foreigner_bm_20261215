import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { applyIngredientDetails, ingredientSourceItems } from '../../mvp/food-roulette/src/ingredient-details.js';
import { ingredientDetailMarkup } from '../../mvp/food-roulette/src/ingredient-detail-view.js';
import { applyMealScope, applyDiningScope } from '../../mvp/food-roulette/src/catalog.js';
import { applyDietaryCorrections } from '../../mvp/food-roulette/src/corrections.js';
import { applyIngredientGuards } from '../../mvp/food-roulette/src/ingredient-guards.js';
import { evaluateFood, getPool, DEFAULT_STATE } from '../../mvp/food-roulette/src/engine.js';
const dir=new URL('./',import.meta.url),root=new URL('../../',dir);
const read=name=>JSON.parse(fs.readFileSync(new URL(`mvp/food-roulette/public/data/${name}.json`,root),'utf8'));
const digest=path=>crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const originalHashes=JSON.parse(fs.readFileSync(new URL('input-hashes.json',dir),'utf8'));
const hashChecks=Object.entries(originalHashes).map(([path,expected])=>({path,expected,actual:digest(new URL(path,root))}));
for(const item of hashChecks) assert.equal(item.actual,item.expected,item.path);
const base=applyIngredientGuards(applyDietaryCorrections(applyDiningScope(applyMealScope(read('catalog'),read('meal-scope-country')),read('dining-scope-census')),read('dietary-corrections')),read('ingredient-guards'));
const overlay=read('ingredient-details'),data=applyIngredientDetails(base,overlay);
assert.equal(data.ingredientDetailsStatus,'available');assert.equal(data.ingredientDetailsMeta.rejectedFoods,0);assert.equal(data.ingredientDetailsMeta.rejectedAssertions,0);
const options=['E001','E002','E003','E004','E005','P001','P002','P003','P008'];
const changed=[],beforeCounts={false:0,heldUnknown:0,exposedUnknown:0},afterCounts={false:0,heldUnknown:0,exposedUnknown:0};
let assessments=0,priorPreserved=0,unfilteredPools=0,exactHolds=0;
for(let i=0;i<base.foods.length;i++) {
 const old=base.foods[i],food=data.foods[i];assert.deepEqual(food.ingredients,old.ingredients);
 for(const optionId of options){
  const state={...DEFAULT_STATE,selectedOptions:[optionId],mode:'explore',foodScope:'all'};
  const before=evaluateFood(old,state,base),after=evaluateFood(food,state,data);assessments++;
  const key=r=>r.status==='fail'?'false':r.excludedFromExploration?'heldUnknown':'exposedUnknown';
  beforeCounts[key(before)]++;afterCounts[key(after)]++;
  assert.equal(after.requirements[0].result,before.requirements[0].result);
  if(before.status==='fail'||before.excludedFromExploration){assert.deepEqual(after,before);priorPreserved++;}
  else if(after.excludedFromExploration){
   assert.equal(after.status,'unknown');assert.equal(after.requirements[0].reason.type,'new_direct_ingredient_option_avoided');
   changed.push({foodId:food.id,nameEn:food.nameEn,optionId,discoverable:after.discoverable,ingredientIds:after.requirements[0].reason.ingredientIds,evidenceUrls:after.requirements[0].reason.evidenceUrls});
  } else assert.deepEqual(after,before);
 }
 for(const row of food.ingredientDetails.assertions.filter(row=>row.provenance==='new_source_reviewed_assertion')){
  const r=evaluateFood(food,{...DEFAULT_STATE,excludedTerms:[row.termId],mode:'explore',foodScope:'all'},data);
  assert.ok(r.status==='fail'||r.excludedFromExploration);exactHolds++;
 }
}
for(const country of base.countries)for(const foodScope of ['all','everyday']){
 const state={...DEFAULT_STATE,country:country.code,foodScope};
 assert.deepEqual(getPool(data,state).visible.map(f=>f.id),getPool(base,state).visible.map(f=>f.id));unfilteredPools++;
}
const assertions=data.foods.flatMap(f=>f.ingredientDetails.assertions),active=assertions.filter(a=>a.displayActive!==false);
const original=assertions.filter(a=>a.provenance==='existing_catalog_assertion'),fresh=assertions.filter(a=>a.provenance==='new_source_reviewed_assertion');
assert.equal(original.length,9770);assert.equal(fresh.length,overlay.meta.newReviewedAssertionCount);assert.equal(fresh.length,exactHolds);
let externalRows=0,externalLinks=0,externalOptionHolds=0;const externalFoods=[];
for(const food of data.foods){
 const rows=food.ingredientDetails.assertions.filter(row=>row.provenance==='new_source_reviewed_assertion'&&row.sourceUrls.some(url=>!url.includes('wikipedia.org/')));
 if(!rows.length)continue;
 externalFoods.push({foodId:food.id,nameEn:food.nameEn,assertionCount:rows.length});
 for(const row of rows){
  const markup=ingredientDetailMarkup(food,data,'en');
  for(const url of row.sourceUrls.filter(url=>!url.includes('wikipedia.org/'))){
   assert.equal(ingredientSourceItems([url],data).length,1);assert.ok(markup.includes(`href="${url.replaceAll('&','&amp;')}"`));externalLinks++;
   const result=evaluateFood(food,{...DEFAULT_STATE,excludedTerms:[row.termId],mode:'explore',foodScope:'all'},data);
   assert.ok(result.reasons.some(reason=>reason.evidenceUrls?.includes(url)));
  }
  externalRows++;
 }
 for(const optionId of options){const r=evaluateFood(food,{...DEFAULT_STATE,selectedOptions:[optionId],mode:'explore'},data);if(r.reasons.some(reason=>reason.type==='new_direct_ingredient_option_avoided'&&reason.evidenceUrls.some(url=>!url.includes('wikipedia.org/'))))externalOptionHolds++;}
}
const results={schemaVersion:1,completedAt:new Date().toISOString(),detailSHA256:digest(new URL('mvp/food-roulette/public/data/ingredient-details.json',root)),historicalInputHashChecks:hashChecks,
 runtimeStatus:data.ingredientDetailsStatus,rejectedFoods:0,rejectedAssertions:0,foods:data.foods.length,countries:data.countries.length,
 historicalAssertions:original.length,historicalDisplayActive:original.filter(a=>a.displayActive!==false).length,historicalSuperseded:original.filter(a=>a.displayActive===false).length,
 newDirectAssertions:fresh.length,newDirectInactive:fresh.filter(a=>a.displayActive===false).length,allActiveAssertions:active.length,allStoredAssertions:assertions.length,
 newTerms:data.terms.length-base.terms.length,foodsWithNoActiveIngredients:data.foods.filter(f=>!f.ingredientDetails.assertions.some(a=>a.displayActive!==false)).map(f=>f.id),
 compoundDefinitions:data.ingredientCompoundDefinitions.length,compoundLinkedAssertions:assertions.filter(a=>a.definitionIds?.length).length,compoundLinkedActiveAssertions:active.filter(a=>a.definitionIds?.length).length,
 optionAssessmentCount:assessments,priorFailOrHoldAssessmentsPreserved:priorPreserved,beforeCounts,afterCounts,newUnknownHolds:changed.length,newUnknownHoldFoods:new Set(changed.map(x=>x.foodId)).size,
 newlyWithheldDiscoverablePairs:changed.filter(x=>x.discoverable).length,alreadyUndiscoverableChangedPairs:changed.filter(x=>!x.discoverable).length,
 noNewFalseOrTrue:true,originalIngredientArraysUnchanged:true,unfilteredCountryPoolsUnchanged:unfilteredPools,exactDirectRowChecks:exactHolds,
 institutionalDirectRows:externalRows,institutionalDirectLinksChecked:externalLinks,institutionalOptionHoldPairs:externalOptionHolds,institutionalFoods:externalFoods,
 nestedOrGroups:data.foods.flatMap(f=>f.ingredientDetails.alternativeGroups).filter(g=>g.branches?.length).length,
 compoundDefinitionPropagation:'none',newUnknownHoldDetails:changed,
 limitations:['Counts describe policy and source-link behavior, not dietary accuracy or complete recipes.','Exact prior ingredient rules do not cover every language or newly documented raw term. Unmatched items remain UNKNOWN.','General compound definitions never become confirmed dish ingredients.','The browser interaction QA was performed by the parent agent separately.']};
fs.writeFileSync(new URL('component_app_validation.json',dir),JSON.stringify(results,null,2)+'\n');
console.log(JSON.stringify({...results,historicalInputHashChecks:results.historicalInputHashChecks.length,newUnknownHoldDetails:undefined},null,2));
