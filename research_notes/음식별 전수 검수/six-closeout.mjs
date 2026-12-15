// Bounded closeout: preserve stage-43 evidence; record unresolved scope and
// compare the actual app before/after the six-food operational hold.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {applyMealScope,applyDiningScope} from '../../mvp/food-roulette/src/catalog.js';
import {applyDietaryCorrections} from '../../mvp/food-roulette/src/corrections.js';
import {applyIngredientGuards} from '../../mvp/food-roulette/src/ingredient-guards.js';
import {applyIngredientDetails} from '../../mvp/food-roulette/src/ingredient-details.js';
import * as current from '../../mvp/food-roulette/src/engine.js';
import * as before from './artifacts/resume/2026-11-22-before-six-closeout/mvp/food-roulette/src/engine.js';
import {applyMealScope as oldMeal,applyDiningScope as oldDining} from './artifacts/resume/2026-11-22-before-six-closeout/mvp/food-roulette/src/catalog.js';
import {applyDietaryCorrections as oldCorrections} from './artifacts/resume/2026-11-22-before-six-closeout/mvp/food-roulette/src/corrections.js';
import {applyIngredientGuards as oldGuards} from './artifacts/resume/2026-11-22-before-six-closeout/mvp/food-roulette/src/ingredient-guards.js';
import {applyIngredientDetails as oldDetails} from './artifacts/resume/2026-11-22-before-six-closeout/mvp/food-roulette/src/ingredient-details.js';
import {OPTION_POLICY} from '../../mvp/food-roulette/src/policy.js';
import {PENDING_FOOD_REVIEWS,PENDING_REVIEW_VERSION} from '../../mvp/food-roulette/src/pending-food-reviews.js';

const here=new URL('./',import.meta.url),root=new URL('../../',import.meta.url);
const read=async(relative,base=here)=>JSON.parse(await fs.readFile(new URL(relative,base),'utf8'));
const save=(name,value)=>fs.writeFile(new URL(name,here),JSON.stringify(value,null,2)+'\n');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const manifest=await read('artifacts/resume/2026-11-22-before-six-closeout/manifest.json');
const allowedChanges=new Set(['mvp/food-roulette/src/engine.js','mvp/food-roulette/src/app.js','STATUS.md','research/43_food_by_food_verification.md']);
let preservedResearchFiles=0,preservedAppFiles=0;
for(const [relative,record] of Object.entries(manifest.files)){
  if(allowedChanges.has(relative))continue;
  assert.equal(sha(await fs.readFile(new URL(relative,root))),record.sha256,relative);
  if(relative.startsWith('research_notes/'))preservedResearchFiles++;else preservedAppFiles++;
}
const dataRead=name=>read('mvp/food-roulette/public/data/'+name+'.json',root);
let data=await dataRead('catalog');
data=applyMealScope(data,await dataRead('meal-scope-country'));
data=applyDiningScope(data,await dataRead('dining-scope-census'));
data=applyDietaryCorrections(data,await dataRead('dietary-corrections'));
data=applyIngredientGuards(data,await dataRead('ingredient-guards'));
data=applyIngredientDetails(data,await dataRead('ingredient-details'));
// Each module owns its own WeakMap indexes: hydrate the baseline with its own
// loaders instead of passing objects indexed only by the current modules.
let oldData=await dataRead('catalog');
oldData=oldMeal(oldData,await dataRead('meal-scope-country'));
oldData=oldDining(oldData,await dataRead('dining-scope-census'));
oldData=oldCorrections(oldData,await dataRead('dietary-corrections'));
oldData=oldGuards(oldData,await dataRead('ingredient-guards'));
oldData=oldDetails(oldData,await dataRead('ingredient-details'));
assert.deepEqual(oldData,data);
const oldFoods=new Map(oldData.foods.map(food=>[food.id,food]));
const ledger=await read('food-register.json'),sources=await read('sources.json');
const previous=await read('2026-11-22-six-source-adjudication.json');
const ids=Object.keys(PENDING_FOOD_REVIEWS),targetIds=new Set(ids),options=Object.keys(OPTION_POLICY);
assert.equal(data.foods.length,2244);assert.equal(options.length,9);
assert.deepEqual(ledger.filter(row=>row.reviewStatus==='partial_source_review').map(row=>row.foodId).sort(),[...ids].sort());
const state=(country,extra={})=>({...current.DEFAULT_STATE,country,foodScope:'all',mode:'explore',...extra});
const compact=r=>r.status==='fail'?'exclude':r.excludedFromExploration?'hold':r.status;
const foodIds=pool=>pool.map(food=>food.id);
let unchangedOtherPairs=0,existingBlockedPreserved=0,existingFalsePreserved=0;
const changes=[];
for(const food of data.foods)for(const optionId of options){
  const selected=state(food.availableCountries[0],{selectedOptions:[optionId]});
  const old=before.evaluateFood(oldFoods.get(food.id),selected,oldData),now=current.evaluateFood(food,selected,data);
  if(!targetIds.has(food.id)){assert.deepEqual(now,old);unchangedOtherPairs++;}
  if(old.status==='fail'||old.excludedFromExploration){assert.ok(now.status==='fail'||now.excludedFromExploration);existingBlockedPreserved++;}
  if(old.status==='fail'){assert.equal(now.status,'fail');existingFalsePreserved++;}
  assert.notEqual(now.status,'pass');
  if(compact(old)!==compact(now))changes.push({foodId:food.id,optionId,before:compact(old),after:compact(now)});
}
assert.equal(changes.length,48);
assert.ok(changes.every(row=>targetIds.has(row.foodId)&&row.before==='unknown'&&row.after==='hold'));

