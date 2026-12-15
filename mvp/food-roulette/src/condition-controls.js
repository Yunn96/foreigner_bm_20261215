import {choices,metrics,conditionContext,holdWords,fieldMessage} from './condition-review.js';
import {documentedForms} from './recipe-suitability.js';
import {guidance} from './condition-guidance.js';

// A positive ingredient observation belongs to one written variant. It never clears a venue.
const allergens = {
 A001:/(?:^|\b)(?:cow milk|milk|cream|butter|cheese|yogurt|whey|ghee|paneer|laban|kefir)\b/i,
 A002:/\beggs?\b|\begg yolks?\b/i,A003:/\bpeanuts?\b|\bgroundnuts?\b/i,
 A004:/\b(?:almonds?|walnuts?|cashews?|pistachios?|pecans?|hazelnuts?|macadamias?|brazil nuts?|pine nuts?|chestnuts?)\b/i,
 A005:/\b(?:soy(?:a)?beans?|soy milk|tofu|soy sauce|tempeh|soya)\b/i,
 A006:/\b(?:wheat|atta|semolina|bulgur|couscous)\b/i,
 A007:/\b(?:salmon|cod|haddock|catfish|sardines?|tuna|anchov(?:y|ies)|tilapia|mackerel|trout|carp|perch|kingfish|monkfish|whitebait|saltfish|knifefish|fish|bonito)\b/i,
 A008:/\b(?:shrimp|prawns?|crab|lobster|crayfish|krill)\b/i,
 A009:/\b(?:mussels?|clams?|squid|octopus|abalone|snails?|scallops?|oysters?)\b/i,
 A010:/\b(?:sesame|tahini)\b/i,A011:/\bmustard\b/i,A012:/\b(?:celery|celeriac)\b/i,
 A013:/\b(?:lupin[es]?|lupini|chochos?|tarwi)\b/i,A014:/\bbuckwheat\b/i
};
const relevant={D001:['A006'],D002:['A006'],D003:['A001'],D007:[],D008:[],A015:[]};
const extra={A015:/\b(?:beef|pork|mutton|lamb|veal|goat|buffalo|yak|venison|rabbit|lard|cow milk|bovine gelatin)\b/i,
 D001:/\b(?:rye|barley|malt)\b/i,D002:/\b(?:rye|barley|oats?)\b/i,D004:/\b(?:apple|pear|honey)\b/i,
 D005:/\b(?:pear|sorbitol|mannitol|xylitol)\b/i,D006:/\b(?:onion|garlic|wheat|lentils?)\b/i,
 D007:/\b(?:wine|sulphites?|sulfites?)\b/i,D008:/\b(?:fermented|aged|wine)\b/i};
