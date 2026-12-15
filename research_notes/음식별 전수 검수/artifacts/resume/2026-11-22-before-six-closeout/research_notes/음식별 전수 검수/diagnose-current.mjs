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
        dec.reasonKo=review.scope+'의 기관 자료에 '+rows.map(i=>i.nameKo).join('· ')+' 사용이 기록되어 탐색에서 보류합니다.';
        dec.reasonEn='The institutional source documents the use of '+names.join(', ')+'. Withheld for the documented possible conflict within that source scope.';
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

for(const [id,r] of Object.entries(detailedReview)){const f=byId.get(id);for(const o of r.notDocumented){const a=assess(candidate,f,o);if(a!=='unknown')console.log(JSON.stringify({id,option:o,actual:a}));}}
await fs.writeFile('/tmp/food-audit-diagnostic-candidate.json',JSON.stringify(candidate.foods));