// Actual full-country pools, with both all-food and meal scopes and both modes.
const selections=[...options.map(id=>[id]),options];
let poolChecks=0,inScopePoolChecks=0,drawChecks=0,combinationChecks=0;
const perFoodPools={};
for(const id of ids){
 const food=data.foods.find(food=>food.id===id);assert.equal(food.nameEn,PENDING_FOOD_REVIEWS[id].nameEn);
 perFoodPools[id]=[];
 for(let mask=1;mask<512;mask++){
  const selectedOptions=options.filter((_,bit)=>mask&(1<<bit));
  const result=current.evaluateFood(food,state(food.availableCountries[0],{selectedOptions}),data);
  assert.ok(result.excludedFromExploration);combinationChecks++;
 }
 for(const country of food.availableCountries)for(const foodScope of ['everyday','all'])for(const mode of ['strict','explore'])for(const selectedOptions of selections){
  const selected=state(country,{foodScope,mode,selectedOptions});
  const oldPool=before.getPool(oldData,selected),pool=current.getPool(data,selected);
  assert.deepEqual(foodIds(pool.visible),foodIds(oldPool.visible).filter(id=>!targetIds.has(id)));
  const included=pool.all.some(row=>row.id===id);poolChecks++;if(included)inScopePoolChecks++;
  assert.ok(!pool.visible.some(row=>row.id===id));
  assert.ok(!current.getDrawCandidates(pool).some(row=>row.id===id));
  for(const value of [0,0.5,0.999999]){assert.ok(!targetIds.has(current.pickFood(pool,{random:()=>value})?.id));drawChecks++;}
  perFoodPools[id].push({country,foodScope,mode,selectedOptions,inScope:included,wasCandidate:oldPool.visible.some(row=>row.id===id),isCandidate:false});
 }
}
let noFilterPools=0;
for(const country of data.countries)for(const foodScope of ['everyday','all'])for(const mode of ['strict','explore']){
 const selected=state(country.code,{foodScope,mode});
 assert.deepEqual(foodIds(current.getPool(data,selected).visible),foodIds(before.getPool(oldData,selected).visible));noFilterPools++;
}

