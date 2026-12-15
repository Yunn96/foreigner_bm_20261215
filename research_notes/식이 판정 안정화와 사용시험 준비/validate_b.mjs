import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyDietaryCorrections, validCorrection } from '../../mvp/food-roulette/src/corrections.js';
import { evaluateFood, getPool, sanitizeState } from '../../mvp/food-roulette/src/engine.js';
const here=new URL('./',import.meta.url),read=async path=>JSON.parse(await readFile(new URL(path,here),'utf8'));
const packet=await read('review_b_packet.json'),p=await read('proposals_b.json'),a=await read('adjudication_b.json'),original=await read('../남은 식이 판정 후속 검수/runtime_after.json');
const incoming=new Set(p.foods.map(f=>f.foodId)),base={...original, foods:original.foods.filter(f=>incoming.has(f.id))};
const overlay={...p,foods:p.foods};
const runtime=applyDietaryCorrections(base,overlay);
const errors=[],results=[];let proofs=0,pairs=0,pools=0,multi=0;
function assert(ok,msg){if(!ok)errors.push(msg)}
assert(p.foods.length===23,'23 patches');assert(a.cases.length===23,'23 adjudications');
for (const food of runtime.foods) {
 const pa=p.foods.find(x=>x.foodId===food.id),ca=a.cases.find(x=>x.foodId===food.id);
 assert(Object.keys(ca.options).length===9,`${food.id} nine dispositions`);
 assert(JSON.stringify(pa.expectedIngredients)===JSON.stringify(packet.cases.find(x=>x.baseline.food.id===food.id).baseline.food.ingredients),`${food.id} baseline snapshot`);
 for(const dec of Object.values(food.reviewedExclusions)){
  assert(validCorrection(food,dec),`${food.id}/${dec.optionId} proof`);proofs++;
  assert(dec.status==='source_reviewed',`${food.id}/${dec.optionId} reviewed`);
  assert(dec.evidenceUrls.every(url=>pa.sourceReads.some(s=>s.url===url&&s.status==='read')),`${food.id}/${dec.optionId} read evidence`);
  for(const country of food.availableCountries||food.countries) for (const candidateMode of ['all','everyday']) for(const mode of ['explore','strict']){
   const state=sanitizeState({country,selectedOptions:[dec.optionId],mode,foodScope:candidateMode,mealScopeVersion:1},runtime);
   const expected=['core','required_any_of'].includes(dec.kind)?'fail':'unknown';
   const e=evaluateFood(food,state,runtime);const pool=getPool(runtime,state);
   assert(e.status===expected,`${food.id}/${dec.optionId} expected ${expected} got ${e.status}`);
   assert(!pool.visible.some(f=>f.id===food.id),`${food.id}/${dec.optionId} visible`);
   if(expected==='unknown')assert(e.excludedFromExploration,`${food.id}/${dec.optionId} unknown must be held`);
   results.push({foodId:food.id,optionId:dec.optionId,country,candidateMode,mode,status:e.status,poolKeys:Object.keys(pool)});pools++;
  }
  const other=dec.optionId==='P008'?'E001':'P008';
  const multiState=sanitizeState({country:food.countries[0],selectedOptions:[dec.optionId,other],mode:'explore',foodScope:'all',mealScopeVersion:1},runtime);
  assert(!getPool(runtime,multiState).visible.some(f=>f.id===food.id),`${food.id}/${dec.optionId} multi visible`);multi++;
  pairs++;
 }
}
assert(a.observedDefiniteMissAdjudications.length===21,'every former miss classified');
assert(a.observedDefiniteMissAdjudications.filter(x=>x.classification==='confirmed_app_defect').length===20,'20 prior defects');
const hashes={};for(const file of ['adjudication_b.json','proposals_b.json','notes_b.md','source_read_b.json'])hashes[file]=createHash('sha256').update(await readFile(new URL(file,here))).digest('hex');
const out={date:'2026-11-04',status:errors.length?'FAIL':'PASS',counts:p.counts,proofs,decisionPairs:pairs,actualPoolChecks:pools,multiConditionChecks:multi,errors,hashes,probeExamples:results.slice(0,3)};
await writeFile(new URL('validation_b.json',here),JSON.stringify(out,null,2)+'\n');console.log(JSON.stringify(out,null,2));
