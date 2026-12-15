import {lpChoices,lpObservation} from './lp-evidence.js';
import {activeGroup} from './condition-stage.js';
import {guidance} from './condition-guidance.js';
import {instant} from './religion.js';

const stages={A:2,D:3,M:4,F:5,L:6,P:7};
export const newCondition=id=>Object.hasOwn(guidance,id) && stages[id[0]]<=activeGroup;
const rule=(ko,en,check)=>({ko,en,check});
const mapped=(ko,en,id)=>rule(ko,en,'mapped:'+id);
const vegan=mapped('동물성 재료 제외','Exclude animal ingredients','E001');
const vegetarian=mapped('육류·도축 유래 제외, 달걀·유제품 허용','Avoid animal flesh and slaughter-derived ingredients, allow eggs and dairy','E002');
const simple=rule('삶은 기본 배합 · 소금·물 허용','Plain boiled ingredients, salt and water allowed','plainBoiled');
const sugar=rule('설탕·시럽·꿀·농축 과즙 첨가 제외','Exclude added sugar, syrup, honey and juice concentrates','noAddedSugar');
const chili=rule('고추와 고춧가루·고추소스 제외','Exclude chilli, chilli powder and chilli sauces','noChilli');
const roots=rule('뿌리·구근·덩이줄기·땅속줄기 제외','Exclude roots, bulbs, tubers and rhizomes','noUnderground');
const coffee=rule('커피·차·코코아·구아라나·마테 등 카페인 원료 제외','Exclude identified caffeine sources including coffee, tea, cocoa, guarana and mate','noCaffeineIngredient');
export const metrics={
  availableCarb:['이용가능 탄수화물','Available carbohydrate','g'],fat:['지방','Fat','g'],protein:['단백질','Protein','g'],
  fibre:['식이섬유','Dietary fibre','g'],energy:['열량','Energy','kcal'],sodium:['나트륨','Sodium','mg'],
  potassium:['칼륨','Potassium','mg'],phosphorus:['인','Phosphorus','mg']
};
const measure=(metric,direction)=>rule(metrics[metric][0]+(direction==='min'?' 하한':' 상한'),metrics[metric][1]+(direction==='min'?' minimum':' maximum'),'measure:'+metric+':'+direction);
const portion=rule('한 끼 g 분량을 직접 지정','Compare the prepared portion in grams','portion');
const noPeanut=rule('배합에서 땅콩과 땅콩버터 제외','Screen the recipe for peanut and peanut butter','noPeanut');
const noMilk=rule('배합에서 우유·크림 등 유제품 재료 제외','Screen the recipe for dairy ingredients','noDairy');
const timing=rule('내가 정한 이번 식사 가능 시간','My eating window for this meal','window');
export const choices={
 L002:[rule('내 분량의 이용가능 탄수화물 상한·지방 하한·단백질 하한','Available-carbohydrate maximum, fat minimum and protein minimum in my portion','threeMacros')],
 L019:[rule('이번 끼니에 착즙 주스만 허용, 간 수프·기름·식초 제외','Only extracted juice for this meal; exclude blended soups, oil and vinegar','juiceOnly')],
 M007:[rule('아히아코의 직접 잰 국물만 남은 수분량과 비교','Compare the broth you measured in this ajiaco with your remaining fluid allowance','observedAjiacoBrothBudget')],
 F001:[rule('닭고기 조리법에 명시한 중심온도 하한 확인','Check only the written chicken core-temperature target','writtenChickenTemperature')],
 D002:[rule('배합에서 밀·보리·호밀·귀리 유래 재료 제외','Recipe without wheat, barley, rye or oats','noGlutenGrains')],
 D003:[rule('이번 끼니에는 유제품 재료를 모두 제외','Avoid all dairy ingredients in this recipe','noDairy')],
 M012:[rule('으깬 단품에서 내 분량의 식이섬유 상한 확인','My fibre maximum for a mashed recipe portion','measure:fibre:mashedMax')],
 M013:[rule('현재 정한 기준은 통강낭콩 제외','Avoid whole kidney beans in this recipe','noWholeKidneyBeans')],
 M016:[rule('기존 계획상 현재 맑은 액체만 허용','My current plan permits only clear liquids','clearLiquid')],
 F005:[rule('이번 식사에서 쌀과 콩을 함께 섞어 낸 배합 제외','Avoid rice and beans mixed together in this dish','noMixedRiceBeans')],
 M008:[rule('오늘 정한 조건은 조리 중 소금 무첨가','My selected rule is no added cooking salt','noAddedSalt')],
 M009:[rule('곡물을 썼다면 통곡만 허용','If grains are used, allow only whole grains','wholeGrains')],
 M010:[mapped('이번 한 끼의 개인 기준은 소고기·소 육수 제외','My meal rule excludes beef and beef stocks','P002')],
 M011:[noPeanut],M017:[sugar],M020:[noMilk],
 F004:[chili],F006:[rule('이미 정한 규칙은 자몽·자몽주스 재료 제외만','My existing rule only excludes grapefruit and grapefruit juice as ingredients','noGrapefruit')],
 M001:[measure('availableCarb','max')],M003:[measure('sodium','max')],M004:[measure('potassium','min'),measure('potassium','max')],
 M005:[measure('phosphorus','max')],M006:[measure('protein','min'),measure('protein','max'),rule('단백질 하한과 상한','Protein range','measure:protein:range')],M014:[measure('fibre','max')],
 L001:[measure('availableCarb','max')],L003:[measure('fat','max')],L004:[measure('fat','max')],
 L005:[rule('곡류·콩류·유제품·첨가당 없는 단순 배합','Plain ingredients without grains, legumes, dairy or added sugar','paleo')],
 L006:[rule('고기·물·소금만 허용','Only meat, water and salt','meatSalt')],
 L009:[measure('protein','min'),measure('availableCarb','min')],L010:[measure('protein','min')],L011:[measure('energy','max'),measure('energy','min')],
 L012:[portion],L013:[timing],L014:[timing],L015:[simple],L016:[simple],L017:[sugar,simple],L018:[sugar,coffee],L020:[sugar],
 L022:[rule('과실과 물만 허용','Only fruit flesh and water','fruitWater')],
 P004:[rule('이 끼니에 주류를 함께 주문하지 않음','No alcoholic drink ordered alongside this meal','noAlcoholDrink')],
 P005:[rule('조리술·주정 향료·발효 조미료를 넣지 않는 배합','No cooking alcohol, alcohol-based flavourings or fermented condiments','noAlcoholCooking')],
 P006:[coffee],P009:[chili,rule('고추·후추·겨자·고추냉이 모두 제외','Exclude chilli, pepper, mustard and wasabi','noHotSpices')],
 P010:[rule('고수 잎과 씨앗 제외','Exclude coriander leaves and seeds','noCoriander'),roots],
 P011:[rule('으깨거나 간 상태로 마무리한 기본 배합','Recipe explicitly finished by mashing or puréeing','mashed')],
 P012:[vegan,vegetarian,mapped('육상동물 유래 제외, 어패류 허용','Exclude land-animal flesh, allow seafood','E005')],
 P013:[rule('첨가한 글루탐산나트륨 제외','Exclude added monosodium glutamate','noAddedMSG')],
 P014:[rule('첨가한 벤조산·벤조산염 보존료 제외','Exclude added benzoic acid and benzoate preservatives','noAddedBenzoates')],
 P016:[roots],P018:[mapped('돼지 몸에서 유래한 재료 제외','Exclude pig body ingredients','P001'),mapped('소의 몸에서 유래한 고기 재료 제외','Exclude beef body ingredients','P002'),rule('가금류 고기·지방·육수 제외','Exclude poultry flesh, fat and stock','noPoultry')]
};
for (const [id, additions] of Object.entries(lpChoices)) {
 choices[id]=[...(choices[id]||[]), ...additions.map(([ko,en,check])=>rule(ko,en,check))];
}
export function cleanConditionSettings(raw,selected,country) {
 const result={};
 for(const id of selected.filter(newCondition)){
  const v=raw?.[id];
  if (!v || v.country !== country) continue;
  const item = {country};
  if (choices[id]?.some(rule => rule.check === v.check)) item.check = v.check;
  const supportsTrigger = ['A016','A017','A018','A019','A020','P017'].includes(id);
  if (supportsTrigger && typeof v.trigger === 'string' && /^(A00[1-9]|A01[0-4]|apple|oats)$/.test(v.trigger)) item.trigger = v.trigger;
  if (!item.check && !item.trigger) continue;
  for(const k of ['portion','target','lower','start','end','offset','fatMinimum','proteinMinimum'])if(typeof v[k]==='string')item[k]=v[k].slice(0,24);
  result[id]=item;
 }
 return result;
}
export function numberInput(raw){
 if(typeof raw!=='string'|| !/^\d{1,7}(?:\.\d{1,4})?$/.test(raw))return NaN;
 return Number(raw);
}
export function conditionContext(state,now=Date.now()){
 return (state.selectedOptions||[]).filter(newCondition).map(id=>{
  const def=guidance[id],v=state.conditionSettings?.[id],ch=v?.country===state.country?choices[id]?.find(c=>c.check===v.check):null;
  if(!ch) return {id,def,hold:choices[id]?'choose':'evidence'};
  const check=ch.check;
  if(check==='threeMacros'){
   const grams=numberInput(v.portion),target=numberInput(v.target),fatMinimum=numberInput(v.fatMinimum),proteinMinimum=numberInput(v.proteinMinimum);
   if(!(grams>0 && target>=0 && fatMinimum>=0 && proteinMinimum>=0))return {id,def,hold:'macroInputs'};
   return {id,def,check,grams,target,fatMinimum,proteinMinimum};
  }
  if(check==='observedAjiacoBrothBudget'){
   const brothMl=numberInput(v.portion),remainingMl=numberInput(v.target);
   if(!(brothMl>=0 && remainingMl>=0))return {id,def,hold:'measuredFluidMissing'};
   if(brothMl>remainingMl)return {id,def,hold:'measuredFluidOver'};
   return {id,def,check,brothMl,remainingMl};
  }
  if(check==='writtenChickenTemperature'){
   const minimumC=numberInput(v.target);
   return minimumC>0 ? {id,def,check,minimumC} : {id,def,hold:'minimumTemperatureMissing'};
  }
  if(check==='window'||check==='fastingWindow'||check==='measure:protein:timedMin'){
   const start=instant(v.start,v.offset),end=instant(v.end,v.offset);
   if(!(start<end)||end-start>86400000)return {id,def,hold:'interval'};
   if(check==='fastingWindow') {
    if(now>=start && now<end)return {id,def,hold:'fasting',boundary:end};
    return {id,def,hold:'outsideFastPlan',boundary:now<start?start:undefined};
   }
   if(now<start)return {id,def,hold:'early',boundary:start};
   if(now>=end)return {id,def,hold:'ended'};
   if(check==='window')return {id,def,check,boundary:end,time:true};
  }
  const grams=numberInput(v.portion),target=numberInput(v.target);
  if(check==='portion' || check.startsWith('measure:')){
   if(!(grams>0&&Number.isFinite(target)&&target>=0))return {id,def,hold:'numbers'};
   if(check==='portion'&&grams>target)return {id,def,hold:'portion'};
  }
  const lower=numberInput(v.lower);
  if(check.endsWith(':range') && !(lower>=0 && lower<=target))return {id,def,hold:'range'};
  return {id,def,check,grams,target,lower,boundary:check==='measure:protein:timedMin'?instant(v.end,v.offset):undefined,time:check==='noAlcoholDrink'};
 });
}
function macroChecks(item){
 return [['availableCarb','max',item.target],['fat','min',item.fatMinimum],['protein','min',item.proteinMinimum]]
  .map(([metric,limit,target])=>({...item,check:'measure:'+metric+':'+limit,target}));
}
export function fitsCheck(recipe,item){
 const {check,grams,target}=item;
 if(!check)return false;
 if(check==='threeMacros')return macroChecks(item).every(test=>fitsCheck(recipe,test));
 if(check==='observedAjiacoBrothBudget'){
  // The traveler's measured serving belongs only to this specifically selected soup.
  return recipe.id==='G50_d0bde893ff45a698' && recipe.passageHash==='5e114ecd4455172b1b4ab116d8452eca7fd010832ca0ca29731d73c3cefb5fcb';
 }
 if(check==='writtenChickenTemperature'){
  // A printed cooking target cannot verify the actual serving for this condition.
  return false;
 }
 if(/^[LP]/.test(item.id)){
  const finding=lpObservation(recipe,check);
  if(finding)return finding.verdict==='match';
 }
 if(check.startsWith('mapped:'))return recipe.matches.includes(check.slice(7));
 if(check==='portion')return !!recipe.nutrition;
 if(check.startsWith('measure:')){
  const [,metric,direction]=check.split(':'),per100=recipe.nutrition?.per100?.[metric];
  if(!Number.isFinite(per100) || (direction==='mashedMax' && !recipe.mealChecks?.includes('mashed')))return false;
  // Compare published decimals before display rounding.
  const scaled=BigInt(Math.round(per100*1e4))*BigInt(Math.round(grams*1e4));
  const limit=BigInt(Math.round(target*1e4))*1000000n;
  if(direction==='range')return scaled>=BigInt(Math.round(item.lower*1e4))*1000000n && scaled<=limit;
  return direction==='min'||direction==='timedMin' ? scaled>=limit : scaled<=limit;
 }
 return recipe.mealChecks?.includes(check)===true;
}
function writtenChickenTarget(recipe){
 // RecipeTin Eats, Chicken Kiev, bake step: 65°C before rest.
 return recipe.id==='G50_1ffb5010371e44e7' && recipe.passageHash==='88de3b6a7d215ea0b7be961eb8312e29b1d04449076b129807e17e7edf09a5a2' ? 65 : null;
}
export function personalRecipeConflict(recipe,item) {
 if(item.check==='threeMacros'){
  const failed=macroChecks(item).filter(test=>Number.isFinite(recipe.nutrition?.per100?.[test.check.split(':')[1]])&&!fitsCheck(recipe,test));
  if(failed.length)return {verdict:'conflict',recipeId:recipe.id,locator:recipe.nutrition.locator,url:recipe.nutrition.source,
   ko:'원문에서 확인한 영양소가 입력 기준을 벗어나요: '+failed.map(t=>metrics[t.check.split(':')[1]][0]).join(', '),
   en:'Documented nutrients outside your selected limits: '+failed.map(t=>metrics[t.check.split(':')[1]][1]).join(', ')};
  return null;
 }
 if(item.check==='writtenChickenTemperature'){
  const value=writtenChickenTarget(recipe);
  if(value===null||value>=item.minimumC)return null;
  return {verdict:'conflict',recipeId:recipe.id,url:recipe.url,locator:'Chicken Kiev · Instructions · Bake',
   ko:'원문의 굽기 단계는 중심온도 '+value+'°C로, 요청한 '+item.minimumC+'°C보다 낮아요. 제공 상태는 미확인이에요.',
   en:'The written bake step specifies '+value+'°C, below your requested '+item.minimumC+'°C. The serving temperature is unverified.'};
 }
 if (!item.check || item.hold) return null;
 const evidence=recipe.mealConflicts?.[item.check];
 if(evidence)return {verdict:'conflict',url:recipe.url,locator:recipe.locator,recipeId:recipe.id,...evidence};
 const finding=lpObservation(recipe,item.check);
 if (finding?.verdict==='conflict')return finding;
 if (item.check.startsWith('measure:')) {
  const metric=item.check.split(':')[1], n=recipe.nutrition;
  if (Number.isFinite(n?.per100?.[metric]) && (!item.check.endsWith('mashedMax') || recipe.mealChecks?.includes('mashed')) && !fitsCheck(recipe,item)) {
   const mineral=['sodium','potassium','phosphorus'].includes(metric);
   const amount=Number((n.per100[metric]*item.grams/100).toFixed(6)), unit=metrics[metric][2];
   return {verdict:'conflict',url:mineral?n.mineralSource:n.source,locator:mineral?n.mineralLocator:n.locator,recipeId:recipe.id,
     ko:`입력한 ${item.grams} g에서 ${metrics[metric][0]} ${amount} ${unit}으로 개인 범위를 벗어나요.`,
     en:`At ${item.grams} g, ${amount} ${unit} of ${metrics[metric][1].toLowerCase()} falls outside your chosen range.`};
  }
 }
 return null;
}
export const fieldMessage={
 macroInputs:['분량(g), 이용가능 탄수화물 상한(g), 지방·단백질 하한(g)을 모두 입력해 주세요.','Enter the portion, available-carbohydrate maximum and both fat and protein minimums in grams.'],
 measuredFluidMissing:['직접 잰 이번 그릇의 국물량과 남은 개인 허용량을 mL로 입력해 주세요.','Enter the measured broth from this bowl and your remaining fluid allowance in mL.'],
 measuredFluidOver:['직접 잰 국물량이 입력한 남은 수분 허용량을 넘어요.','Your measured broth exceeds the remaining fluid allowance you entered.'],
 minimumTemperatureMissing:['원문 조리법에서 확인할 닭고기 중심온도 하한(°C)을 입력해 주세요.','Enter the minimum chicken core temperature (°C) you want the written recipe to specify.'],
 outsideFastPlan:['이 금식 구간 밖의 식사 계획을 새로 입력해 주세요.','Enter your eating plan for the time outside this fasting interval.'],
 fasting:['개인이 정한 물만 허용하는 금식 시간이에요.','This is inside your water-only fasting interval.'],
 choose:['이번 한 끼에서 확인할 기준을 골라 주세요.','Choose what to check for this meal.'],
 numbers:['먹을 양(g)과 개인 목표를 모두 입력해 주세요.','Enter the prepared portion in grams and your personal target.'],
 range:['개인 하한과 상한을 모두 입력해 주세요.','Enter both ends of your personal range.'],
 portion:['입력한 분량이 이번 끼니의 개인 상한을 넘어요.','The portion you entered exceeds your personal maximum.'],
 interval:['여행지의 시작·종료 일시와 UTC 시차를 입력해 주세요. 한 구간은 최대 24시간이에요.','Enter local start, end and UTC offset for one interval of up to 24 hours.'],
 early:['입력한 식사 시간이 시작되기 전이에요.','Your eating window has not started.'],
 ended:['입력한 식사 시간이 끝났어요.','Your eating window has ended.'],
 recipe:['선택한 기준을 모두 확인한 동일 조리법이 필요해요.','One preparation must document all selected criteria.'],
 combined:['같은 인증 지점의 같은 메뉴에 대한 추가 근거가 필요해요.','The extra requirements need evidence for the same menu at the certified venue.']
};
export function holdWords(item){return fieldMessage[item.hold] || [item.def.ko,item.def.en];}