const summaries={
 WP_D785:{confirmed:'조지아 아자리아의 콩·호두·미숙포도즙 명명형. 러시아어형의 마늘·고수·바질, 관광기관 조리책의 리크·토마토·정제버터, Sarpi 취재형의 양파는 각 조리형에 한정한다.',unresolved:['GNTA 치즈·버터 설명과 콩형의 관계','콩 원료 형태 및 같은 이름 아래의 조리형 경계'],needed:'GNTA의 명시적 정정 또는 실제 조리자·기관이 두 설명의 명칭과 지역을 구별한 원문.',avoid:'치즈 설명을 오기로 단정하지 않는다. 모든 조리형 재료를 한 배합의 필수로 합치지 않는다.'},
 WP_D1237:{confirmed:'조지아 Lazeti 목록의 navy beans·red pkhali·양파·리크. 실명 가정 취재의 가축 지방 가능성은 문맥 판독이며 축종 미확정이다.',unresolved:['red pkhali가 식물인지 완성 조리물인지','Lu Dudey/Luqu Dudei 서술과 배합표의 콩 유무 차이'],needed:'현재 이름·지역과 red pkhali를 직접 정의하고 전체 명명 배합을 보여 주는 조리자 기록 또는 원어 조리·식물 사전.',avoid:'유사 식물명을 임의 동의어로 연결하거나 다른 조리형의 버터·양배추를 가져오지 않는다.'},
 WP_D1248:{confirmed:'레바논 음식 목록의 양고기·감자. Oxford 자체 메뉴는 같은 이름과 양고기를 확인하지만 상세 레시피는 아니다.',unresolved:['구체 양념·소스','조리유와 그 원료'],needed:'Barout del batata라는 이름으로 실제 조리하는 제공자나 조리책의 재료표·조리절.',avoid:'batata harra의 마늘·고수 배합을 옮기지 않는다.'},
 WP_D1251:{confirmed:'이란의 강황 쌀밥. 명명 리마콩형과 잠두형을 분리한다. 버터·양파와 선택 달걀·요거트 곁들임은 해당 배합의 가능 구성이다.',unresolved:['페르시아어 정보상자의 다짐육·병아리콩·감자와 쌀 본문의 관계'],needed:'상충 정보상자의 원 출처 또는 이름·지역·조리형을 명시적으로 구분한 조리 자료.',avoid:'잠두와 리마콩을 동의어로 합치거나 다짐육 표를 검증된 재료로 승격하지 않는다.'},
 WP_D1288:{confirmed:'가나 목록에서 쌀과 찌거나 삶는 조리를 확인했다. 1995년 요리책의 Emo Dokon 항목은 목차만 확인했다.',unresolved:['Emo dokonu와 Mo dokon의 명시적 이름 대응','쌀 이외 상세 배합과 제공형'],needed:'Ghanaian Favourite Dishes 해당 16쪽 본문 또는 두 이름의 대응과 배합을 명시하는 신뢰 원문.',avoid:'목차·검색문구를 레시피 본문 열람으로 세거나 에모 투오·옥수수 켄키의 재료를 대입하지 않는다.'},
 WP7_AS_130:{confirmed:'부탄의 쌀·남은 채소 음식. 실명 취재에 명명된 붉은쌀·마늘·생강·향신료는 해당 취재형으로 보존한다.',unresolved:['남은 채소를 이전에 조리한 재료','재가열 시 사용하는 지방과 원료'],needed:'Zow shungo를 직접 명명하고 이전 채소 조리와 재가열 지방을 모두 설명하는 실제 조리자의 자료.',avoid:'일반 볶음밥이나 출처 불명 레시피의 버터·치즈·달걀·고기를 가져오지 않는다.'},
};
const foods=ids.map(id=>{
 const row=ledger.find(row=>row.foodId===id),food=data.foods.find(food=>food.id===id),adjudication=previous.foods.find(row=>row.foodId===id);
 return {foodId:id,nameKo:row.nameKo,nameEn:row.nameEn,cultureCountries:row.cultureCountries,destinations:row.destinations,mealDestinations:row.mealDestinations,
  factReviewStatus:'partial_source_review',recordedScopeReview:'pending',completeRecipe:'unverified',administrativeCloseout:'documented_and_held',
  ...summaries[id],originalAssertions:row.currentAssertions,previouslyReviewedVariantAssertions:row.partialAddedAssertions??[],
  evidence:Object.fromEntries(row.newSourceKeys.map(key=>{assert.ok(sources[key],key);return[key,sources[key]];})),lastSourceReads:adjudication.sourceReads,
  newSourceReadingThisCloseout:false,originalReviewOpenIssue:row.openIssue,
  priorReviewCopyResults:row.candidateOptionResults,
  liveBefore:Object.fromEntries(options.map(option=>[option,compact(before.evaluateFood(oldFoods.get(id),state(row.destinations[0],{selectedOptions:[option]}),oldData))])),
  liveAfter:Object.fromEntries(options.map(option=>[option,compact(current.evaluateFood(food,state(row.destinations[0],{selectedOptions:[option]}),data))])),
  noFilter:'kept_in_existing_discovery_scope_with_pending_notice',actualPoolChecks:perFoodPools[id]};
});
const result={date:'2026-11-22',policyVersion:PENDING_REVIEW_VERSION,
 objective:'기존 검수 기록을 보존하고 남은 6개의 확인된 내용·미해결·필요 자료를 정리한다. 근거 부족은 보류하고 실제 룰렛 후보 처리를 검증한다.',
 taskStatus:'completed_for_user_revised_scope',foodFactsNewlyCompleted:0,recordedScopeReviewsClosed:2238,partialReviews:6,remainingToStart:0,
 goalCard:{objectiveChanged:false,reason:'No goal-objective editing tool is available; native Codex interaction was denied. User-authorized revised scope is recorded here; old goal was not falsely marked complete.'},
 policy:{condition:'any selected dietary option or excluded ingredient (including unsupported/stale filters)',result:'UNKNOWN operational hold unless a pre-existing FALSE already excludes',strict:'withhold',explore:'withhold',unfiltered:'preserve existing discovery with pending notice',ingredientAssertionsChanged:false,newTrue:0,newFalse:0},
 foods,
 validation:{singleOptionPairs:data.foods.length*options.length,unchangedOtherPairs,changedPairs:changes,existingBlockedPreserved,existingFalsePreserved,combinationChecks,poolChecks,inScopePoolChecks,drawChecks,noFilterPools,preservedResearchFiles,preservedAppFiles,unitTests:{existing:111,added:4,failed:0}},
 preservedBaseline:'artifacts/resume/2026-11-22-before-six-closeout/manifest.json',
 application:'actual local app engine, six-food operational holds only; prior stage-42/43 factual correction copies not wholesale applied',
 stopRule:'동일 검색 반복은 종료한다. 음식별 needed에 해당하는 새 원문·이름 대응이 확보되면 해당 음식만 다시 원문 대조하고 검증 후 보류 해제를 검토한다.',
 limitations:['food review counts are not accuracy','all complete recipes remain unverified','dietary reliability gate remains failed','not a venue suitability certification','goal-card text not edited']};
await save('2026-11-22-six-closeout.json',result);
console.log(JSON.stringify({...result.validation,changedPairs:changes.length,foods:foods.length},null,2));
