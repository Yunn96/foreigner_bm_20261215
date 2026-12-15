/** Read-only current-app benchmark. Never selects a fresh sample or changes old audit. */
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const out=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(out,'../..'),old=path.resolve(out,'../음식 데이터 독립 표본 검수');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')), hash=b=>createHash('sha256').update(b).digest('hex');
const save=async(n,d)=>fs.writeFile(path.join(out,n),JSON.stringify(d,null,2)+'\n');
const sourceFiles=['src/catalog.js','src/engine.js','src/policy.js','src/corrections.js','src/app.js','public/data/catalog.json','public/data/meal-scope-country.json','public/data/dining-scope-census.json','public/data/dietary-corrections.json','public/data/ingredient-guards.json','src/ingredient-guards.js'];
const startHashes={};for(const rel of sourceFiles)startHashes[rel]=hash(await fs.readFile(path.join(root,'mvp/food-roulette',rel)));
const {applyMealScope,applyDiningScope}=await import(pathToFileURL(path.join(root,'mvp/food-roulette/src/catalog.js')));
const {applyDietaryCorrections}=await import(pathToFileURL(path.join(root,'mvp/food-roulette/src/corrections.js')));
const {DEFAULT_STATE,evaluateFood,getPool}=await import(pathToFileURL(path.join(root,'mvp/food-roulette/src/engine.js')));
const dataDir=path.join(root,'mvp/food-roulette/public/data');
let data=applyDietaryCorrections(applyDiningScope(applyMealScope(await read(path.join(dataDir,'catalog.json')),await read(path.join(dataDir,'meal-scope-country.json'))),await read(path.join(dataDir,'dining-scope-census.json'))),await read(path.join(dataDir,'dietary-corrections.json')));
const {applyIngredientGuards}=await import(pathToFileURL(path.join(root,'mvp/food-roulette/src/ingredient-guards.js')));
data=applyIngredientGuards(data,await read(path.join(dataDir,'ingredient-guards.json')));
const poolCache = new Map();
function cachedPool(data, state) {
 const key = JSON.stringify(state);
 if (!poolCache.has(key)) poolCache.set(key, getPool(data, state));
 return poolCache.get(key);
}
const opts=['E001','E002','E003','E004','E005','P001','P002','P003','P008'];
const manifest=await read(path.join(old,'sample_manifest.json')),adjudication=await read(path.join(old,'adjudication.json'));
const byFood=new Map(data.foods.map(f=>[f.id,f]));
const compact=e=>({status:e.status,discoverable:e.discoverable,excludedFromExploration:e.excludedFromExploration,explorationEligible:e.discoverable&&e.status!=='fail'&&!e.excludedFromExploration,strictEligible:e.discoverable&&!['fail','unknown'].includes(e.status)&&!e.excludedFromExploration,reasons:e.reasons.map(r=>({type:r.type,ingredientIds:r.ingredientIds,profileId:r.profileId,evidenceUrls:r.evidenceUrls}))});
const sample=manifest.sample.map(row=>{
 const food=byFood.get(row.foodId),optionOutputs={},poolResults={};
 for(const option of opts){optionOutputs[option]=compact(evaluateFood(food,{...DEFAULT_STATE,selectedOptions:[option]},data));poolResults[option]={};
 for(const mode of ['strict','explore'])for(const foodScope of ['all','everyday']){const pool=cachedPool(data,{...DEFAULT_STATE,country:row.country,selectedOptions:[option],mode,foodScope});poolResults[option][`${mode}_${foodScope}`]={inAll:pool.all.some(f=>f.id===food.id),visible:pool.visible.some(f=>f.id===food.id),excluded:pool.excluded.some(f=>f.id===food.id),unknown:pool.unknown.some(f=>f.id===food.id)};}}
 return {...row,food,optionOutputs,poolResults};
});
const sampleByCase=new Map(sample.map(r=>[r.caseId,r]));
const regressions=adjudication.confirmedDefectPairs.map(p=>{
 const r=sampleByCase.get(p.caseId),food=r.food,countries=food.availableCountries||food.countries,poolChecks=[];
 for(const country of countries)for(const mode of ['strict','explore'])for(const foodScope of ['all','everyday'])for(const selectedOptions of [[p.optionId],[p.optionId,...opts.filter(o=>o!==p.optionId)]]){
 const pool=cachedPool(data,{...DEFAULT_STATE,country,mode,foodScope,selectedOptions});const inAll=pool.all.some(f=>f.id===food.id),visible=pool.visible.some(f=>f.id===food.id),excluded=pool.excluded.some(f=>f.id===food.id);poolChecks.push({country,mode,foodScope,selectedOptions,inAll,visible,excluded,pass:!visible&&(!inAll||excluded)});
 }
 const actual=r.optionOutputs[p.optionId];return {...p,foodId:r.foodId,nameEn:food.nameEn,status:actual.status,allExploreVisible:r.poolResults[p.optionId].explore_all.visible,everydayExploreVisible:r.poolResults[p.optionId].explore_everyday.visible,poolChecks,pass:actual.status==='fail'&&poolChecks.every(c=>c.pass)};
});
const controls=[['BTI080','P001','Chicken OR pork does not entail pork individually'],['BTI097','P002','Chicken OR beef OR shrimp does not entail beef individually'],['BTI097','P003','Chicken OR beef OR shrimp does not entail seafood individually']].map(([caseId,optionId,basis])=>{const r=sampleByCase.get(caseId),actual=r.optionOutputs[optionId];return {caseId,foodId:r.foodId,optionId,basis,actualStatus:actual.status,pass:actual.status!=='fail',unknownDoesNotMeanAbsent:true};});
const sourceHashes={};for(const rel of sourceFiles){const digest=hash(await fs.readFile(path.join(root,'mvp/food-roulette',rel)));if(digest!==startHashes[rel])throw Error('App changed while measuring; rerun after edits finish: '+rel);sourceHashes['mvp/food-roulette/'+rel]=digest;}
const snapshot=await read(path.join(old,'snapshot_hashes.json'));const oldChecks=[];
for(const [name,s] of Object.entries(snapshot.artifacts))oldChecks.push({file:name,pass:hash(await fs.readFile(path.join(old,name)))===s.sha256});
for(const [name,s] of Object.entries(snapshot.sourceInputs))oldChecks.push({file:s.snapshot,pass:hash(await fs.readFile(path.join(old,s.snapshot)))===s.sha256});
const registry=await read(path.join(old,'reference_freezes.json'));for(const r of Object.values(registry))oldChecks.push({file:r.filename,pass:hash(await fs.readFile(path.join(old,r.filename)))===r.sha256});
const scopeProposal=await read(path.join(out,'../음식 판정 교정과 재검증/scope_patches.json'));
const scopeChecks=scopeProposal.caseMatrix.map(row=>{const base=sampleByCase.get(row.caseId),actual=base.optionOutputs[row.optionId],pools=base.poolResults[row.optionId];return {...row,actualStatus:actual.status,actualExplorationEligible:actual.explorationEligible,allExploreVisible:pools.explore_all.visible,everydayExploreVisible:pools.explore_everyday.visible,pass:actual.status===row.proposedAppStatus&&actual.explorationEligible===row.proposedExplorationEligible,historicalMetricsChanged:false};});
const measuredAt=new Date().toISOString();
await save('prospective_scope_regression.json',{measuredAt,scope:'33 prior held pairs tested against newly declared prospective compositions; old audit stays held',expectedPairs:33,actualPairs:scopeChecks.length,passed:scopeChecks.filter(r=>r.pass).length,sourceProposalSha256:hash(await fs.readFile(path.join(out,'../음식 판정 교정과 재검증/scope_patches.json'))),checks:scopeChecks});
if(scopeChecks.length!==33||scopeChecks.some(r=>!r.pass))process.exitCode=2;
await save('paired_current_private.json',{measuredAt,sourceHashes,scope:'Same old120 post-repair observations; tuned benchmark, not independent accuracy',sample});
await save('repair_regression.json',{measuredAt,sourceHashes,confirmedPairs:regressions.length,confirmedFoods:new Set(regressions.map(r=>r.foodId)).size,confirmedPassed:regressions.filter(r=>r.pass).length,actualPoolChecks:regressions.reduce((n,r)=>n+r.poolChecks.length,0),negativeControls:controls,oldAuditHashChecks:oldChecks,allPassed:regressions.every(r=>r.pass)&&controls.every(r=>r.pass)&&oldChecks.every(r=>r.pass),regressions});
console.log(JSON.stringify({confirmedPairs:regressions.length,passed:regressions.filter(r=>r.pass).length,negativeControlPass:controls.every(r=>r.pass),oldHashesUnchanged:oldChecks.every(r=>r.pass)},null,2));
if(!regressions.every(r=>r.pass)||!controls.every(r=>r.pass)||!oldChecks.every(r=>r.pass))process.exitCode=2;
