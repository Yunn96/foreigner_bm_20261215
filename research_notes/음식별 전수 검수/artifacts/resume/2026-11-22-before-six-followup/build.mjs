import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {reviews as firstReviews, sources as firstSources, detailedReview as firstDetails} from './review.mjs';
import {moreSources, continueReviews} from './priority-completion.mjs';
import {checkAnimalProductOptionIds, namedAnimalProductAllowedOptions} from './profile-guard.mjs';
import {verifyUnknownWitnesses,verifyPossiblePresenceRefresh,verifyNonExhaustiveChoiceHold} from './readings/record.mjs';
const readingsDirectory = new URL('./readings/', import.meta.url);
const catalogs = (await fs.readdir(readingsDirectory)).filter(name=>/^catalog-.*\.mjs$/.test(name)).sort();
const catalogReadings = [];
const catalogSources = {};
const pendingReadings = [];
for (const name of catalogs) {
  const batch = await import(new URL(name,readingsDirectory));
  for (const [key,source] of Object.entries(batch.sources)) {
    assert.ok(!Object.hasOwn(catalogSources,key) && !Object.hasOwn(firstSources,key) && !Object.hasOwn(moreSources,key), 'Duplicate source key: '+key);
    catalogSources[key] = source;
  }
  catalogReadings.push(...batch.foods);
  pendingReadings.push(...batch.pending??[]);
}
const priority=continueReviews(firstReviews,firstDetails);
const reviews=[...priority.reviews,...catalogReadings.map(r=>r.review),...pendingReadings];
checkAnimalProductOptionIds(reviews);
const detailedReview={...priority.details,...Object.fromEntries(catalogReadings.map(r=>[r.review.id,r.detail]))};
const sources={...firstSources,...moreSources,...catalogSources};
import {loadCandidate} from '../현재 음식 판정 독립 재검수/apply_candidate.mjs';
import {loadRuntime, read, sha, DEFAULT_STATE, OPTION_POLICY, evaluateFood, getPool, getDrawCandidates} from '../현재 음식 판정 독립 재검수/runtime.mjs';
import {validCorrection, CORRECTION_POLICY_VERSION} from '../../mvp/food-roulette/src/corrections.js';
const out = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(out, '../..');
const manifest = await read('freeze_manifest.json');
for (const [relative,record] of Object.entries(manifest.inputs)) {
  assert.equal(sha(await fs.readFile(path.join(root,'mvp/food-roulette',relative))),record.sha256,`Live input changed: ${relative}`);
}
const live = await loadRuntime();
const candidate = await loadCandidate();
const ids = new Set(live.foods.map(f=>f.id));
assert.equal(ids.size,live.foods.length);
assert.equal(new Set(reviews.map(r=>r.id)).size,reviews.length);
const prior = await read('adjudication.json');
const priorReviewed = new Set(prior.cases.map(r=>r.foodId));
const previousQueue = (await read('next_review_queue.json')).cases;
const options = Object.keys(OPTION_POLICY);
const save = (name, value) => fs.writeFile(path.join(out,name), JSON.stringify(value,null,2)+'\n');
const isWiki = url => /(^|\.)wikipedia\.org$/.test(new URL(url).hostname);
const compact = r => r.status==='fail' ? 'exclude' : r.excludedFromExploration ? 'hold' : r.status;
const assess = (data, food, option) => compact(evaluateFood(food,{...DEFAULT_STATE,selectedOptions:[option]},data));
const before = new Map(candidate.foods.map(f=>[f.id,Object.fromEntries(options.map(o=>[o,assess(candidate,f,o)]))]));
const liveById=new Map(live.foods.map(f=>[f.id,f]));
const byId=new Map(candidate.foods.map(f=>[f.id,f]));
const key=(raw,language)=>JSON.stringify([raw,language]);
const terms=new Map();
for(const t of candidate.terms) if(!terms.has(key(t.raw,t.language))) terms.set(key(t.raw,t.language),t);
const reviewInputs=Object.fromEntries(await Promise.all(['review.mjs','priority-completion.mjs','readings/record.mjs','profile-guard.mjs',...catalogs.map(name=>'readings/'+name)].map(async name=>[name,sha(await fs.readFile(path.join(out,name)))])));
const patches=[];
for(const review of reviews){
  const f=byId.get(review.id);
  assert.equal(f?.nameEn,review.name);
  assert.ok(review.sources.every(s=>sources[s]?.[2] && sources[s]?.[3]));
  // An independent institutional recipe can corroborate a risk while the old
  // source-quality hold remains unchanged. It does not turn that hold into FALSE.
  const retainedQualityHolds=[];
  for(const [optionId,record] of Object.entries(review.retainedQualityHolds??{})){
    const original=f.reviewedExclusions?.[optionId];
    assert.ok(original && validCorrection(f,original));
    assert.equal(original.kind,'unknown');assert.equal(original.hold,true);
    assert.ok(original.ingredientIds.length && /source-quality hold/.test(original.reasonEn));
    assert.deepEqual({id:original.id,kind:original.kind,ingredientIds:original.ingredientIds},record.expected);
    assert.ok(record.reason && record.sourceKeys?.length>=2 && record.sourceKeys.every(k=>review.sources.includes(k)));
    assert.ok(record.sourceKeys.some(k=>original.evidenceUrls.includes(sources[k][0]) && isWiki(sources[k][0])));
    assert.ok(!review.decisions.some(([code])=>code===optionId) && !review.reAdjudications?.[optionId]);
    retainedQualityHolds.push({optionId,priorDecision:structuredClone(original),reason:record.reason,sourceKeys:record.sourceKeys});
  }
  const reAdjudications=review.reAdjudications??{};
  const replacedPriorDecisions=[];
  for(const [optionId,change] of Object.entries(reAdjudications)){
    const original=f.reviewedExclusions?.[optionId];
    assert.ok(original && validCorrection(f,original), 'Missing valid prior decision: '+f.id+'/'+optionId);
    assert.deepEqual({id:original.id,kind:original.kind,ingredientIds:original.ingredientIds},change.expected);
    if(change.mode==='remove_permitted_product_proof'){
      // Remove an irrelevant dairy/egg witness only; keep the prior hold and
      // all remaining witnesses, preserving the complete old decision below.
      assert.equal(original.kind,'possible');assert.equal(change.kind,'possible');
      assert.ok(change.targetIngredientIds?.length && change.targetIngredientIds.length<original.ingredientIds.length);
      assert.equal(new Set(change.targetIngredientIds).size,change.targetIngredientIds.length);
      assert.ok(change.targetIngredientIds.every(id=>original.ingredientIds.includes(id)));
      for(const id of original.ingredientIds.filter(id=>!change.targetIngredientIds.includes(id))){
        const item=original.ingredientSnapshot.find(i=>i.id===id);
        const allowed=namedAnimalProductAllowedOptions(item?.raw);
        assert.ok(allowed && !allowed.includes(optionId),'Only a permitted egg/dairy witness can be pruned');
      }
    }else if(change.mode==='non_exhaustive_choice_hold'){
      assert.equal(original.kind,'required_any_of'); assert.equal(change.kind,'possible');
      assert.ok(!change.targetIngredientIds);
      assert.ok(change.sourceKeys?.length>=2);
    }else if(change.mode==='possible_presence_refresh'){
      assert.equal(original.kind,'possible'); assert.equal(change.kind,'possible');
      assert.ok(!change.targetIngredientIds);
      assert.ok(original.ingredientSnapshot.some(i=>i.presence==='core' && ['typical','optional','variant_only'].includes(review.presence?.[i.raw])));
    }else{
      // Only an explicitly reread mandatory-to-possible scope correction.
      assert.equal(original.kind,'core');assert.equal(change.kind,'possible');
    }
    assert.ok(change.reason && change.sourceKeys?.length && change.sourceKeys.every(key=>review.sources.includes(key)&&sources[key]?.[3]));
    assert.ok(review.decisions.some(([o,kind])=>o===optionId&&kind===change.kind));
    replacedPriorDecisions.push({optionId,mode:change.mode??'scope_correction',priorDecision:structuredClone(original),reason:change.reason,sourceKeys:change.sourceKeys});
  }
  if(review.previousScope){
    assert.equal(f.scope,review.previousScope);
    assert.ok(detailedReview[f.id]?.foodSources.length && review.scope!==f.scope);
    f.scope=review.scope;
  }
  const rows=f.ingredientDetails.assertions;
  const retiredAssertions=[];
  for(const change of review.retireAssertions??[]){
    const item=f.ingredients.find(i=>i.id===change.id);
    const displayed=rows.find(i=>i.id===change.id&&i.displayActive!==false);
    assert.ok(item&&displayed,'Missing active assertion to retire: '+f.id+'/'+change.id);
    assert.equal(item.raw,change.raw); assert.equal(displayed.raw,change.raw);
    assert.ok(change.reason&&change.sourceKeys?.length>=2&&change.sourceKeys.every(k=>review.sources.includes(k)&&sources[k]?.[2]&&sources[k]?.[3]));
    assert.ok(change.replacementRaw&&review.add.some(([raw])=>raw===change.replacementRaw));
    assert.ok(!Object.values(f.reviewedExclusions??{}).some(d=>d.ingredientIds.includes(item.id)), 'Do not retire an existing decision proof');
    assert.ok(!(f.ingredientDetails.alternativeGroups??[]).some(g=>g.assertionIds.includes(item.id)), 'Do not break an alternative group');
    retiredAssertions.push({priorIngredient:structuredClone(item),priorDisplayAssertion:structuredClone(displayed),reason:change.reason,sourceKeys:change.sourceKeys,replacementRaw:change.replacementRaw});
    displayed.displayActive=false;
    displayed.semanticReviewStatus='superseded_after_source_conflict_review';
    displayed.review43Retirement={reason:change.reason,sourceKeys:change.sourceKeys,replacementRaw:change.replacementRaw};
    f.ingredients=f.ingredients.filter(i=>i.id!==item.id);
  }
  const runtimeRow=(raw,expectedId)=>{
    const matches=f.ingredients.filter(i=>i.raw===raw);
    if(expectedId){const hit=matches.find(i=>i.id===expectedId);assert.ok(hit, f.id+' '+raw+' '+expectedId);return hit;}
    if(matches.length===1)return matches[0];
    const visible=matches.filter(i=>rows.some(r=>r.id===i.id && r.displayActive!==false));
    assert.equal(visible.length,1, f.id+' ambiguous ingredient '+raw);
    return visible[0];
  };
  for(const [id,raw,nameKo,sourceKey] of review.showExisting??[]){
    const item=runtimeRow(raw,id);
    assert.ok(item.audit42 && item.sourceUrls.includes(sources[sourceKey][0]) && detailedReview[f.id].assertions[raw][0]===sourceKey);
    assert.ok(!rows.some(r=>r.displayActive!==false && (r.id===id||r.raw===raw)));
    rows.push({...item,assertionId:id,foodId:f.id,compositionId:f.compositionId,displayNameKo:nameKo,displayActive:true,semanticReviewStatus:'prior_assertion_reopened',reviewSource:sourceKey});
  }
  for(const raw of review.promote??[]){
    const matches=rows.filter(i=>i.displayActive!==false && i.raw===raw);
    assert.equal(matches.length,1); const item=matches[0];
    assert.equal(item.status,'source_reviewed');
    assert.ok(detailedReview[f.id]?.assertions[raw] && item.sourceUrls.every(isWiki));
    assert.ok(!f.ingredients.some(i=>i.id===item.id || i.raw===raw));
    const t=candidate.terms.find(t=>t.id===item.termId);
    assert.ok(t && t.raw===raw && t.language===item.language);
    f.ingredients.push({...item,status:'supported'});
  }
  const revisedLabels=[];
  for(const change of review.labelRevisions??[]){
    const item=runtimeRow(change.raw,change.id);
    const displayed=rows.find(r=>r.id===item.id&&r.displayActive!==false);
    assert.ok(displayed && detailedReview[f.id]?.assertions[change.raw]);
    assert.equal(item.nameKo,change.expectedNameKo);assert.equal(displayed.nameKo,change.expectedNameKo);
    assert.ok(change.nameKo && change.nameKo!==change.expectedNameKo && change.reason);
    assert.ok(change.sourceKeys?.length>=2 && change.sourceKeys.every(k=>review.sources.includes(k)&&sources[k]?.[2]&&sources[k]?.[3]));
    assert.ok(!revisedLabels.some(r=>r.id===item.id));
    const beforeIngredient=structuredClone(item),beforeDisplay=structuredClone(displayed);
    item.nameKo=change.nameKo; displayed.nameKo=change.nameKo;
    if(Object.hasOwn(item,'displayNameKo'))item.displayNameKo=change.nameKo;
    if(Object.hasOwn(displayed,'displayNameKo'))displayed.displayNameKo=change.nameKo;
    const omitLabels=o=>Object.fromEntries(Object.entries(o).filter(([k])=>!['nameKo','displayNameKo'].includes(k)));
    assert.deepEqual(omitLabels(item),omitLabels(beforeIngredient));
    assert.deepEqual(omitLabels(displayed),omitLabels(beforeDisplay));
    revisedLabels.push({...change,beforeIngredient,beforeDisplay,afterIngredient:structuredClone(item),afterDisplay:structuredClone(displayed)});
  }
  for(const [raw,presence] of Object.entries(review.presence??{})){
    const item=runtimeRow(raw);
    const displayed=rows.find(r=>r.id===item.id && r.displayActive!==false);
    assert.ok(displayed,`No visible source ingredient: ${raw}`);
    item.presence=presence;displayed.presence=presence;
  }
  for(const [raw,nameKo,presence,sourceId=review.sources[0],form=review.scope] of review.add??[]){
    assert.ok(!f.ingredients.some(i=>i.raw===raw));
    let t=terms.get(key(raw,'en'));
    if(!t){t={id:`R43_TERM_${sha(raw).slice(0,15)}`,raw,language:'en',nameKo,nameEn:raw};assert.ok(!candidate.terms.some(record=>record.id===t.id));terms.set(key(raw,'en'),t);candidate.terms.push(t);}
    const item={id:`R43_${f.id}_${sha(raw).slice(0,12)}`,termId:t.id,raw,language:'en',nameEn:raw,nameKo,presence,form,role:'component',status:'supported',sourceUrls:[sources[sourceId][0]]};
    f.ingredients.push(item);
    rows.push({...item,assertionId:item.id,foodId:f.id,compositionId:f.compositionId,displayNameKo:nameKo,displayActive:true,semanticReviewStatus:'paragraph_read_for_this_composition',reviewSource:sourceId,userScopeNoteKo:form});
  }
  f.reviewedExclusions??={};
  const revisedAlternativeGroups=[];
  for(const change of review.requiredAlternatives??[]){
    let group=f.ingredientDetails.alternativeGroups.find(g=>g.id===change.groupId);
    assert.ok(change.reason && change.sourceKey && review.sources.includes(change.sourceKey));
    const members=change.names.map(raw=>runtimeRow(raw));
    assert.ok(members.length>=2 && new Set(members.map(i=>i.id)).size===members.length);
    assert.ok(change.names.every(raw=>detailedReview[f.id]?.assertions[raw]?.[0]===change.sourceKey));
    assert.ok(isWiki(sources[change.sourceKey][0]));
    assert.ok(!Object.values(f.reviewedExclusions).some(d=>d.ingredientIds.some(id=>members.some(i=>i.id===id))));
    assert.ok(review.decisions.some(([,kind,...names])=>kind==='required_any_of'&&JSON.stringify([...names].sort())===JSON.stringify([...change.names].sort())));
    const priorIngredients=structuredClone(members);
    let priorGroup=null;
    if(change.expected===null){
      assert.ok(!group && change.groupId.startsWith('R43_'+f.id+'_'));
      assert.ok(members.every(i=>!i.choiceGroupId && !i.choiceOperator));
      assert.ok(!f.ingredientDetails.alternativeGroups.some(g=>g.assertionIds?.some(id=>members.some(i=>i.id===id))));
      group={id:change.groupId,operator:'OR',required:false,exhaustive:false,assertionIds:members.map(i=>i.id),sourceUrls:[sources[change.sourceKey][0]],scopeNoteKo:review.scope};
      f.ingredientDetails.alternativeGroups.push(group);
      for(const item of members){
        const display=rows.find(r=>r.id===item.id && r.displayActive!==false);
        assert.ok(display);
        for(const row of [item,display]){row.choiceGroupId=group.id;row.choiceOperator='OR';}
      }
    }else{
      assert.ok(group);
      assert.deepEqual({operator:group.operator,required:group.required,exhaustive:group.exhaustive},change.expected);
      assert.equal(group.operator,'OR');
      // A source reread can close an already-required but non-exhaustive OR,
      // with exact expected state, unchanged members, and no prior decisions.
      assert.ok([false,null,true].includes(group.required)); assert.equal(group.exhaustive,false);
      priorGroup=structuredClone(group);
    }
    assert.ok(members.length>=2 && members.every(i=>i.choiceGroupId===group.id && i.choiceOperator==='OR'));
    assert.deepEqual([...group.assertionIds].sort(),members.map(i=>i.id).sort());
    revisedAlternativeGroups.push({priorGroup,priorIngredients,reason:change.reason,sourceKey:change.sourceKey});
    for(const item of members){
      item.presence='core';
      const display=rows.find(r=>r.id===item.id&&r.displayActive!==false);
      assert.ok(display); display.presence='core';
    }
    group.required=true; group.exhaustive=true;
    group.review43={sourceKey:change.sourceKey,scope:review.scope,reason:change.reason};
  }
  for(const [optionId,kind,...names] of review.decisions){
    const existing=f.reviewedExclusions[optionId];
    const expectedIds=reAdjudications[optionId]?.targetIngredientIds??existing?.ingredientIds;
    const rows=names.map((raw,i)=>runtimeRow(raw,expectedIds?.[i]));
    if(existing && !reAdjudications[optionId]){
      assert.equal(existing.kind,kind,`Re-adjudicate existing scoped decision: ${f.id}/${optionId}`);
      assert.ok(validCorrection(f,existing), `Invalid retained decision after ingredient changes: ${f.id}/${optionId}`);
      assert.deepEqual(existing.ingredientIds,rows.map(i=>i.id));
      continue;
    }
    const claimSources=names.map(raw=>detailedReview[f.id]?.assertions[raw]?.[0]).filter(Boolean);
    const evidenceUrls=[...new Set([...rows.flatMap(i=>i.sourceUrls),...claimSources.map(key=>sources[key][0])])];
    const dec={id:`R43_${f.id}_${optionId}`,optionId,kind,policyVersion:CORRECTION_POLICY_VERSION,compositionId:f.compositionId,ingredientIds:rows.map(i=>i.id),ingredientSnapshot:structuredClone(rows),evidenceUrls,reasonKo:`${review.scope}에 기록된 ${rows.map(i=>i.nameKo).join('· ')}. ${kind==='core'?'이 조리형의 기본 구성입니다.':'변형 또는 양념에 들어갈 수 있습니다.'}`,reasonEn:`${names.join(', ')} documented for ${f.nameEn}. ${kind==='core'?'Core in the reviewed preparation.':'Possible in the reviewed preparations.'}`};
    if(reAdjudications[optionId]){
      const change=reAdjudications[optionId];
      assert.equal(kind,change.kind);
      assert.deepEqual(rows.map(i=>i.id),change.targetIngredientIds??change.expected.ingredientIds);
      dec.reAdjudication={supersedes:existing.id,mode:change.mode??'scope_correction',reason:change.reason,sourceKeys:change.sourceKeys,scopeEvidenceUrls:change.sourceKeys.map(key=>sources[key][0])};
      if(change.mode==='possible_presence_refresh') verifyPossiblePresenceRefresh(existing,dec,review.presence);
      if(change.mode==='non_exhaustive_choice_hold') verifyNonExhaustiveChoiceHold(existing,dec);
    }
    if(kind==='unknown'){
      assert.equal(rows.length,1);
      assert.equal(detailedReview[f.id]?.unknownOriginEvidence?.[optionId],rows[0].raw);
      dec.hold=true;
      dec.reasonKo=rows[0].nameKo+' 사용은 문헌에 있으나 해당 조리형에 쓰인 원료의 유래를 알 수 없어 보류합니다.';
      dec.reasonEn='The preparation uses '+rows[0].raw+', but the source of that ingredient is unspecified. Withheld pending confirmation.';
    }
    if(kind==='required_any_of'){
      const group=f.ingredientDetails.alternativeGroups.find(g=>g.id===rows[0].choiceGroupId);
      assert.ok(group && rows.every(i=>i.choiceGroupId===group.id));
      assert.deepEqual([...group.assertionIds].sort(),rows.map(i=>i.id).sort());
      assert.equal(group.operator,'OR'); assert.equal(group.required,true); assert.equal(group.exhaustive,true);
      dec.choiceGroup={id:group.id,required:true,exhaustive:true,alternatives:rows.map(i=>({ingredientIds:[i.id]}))};
      dec.reasonKo=review.scope+' 어느 대안을 선택해도 이 식이 조건의 제외 재료에 해당한다.';
      dec.reasonEn='Each of the explicitly documented alternatives conflicts with this option in the reviewed composition.';
    }
    if(rows.some(i=>i.sourceUrls.some(url=>!isWiki(url)))){
      // The production validator accepts Wikipedia for named ingredient verdicts.
      // Keep an actual institutional recipe as separately verified evidence and
      // use its supported conservative UNKNOWN path in the frozen audit runtime.
      assert.ok(kind==='possible'||kind==='unknown');
      const external=new Set(rows.flatMap(i=>i.sourceUrls).filter(url=>!isWiki(url)));
      for(const url of external){
        const key=review.sources.find(s=>sources[s][0]===url);
        assert.ok(key && sources[key][4] && rows.some(i=>{
          const sourceKey=detailedReview[f.id]?.assertions[i.raw]?.[0]??review.add?.find(([raw])=>raw===i.raw)?.[3];
          return sourceKey===key && i.sourceUrls.includes(url);
        }));
      }
      if(kind==='unknown') dec.documentedUnspecifiedOrigin=structuredClone(rows);
      else dec.documentedPossibleIngredients=structuredClone(rows);
      dec.institutionalRecipeUrls=[...external];
      if(kind==='possible'){
        const sourceLabel=review.sourceCategory==='documented_supplement'?'직접 확인한 조리·식문화 자료':'기관 자료';
        const sourceLabelEn=review.sourceCategory==='documented_supplement'?'reviewed culinary source':'institutional source';
        dec.reasonKo=review.scope+'의 '+sourceLabel+'에 '+rows.map(i=>i.nameKo).join('· ')+' 사용이 기록되어 탐색에서 보류합니다.';
        dec.reasonEn='The '+sourceLabelEn+' documents the use of '+names.join(', ')+'. Withheld for the documented possible conflict within that source scope.';
      }
      dec.kind='unknown'; dec.hold=true; dec.ingredientIds=[]; dec.ingredientSnapshot=[];
      dec.evidenceUrls=f.sourceUrls.filter(isWiki);
      dec.wikiEvidenceScope='dish identity only; ingredient evidence is in institutionalRecipeUrls';
    }
    assert.ok(validCorrection(f,dec),`Invalid proof: ${f.id}/${optionId}`);
    f.reviewedExclusions[optionId]=dec;
  }
  f.sourceUrls=[...new Set([...f.sourceUrls,...review.sources.map(s=>sources[s][0])])];
  patches.push({foodId:f.id,compositionId:f.compositionId,scope:review.scope,sourceKeys:review.sources,priorities:review.priorities,sourceGap:review.gap??null,promotedExistingAssertions:(review.promote??[]).map(raw=>runtimeRow(raw)),formerlyHiddenAssertionsShown:(review.showExisting??[]).map(([id,raw])=>runtimeRow(raw,id)),retainedPriorDecisions:review.decisions.map(([o])=>f.reviewedExclusions[o]).filter(d=>!d.id.startsWith('R43_')).map(d=>d.id),...(retainedQualityHolds.length?{retainedQualityHolds}:{}),...(replacedPriorDecisions.length?{replacedPriorDecisions}:{}),...(revisedAlternativeGroups.length?{revisedAlternativeGroups}:{}),...(retiredAssertions.length?{retiredAssertions}:{}),...(revisedLabels.length?{revisedLabels}:{}),rowsChanged:review.presence??{},rowsAdded:(review.add??[]).map(([name])=>runtimeRow(name)),decisions:review.decisions.map(([o])=>f.reviewedExclusions[o])});
}
// Materialize real candidate and draw memberships, including the unfiltered path.
const checks=[];
const pools=new Map();
function pool(data,country,foodScope,mode,selectedOptions=[],excludedTerms=[]){
  const ordered=[...selectedOptions].sort();
  const k=JSON.stringify([data===live?'live':'candidate',country,foodScope,mode,ordered,excludedTerms]);
  if(!pools.has(k)){
    const result=getPool(data,{...DEFAULT_STATE,country,foodScope,mode,selectedOptions:ordered,excludedTerms});
    pools.set(k,{visible:new Set(result.visible.map(f=>f.id)),draw:new Set(getDrawCandidates(result,{lastId:null}).map(f=>f.id)),inScope:new Set(result.all.map(f=>f.id))});
  }
  return pools.get(k);
}
const noFilter=[];
const memberships=new Map();
for(const {code} of live.countries) for(const scope of ['everyday','all']){
  const baseline=pool(live,code,scope,'strict');const current=pool(candidate,code,scope,'strict');
  assert.deepEqual(current.draw,baseline.draw);
  noFilter.push({country:code,scope,count:current.draw.size});
  for(const mode of ['strict','explore']) for(const option of options){
    const p=pool(candidate,code,scope,mode,[option]);
    assert.deepEqual(p.visible,p.draw,'Draw membership with no previous dish');
    for(const id of p.inScope){const rows=memberships.get(id)??{};rows[code]??={};rows[code][scope]??={strict:[],explore:[]};if(p.draw.has(id)) rows[code][scope][mode].push(option);memberships.set(id,rows);}
  }
}
for(const patch of patches){
  const f=byId.get(patch.foodId);
  for(const replaced of patch.replacedPriorDecisions??[]){
    assert.equal(before.get(f.id)[replaced.optionId],['remove_permitted_product_proof','possible_presence_refresh'].includes(replaced.mode)?'hold':'exclude');
    assert.equal(assess(candidate,f,replaced.optionId),'hold');
    assert.equal(f.reviewedExclusions[replaced.optionId].reAdjudication.supersedes,replaced.priorDecision.id);
    if(replaced.mode==='remove_permitted_product_proof'){
      const current=f.reviewedExclusions[replaced.optionId];
      assert.equal(current.kind,replaced.priorDecision.kind);
      assert.ok(current.ingredientIds.length>0 && current.ingredientIds.length<replaced.priorDecision.ingredientIds.length);
      assert.ok(current.ingredientIds.every(id=>replaced.priorDecision.ingredientIds.includes(id)));
    }else if(replaced.mode==='non_exhaustive_choice_hold'){
      verifyNonExhaustiveChoiceHold(replaced.priorDecision,f.reviewedExclusions[replaced.optionId]);
    }else if(replaced.mode==='possible_presence_refresh'){
      verifyPossiblePresenceRefresh(replaced.priorDecision,f.reviewedExclusions[replaced.optionId],patch.rowsChanged);
    }else assert.ok(replaced.priorDecision.ingredientSnapshot.every(i=>i.presence==='core'));
  }
  for(const decision of patch.decisions){
    const o=decision.optionId;
    assert.equal(assess(candidate,f,o),['core','required_any_of'].includes(decision.kind)?'exclude':'hold');
    for(const country of f.availableCountries) for(const scope of ['all','everyday']) for(const mode of ['strict','explore']){
      for(const combination of [[o],...options.filter(other=>other!==o).map(other=>[o,other])]){
        const p=pool(candidate,country,scope,mode,combination);assert.ok(!p.draw.has(f.id)&&!p.visible.has(f.id));
        checks.push({id:f.id,country,scope,mode,options:combination,inScope:p.inScope.has(f.id)});
      }
    }
  }
  const termsToCheck = [...new Set([...Object.keys(patch.rowsChanged),...patch.promotedExistingAssertions.map(i=>i.raw),...patch.rowsAdded.map(i=>i.raw),...patch.formerlyHiddenAssertionsShown.map(i=>i.raw)])];
  for(const name of termsToCheck){const i=f.ingredients.find(i=>i.raw===name);const detail=f.ingredientDetails.assertions.find(r=>r.id===i.id&&r.displayActive!==false);assert.equal(detail?.presence,i.presence);
    const ev=evaluateFood(f,{...DEFAULT_STATE,excludedTerms:[i.termId]},candidate);
    assert.ok(ev.status==='fail'||ev.excludedFromExploration);
    for(const country of f.availableCountries) assert.ok(!pool(candidate,country,'all','explore',[],[i.termId]).draw.has(f.id));
  }
}
const changedPairs=[];
let previousBlocked=0;
for(const f of candidate.foods)for(const o of options){
  const b=before.get(f.id)[o],a=assess(candidate,f,o);
  if(['exclude','hold'].includes(b)){previousBlocked++;assert.ok(['exclude','hold'].includes(a),`Re-exposure: ${f.id}/${o}`);}
  assert.notEqual(a,'pass');if(a!==b) changedPairs.push({id:f.id,option:o,before:b,after:a});
}
const closed = new Set();
for(const [id, review] of Object.entries(detailedReview)){
  const f=byId.get(id);
  assert.ok(f && review.nameEvidence && review.countryEvidence && review.limits);
  const displayed=f.ingredientDetails.assertions.filter(row=>row.displayActive!==false);
  assert.deepEqual(new Set(displayed.map(i=>i.raw)),new Set(Object.keys(review.assertions)));
  for(const item of displayed){const [src,rationale]=review.assertions[item.raw];assert.ok(review.foodSources.includes(src)&&sources[src]&&rationale);}
  const possible=review.possibleEvidence??{};
  const unknownOrigin=review.unknownOriginEvidence??{};
  const priorUnresolved=review.priorUnresolvedEvidence??{};
  const qualityHolds=review.qualityHoldEvidence??{};
  assert.deepEqual([...Object.keys(review.optionEvidence),...Object.keys(possible),...Object.keys(unknownOrigin),...Object.keys(priorUnresolved),...Object.keys(qualityHolds),...Object.keys(review.alternativeEvidence??{}),...review.notDocumented].sort(),[...options].sort());
  const qualityRecords=patches.find(p=>p.foodId===id)?.retainedQualityHolds??[];
  assert.deepEqual(qualityRecords.map(r=>r.optionId).sort(),Object.keys(qualityHolds).sort());
  for(const [option,raw] of Object.entries(qualityHolds)){
    const record=qualityRecords.find(r=>r.optionId===option),dec=f.reviewedExclusions[option];
    assert.deepEqual(dec,record.priorDecision,'Source-quality hold must not change');
    assert.equal(dec.kind,'unknown');assert.equal(dec.hold,true);assert.ok(validCorrection(f,dec));
    const item=displayed.find(i=>i.raw===raw),sourceKey=review.assertions[raw]?.[0],source=sources[sourceKey];
    assert.ok(item && source && source[2] && source[3] && source[4] && !isWiki(source[0]));
    assert.ok(record.sourceKeys.includes(sourceKey) && item.sourceUrls.includes(source[0]));
    assert.ok(f.ingredients.some(i=>i.id===item.id),'Corroborating institutional ingredient must reach runtime');
    assert.equal(before.get(id)[option],'hold');assert.equal(assess(candidate,f,option),'hold');
  }
  for(const [option,raw] of Object.entries(priorUnresolved)){
    const dec=f.reviewedExclusions[option];
    const original=liveById.get(id).reviewedExclusions?.[option];
    assert.ok(original && validCorrection(f,dec));
    assert.deepEqual(dec,original,'Prior unresolved decision must remain unchanged');
    assert.equal(dec.kind,'unknown');assert.equal(dec.hold,true);
    assert.deepEqual(dec.ingredientIds,[]);assert.deepEqual(dec.ingredientSnapshot,[]);
    const item=displayed.find(i=>i.raw===raw);
    assert.ok(item && review.assertions[raw]);
    const freshUrl=sources[review.assertions[raw][0]][0];
    assert.ok(isWiki(freshUrl) && item.sourceUrls.includes(freshUrl) && dec.evidenceUrls.includes(freshUrl));
    assert.equal(before.get(id)[option],'hold');assert.equal(assess(candidate,f,option),'hold');
  }
  for(const [option,declared] of Object.entries(unknownOrigin)){
    const dec=f.reviewedExclusions[option];
    assert.ok(dec.kind==='unknown' && dec.hold && validCorrection(f,dec));
    const proof=dec.documentedUnspecifiedOrigin??dec.ingredientSnapshot;
    const names=verifyUnknownWitnesses(declared,proof);
    // Keep the ingredient's collection provenance intact; the fresh, food-specific
    // reading is also cited on the decision when it corroborates an existing row.
    for(const [index,raw] of names.entries()){
      assert.ok(displayed.some(i=>i.raw===raw) && review.assertions[raw]);
      const freshOriginUrl=sources[review.assertions[raw][0]][0];
      assert.ok(proof[index].sourceUrls.includes(freshOriginUrl) || dec.evidenceUrls.includes(freshOriginUrl),`${id}/${option}: fresh origin evidence missing for ${raw}`);
    }
    assert.equal(assess(candidate,f,option),'hold');
  }
  for(const [option,names] of Object.entries(review.alternativeEvidence??{})){
    const dec=f.reviewedExclusions[option]; assert.ok(dec?.kind==='required_any_of' && validCorrection(f,dec));
    assert.deepEqual(names,dec.ingredientSnapshot.map(i=>i.raw));
    assert.equal(assess(candidate,f,option),'exclude');
  }
  for(const [option,raw] of Object.entries(possible)){
    if(!displayed.some(i=>i.raw===raw)){
      const decision=f.reviewedExclusions[option];
      const original=f.ingredients.find(i=>i.raw===raw && decision.ingredientIds.includes(i.id));
      assert.ok(original,`${id}/${option}: missing original evidence for ${raw}`);
      const replacements=displayed.filter(i=>i.replacesAssertionIds?.includes(original.id));
      assert.ok(replacements.length>0,`${id}/${option}: missing visible replacements for ${raw}`);
      for(const item of replacements){
        const [source]=review.assertions[item.raw];
        assert.ok(item.sourceUrls.includes(sources[source][0]));
        assert.ok(f.ingredients.some(i=>i.id===item.id));
      }
    }
    assert.equal(assess(candidate,f,option),'hold',`${id}/${option}: expected hold`);
  }
  for(const [option,raw] of Object.entries(review.optionEvidence)){
    if(!displayed.some(i=>i.raw===raw&&i.presence==='core')){
      // R41 can split the visible text while retaining an older mandatory
      // decision's aggregate witness. Preserve that decision, and require
      // every replacement to have a fresh reading and a runtime counterpart.
      const decision=f.reviewedExclusions[option];
      assert.ok(decision.kind==='core' && !decision.id.startsWith('R43_') && validCorrection(f,decision));
      const original=decision.ingredientSnapshot.find(i=>i.raw===raw&&i.presence==='core');
      assert.ok(original && !displayed.some(i=>i.raw===raw));
      const replacements=displayed.filter(i=>i.replacesAssertionIds?.includes(original.id));
      assert.ok(replacements.length>=2,`${id}/${option}: missing split mandatory witness`);
      for(const item of replacements){
        const [source]=review.assertions[item.raw];
        assert.ok(item.sourceUrls.includes(sources[source][0]) && original.sourceUrls.includes(sources[source][0]));
        assert.ok(f.ingredients.some(i=>i.id===item.id));
      }
    }
    assert.equal(assess(candidate,f,option),'exclude');
  }
  for(const option of review.notDocumented)assert.equal(assess(candidate,f,option),'unknown',`${id}/${option}: expected undocumented`);
  for(const country of f.availableCountries)for(const scope of ['all','everyday']){
    const active=scope==='all'||f.everydayCountries.includes(country);
    for(const option of options)for(const mode of ['strict','explore']){
      const p=pool(candidate,country,scope,mode,[option]);
      const expect=active&&mode==='explore'&&review.notDocumented.includes(option);
      assert.equal(p.inScope.has(id),active); assert.equal(p.visible.has(id),expect); assert.equal(p.draw.has(id),expect);
    }
  }
  closed.add(id);
}
const reviewsById=new Map(reviews.map(r=>[r.id,r]));
const ledger=candidate.foods.map(f=>{
  const original=liveById.get(f.id),r=reviewsById.get(f.id);
  const currentRows=original.ingredientDetails?.assertions.filter(i=>i.displayActive!==false)??original.ingredients;
  const q=previousQueue.find(c=>c.foodId===f.id);
  return {foodId:f.id,compositionId:f.compositionId,nameKo:f.nameKo,nameEn:f.nameEn,cultureCountries:f.countries,destinations:f.availableCountries,mealDestinations:f.everydayCountries,documentedScope:original.scope,...(r?.previousScope?{candidateDocumentedScope:f.scope}:{}),originalSources:original.sourceUrls,
    currentAssertions:currentRows.map(i=>({id:i.id,raw:i.raw,presence:i.presence,sources:i.sourceUrls})),
    ...(closed.has(f.id)?{candidateAssertions:f.ingredientDetails.assertions.filter(i=>i.displayActive!==false).map(i=>({id:i.id,raw:i.raw,presence:i.presence,sourceKey:detailedReview[f.id].assertions[i.raw][0],scopeNote:detailedReview[f.id].assertions[i.raw][1]}))}:{}),
    ...(r&&!closed.has(f.id)?{partialAddedAssertions:(r.add??[]).map(([raw,,presence,sourceKey,scopeNote])=>({raw,presence,sourceKey,scopeNote}))}:{}),
    previousFoodAdjudication:priorReviewed.has(f.id)?'42/adjudication.json':null,priorQueueCase:q?.caseId??null,
    reviewStatus:closed.has(f.id)?'recorded_scope_checked':r?'partial_source_review':'awaiting_full_review',newSourceKeys:r?.sources??[],newReviewScope:r?.scope??null,openIssue:r?.gap??null,
    recordedScopeReview:closed.has(f.id)?'complete_for_recorded_claims':'pending',completeRecipe:'unverified',detailedReview:detailedReview[f.id]??null,
    liveOptionResults:Object.fromEntries(options.map(o=>[o,assess(live,original,o)])),candidateOptionResults:Object.fromEntries(options.map(o=>[o,assess(candidate,f,o)])),candidatePools:memberships.get(f.id)};
});
assert.deepEqual(new Set(ledger.map(f=>f.foodId)),ids);
assert.ok(ledger.every(f=>f.candidatePools && f.destinations.every(code=>f.candidatePools[code]?.all)));
// The two first-day readings predate the per-food date field.
const reviewDate=Object.values(detailedReview).map(review=>review.readDate??'2026-11-13').sort().at(-1);
const validation={reviewDate,foods:ids.size,countries:live.countries.length,activeLiveAssertions:ledger.reduce((sum,f)=>sum+f.currentAssertions.length,0),optionPairs:ids.size*options.length,options,liveInputHashesChecked:Object.keys(manifest.inputs).length,foodsWithNewSourceReadings:reviews.length,partialReviews:reviews.length-closed.size,recordedScopeReviewsClosed:closed.size,remainingToFinish:ids.size-closed.size,remainingToStart:ledger.filter(f=>!reviewsById.has(f.foodId)).length,reviewedDecisions:patches.reduce((n,p)=>n+p.decisions.length,0),previousBlockedPreserved:previousBlocked,changedPairs,newBlocks:changedPairs.filter(x=>x.before==='unknown'&&['hold','exclude'].includes(x.after)).length,noFilterComparisons:noFilter.length,singleOptionCountryScopeModePools:live.countries.length*2*2*options.length,poolChecksIncludingCombinations:checks.length,inScopeChecksIncludingCombinations:checks.filter(c=>c.inScope).length,reviewInputs,baseline:'42 candidate for incremental change counts; live app for ledger original assertions and live option results',correctionsAppliedTo:'review copy only'};
const sourceRecords=Object.fromEntries(Object.entries(sources).map(([id,[url,language,section,readSummaryKo,authority,firstRead,lastRead]])=>{
  const historical=Object.hasOwn(firstSources,id);
  const readDate=firstRead??(historical?'2026-11-13':'2026-11-16');
  const reopenedOn16=historical&&Object.values(detailedReview).some(r=>r.readDate==='2026-11-16'&&r.foodSources.includes(id));
  const lastReadDate=lastRead??(reopenedOn16?'2026-11-16':readDate);
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(readDate)&&readDate<=lastReadDate&&lastReadDate<=reviewDate, id+' '+readDate+' '+lastReadDate+' '+reviewDate);
  return [id,{url,language,section,readSummaryKo,readDate,lastReadDate,authority:authority??'Wikipedia contributors'}];
}));
await save('sources.json',sourceRecords);
const verified = ledger.filter(f=>closed.has(f.foodId));
const number = n=>n.toLocaleString('en-US');
const humanReport = [
  '# 음식별 원문 검수 대장','',validation.reviewDate+' 기준. 수록 '+number(ids.size)+'개 중 '+number(verified.length)+'개('+((verified.length/ids.size)*100).toFixed(2)+'%)의 기록된 조리형을 검수했다. 부분 검수 '+number(validation.partialReviews)+'개, 미착수 '+number(validation.remainingToStart)+'개, 완료까지 '+number(validation.remainingToFinish)+'개가 남았다.','',
  '음식별로 출처에서 확인한 조리 범위, 9개 식이 조건의 판정과 실제 추첨 결과를 대조했다. 식당별 배합은 미확인이다. 조건 번호와 재료별 판독 근거는 [상세 기록](food-register.json), 기존 교정본과의 비교는 [검증 결과](validation.json)에 있다.','',
  '| 음식 | 목적지 | 검수한 조리 범위 | 원문 |','|---|---|---|---|',
  ...verified.map(f=>{const links=f.newSourceKeys.map((key,i)=>'['+(i+1)+']('+sources[key][0]+')');return '| '+f.nameKo+' ('+f.nameEn+') | '+f.destinations.join(' · ')+' | '+f.newReviewScope.replaceAll('|',' / ')+' | '+links.join(' · ')+' |';}),
  '','## 부분 검수','',
  ...ledger.filter(f=>f.reviewStatus==='partial_source_review').map(f=>'- **'+f.nameEn+'** '+f.openIssue+' '+f.newSourceKeys.map((key,i)=>'['+(i+1)+']('+sources[key][0]+')').join(' · ')),''
];
await fs.writeFile(path.join(out,'verified-foods.md'),humanReport.join('\n'));
await save('priority-corrections.json',patches);await save('food-register.json',ledger);await save('validation.json',validation);
console.log(JSON.stringify({...validation,changedPairs:changedPairs.length}));