export const personalTriggers=['A016','A017','A018','A019','A020','P017'];
const namedTriggers={
 apple:{ko:'사과',en:'Apple',matches:/^(?:fresh |raw |cooked |red |green )?apples?$/i},
 oats:{ko:'귀리',en:'Oats',matches:/^(?:rolled |ground |gluten.free |whole |cooked )?(?:oats?|oatmeal|oat flour|oatmeal flour)$/i}
};
export const triggers=[...Object.keys(allergens),...Object.keys(namedTriggers)];
export function sourceSignals(recipe,id,trigger) {
 const keys=personalTriggers.includes(id)?(triggers.includes(trigger)?[trigger]:[]):(relevant[id]||[id]);
 return recipe.parts.filter(part=>{
  if(keys.includes('A001') && part.type==='dairy')return true;
  if(keys.includes('A002') && part.type==='egg')return true;
  const n=part.name;
  if(extra[id]?.test(n))return true;
  return keys.some(k=>{
   // Compound names can mention milk or butter even when the qualifying word names a plant.
   if(k==='A001')return part.type==='dairy';
   if(k==='A002')return part.type==='egg';
   if(['A007','A008','A009'].includes(k) && part.type==='plant')return false;
   return (namedTriggers[k]?.matches || allergens[k])?.test(n)===true;
  });
 }).map(p=>p.name);
}
export function reviewControl({id,state,optionById,data,pool,esc,name}) {
 const ko=state.language==='ko',def=guidance[id],v=state.conditionSettings?.[id]||{},opts=choices[id]||[];
 const text=(k,e)=>ko?k:e;
 const el=(field,type,label,value,attrs='')=>`<label>${esc(label)}<input data-review="${id}" data-field="${field}" type="${type}" value="${esc(value||'')}" ${attrs}></label>`;
 const pick=opts.length ? `<label>${text('이번 식사에서 확인할 기준','What to check for this meal')}<select data-review="${id}" data-field="check"><option value="">${text('기준 선택','Choose a rule')}</option>${opts.map(o=>`<option value="${o.check}" ${o.check===v.check?'selected':''}>${esc(o[state.language])}</option>`).join('')}</select></label>`:'';
 let fields='';
 if(v.check==='threeMacros'){
  for(const [key,k,e] of [
   ['portion','완성 음식의 섭취 분량','Prepared portion you will eat'],['target','이용가능 탄수화물 상한','Available-carbohydrate maximum'],
   ['fatMinimum','지방 하한','Fat minimum'],['proteinMinimum','단백질 하한','Protein minimum']]){
   fields+=el(key,'number',text(k,e)+' (g)',v[key],'min="0" step="any"');
  }
 }
 if(v.check==='observedAjiacoBrothBudget'){
  fields=el('portion','number',text('이 아히아코에서 먹을 국물만 직접 잰 양 (mL)','Measured broth you will consume from this ajiaco (mL)'),v.portion,'min="0" step="any"')
   +el('target','number',text('본인의 남은 수분 허용량 (mL)','Your remaining fluid allowance (mL)'),v.target,'min="0" step="any"');
 }
 if(v.check==='writtenChickenTemperature'){
  fields=el('target','number',text('조리법에 명시되어야 할 중심온도 하한 (°C)','Minimum core temperature in the written recipe (°C)'),v.target,'min="0" step="any"');
 }
 if(['window','fastingWindow','measure:protein:timedMin'].includes(v.check)){
  fields=el('start','datetime-local',text('여행지 시작','Local start'),v.start)+el('end','datetime-local',text('여행지 종료','Local end'),v.end)+el('offset','text',text('여행지 UTC 시차','Destination UTC offset'),v.offset,'placeholder="+09:00" maxlength="6"');
 }
 if(v.check?.startsWith('measure:')||v.check==='portion'){
  const [,metric,rawDirection]=v.check.split(':');
  const direction=rawDirection==='timedMin'?'min':rawDirection, unit=metrics[metric]?.[2]||'g';
  fields+=el('portion','number',text('먹을 조리 후 단품 분량 (g)','Prepared amount you will eat (g)'),v.portion,'min="0" step="any"');
  if(direction==='range')fields+=el('lower','number',text('이 조리법 분량의 개인 하한','Your minimum for this recipe portion')+' ('+unit+')',v.lower,'min="0" step="any"');
  fields+=el('target','number',text(direction==='min'?'이 조리법 분량의 개인 하한':'이 조리법 분량의 개인 상한',direction==='min'?'Your minimum for this recipe portion':'Your maximum for this recipe portion')+' ('+unit+')',v.target,'min="0" step="any"');
 }
 if(personalTriggers.includes(id)){
  fields+=`<label>${text('이미 정한 회피 재료의 원문 확인','Check a trigger you already avoid')}<select data-review="${id}" data-field="trigger"><option value="">${text('재료 선택','Choose ingredient')}</option>${triggers.map(k=>`<option value="${k}" ${v.trigger===k?'selected':''}>${esc(namedTriggers[k]?.[state.language] || name(optionById.get(k)))}</option>`).join('')}</select></label>`;
 }
 let evidence='';
 if(allergens[id]||extra[id]||relevant[id]||personalTriggers.includes(id)){
  const list=[];
  for(const f of pool.all)for(const form of documentedForms(data,f,state.country)){
   const matches=sourceSignals(form,id,v.trigger);
   if(matches.length)list.push(`<li><a target="_blank" rel="noopener noreferrer" href="${esc(form.url)}">${esc(ko?form.labelKo:form.labelEn)}</a> · ${esc(matches.join(', '))}</li>`);
  }
  evidence=`<details><summary>${text('원문에서 찾은 관련 재료','Related ingredients in written recipes')} (${list.length})</summary>${list.length?'<ul>'+list.join('')+'</ul>':esc(text('연결한 원문에서 확인한 항목이 없어요.','No matching observation in the linked recipes.'))}</details>`;
 }
 if(/^[LP]/.test(id) && v.check){
  const findings=[];
  for(const f of pool.all)for(const row of pool.evaluationById[f.id]?.personalRecipeConflicts||[]){
   if(row.optionId!==id)continue;
   findings.push('<li><a target="_blank" rel="noopener noreferrer" href="'+esc(row.url)+'">'+esc(ko?row.labelKo:row.labelEn)+'</a> · '+esc(row.locator)+'</li>');
  }
  if(findings.length)evidence+='<details><summary>'+text('원문에서 확인한 기준 불일치','Published recipes conflicting with this rule')+' ('+findings.length+')</summary><ul>'+findings.join('')+'</ul></details>';
 }
 return `<div class="observance-control">${pick}${fields}${evidence}<a href="${esc(def.source)}" target="_blank" rel="noopener noreferrer">${text('조건 근거','Source for this condition')} ↗</a></div>`;
}
export function reviewNote(state,pool,lang) {
 const items=conditionContext(state),i=items.find(x=>x.hold);
 if(i)return holdWords(i)[lang==='ko'?0:1];
 if(!pool.eligible.length && items.some(i=>i.check==='writtenChickenTemperature'))return lang==='ko'?'원문에 적힌 중심온도와 실제 제공 상태를 따로 확인하고 있어요. 제공 상태가 미확인인 메뉴는 보류해요.':'The written target and actual serving are checked separately. Unverified servings are withheld.';
 if(pool.eligible.length && items.some(i=>i.check==='observedAjiacoBrothBudget'))return lang==='ko'?'이 아히아코에 입력한 국물량만 남은 허용량 이내예요.':'Only the measured broth you entered for this ajiaco is within your remaining allowance.';
 if(!pool.eligible.length)return fieldMessage[pool.all.some(f=>pool.evaluationById[f.id]?.reviewMessage?.[0]===fieldMessage.combined[0])?'combined':'recipe'][lang==='ko'?0:1];
 const onlyMenu=pool.eligible.every(f=>pool.evaluationById[f.id]?.personalDiscovery);
 return (lang==='ko'?(onlyMenu?'개인 일정·주문 기준의 메뉴 탐색':'입력한 기준과 일치하는 원문 조리법'):(onlyMenu?'Menu discovery under your personal rule':'Recipes matching your selected rule'))+' · '+pool.eligible.length;
}
export function measureMarkup(state,evaluation,esc) {
 if(!evaluation.recipe?.nutrition||!evaluation.personalReview)return '';
 const ko=state.language==='ko',n=evaluation.recipe.nutrition,rows=[];
 for(const i of conditionContext(state)){
  if(i.check==='threeMacros'){
   for(const m of ['availableCarb','fat','protein']){
    const v=n.per100[m],amount=Number((v*i.grams/100).toFixed(6));
    rows.push('<a href="'+esc(n.source)+'">'+esc(metrics[m][ko?0:1])+'</a> · '+v+' g / 100 g · '+i.grams+' g → '+amount+' g');
   }
   continue;
  }
  if(!i.check?.startsWith('measure:')&&i.check!=='portion')continue;
  if(i.check==='portion'){rows.push(esc(i.grams+' g'));continue;}
  const [,m]=i.check.split(':'),unit=metrics[m][2],v=n.per100[m];if(!Number.isFinite(v))continue;
  const amount=Number((v*i.grams/100).toFixed(6));
  const link=['sodium','potassium','phosphorus'].includes(m)?n.mineralSource:n.source;
  rows.push(`<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(metrics[m][ko?0:1])}</a> · ${v} ${unit} / 100 g · ${i.grams} g → ${amount} ${unit}`);
 }
 return rows.length?'<div class="result-assessment" data-measure><strong>'+esc(ko?'이 조리법의 입력 분량':'Entered portion of this recipe')+'</strong>'+rows.map(r=>'<p>'+r+'</p>').join('')+'</div>':'';
}
