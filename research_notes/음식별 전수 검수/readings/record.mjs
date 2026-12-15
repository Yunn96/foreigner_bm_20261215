import assert from 'node:assert/strict';
// Only explicit, food-specific source readings enter this adapter.
export function verifyUnknownWitnesses(declared, proof){
  const names=Array.isArray(declared)?declared:[declared];
  assert.ok(names.length && names.every(n=>typeof n==='string' && n.length));
  assert.equal(new Set(names).size,names.length);
  assert.deepEqual(proof.map(i=>i.raw),names,'All unresolved witnesses must be retained in order');
  return names;
}
export const animal='E001 E002 E003 E004';
export const land=animal+' E005';
export const wiki=(title,section,summary,language='en')=>[`https://${language}.wikipedia.org/wiki/${encodeURIComponent(title)}`,language,section,summary];
export function makeFood({id,name,scope,country,limits,groups,predicates,unknown,readDate='2026-11-16',refs=[],presence={},promote=[],showExisting=[],sourceKeys=[],reAdjudications={},requiredAlternatives=[],retireAssertions=[],retainedQualityHolds={},labelRevisions=[]}){
  const assertions={},add=[],decisions=[],optionEvidence={},possibleEvidence={},alternativeEvidence={},unknownOriginEvidence={},priorUnresolvedEvidence={},qualityHoldEvidence={};
  for(const [source,locator,items] of groups){
    for(const item of items){
      const raw=typeof item==='string'?item:item[0];
      if(Object.hasOwn(assertions,raw)) throw Error('Repeated reading '+id+'/'+raw);
      assertions[raw]=[source,locator];
      if(typeof item!=='string')add.push([...item,source,locator]);
    }
  }
  for(const [codes,kind,...names] of predicates){
    for(const code of codes.split(' ')){
      if(kind==='retained_quality_hold'){
        if(names.length!==1 || !retainedQualityHolds[code]) throw Error('Missing quality-hold corroboration '+id+'/'+code);
        qualityHoldEvidence[code]=names[0];
        continue;
      }
      if(kind==='prior_unresolved'){
        if(names.length!==1) throw Error('Missing fresh scope evidence '+id+'/'+code);
        priorUnresolvedEvidence[code]=names[0];
        continue;
      }
      decisions.push([code,kind,...names]);
      if(kind==='core') optionEvidence[code]=names[0];
      else if(kind==='required_any_of') alternativeEvidence[code]=names;
      else if(kind==='possible') possibleEvidence[code]=names[0];
      else if(kind==='unknown') unknownOriginEvidence[code]=names.length===1?names[0]:names;
      else throw Error('Unexpected claim '+kind);
    }
  }
  const sources=[...new Set([...groups.map(([src])=>src),...refs,...sourceKeys])];
  const review={id,name,scope,sources,add,decisions,presence,promote,showExisting,reAdjudications,requiredAlternatives,retireAssertions,retainedQualityHolds,labelRevisions,priorities:['full_catalog_read'],gap:limits};
  const detail={readDate,nameEvidence:scope,countryEvidence:country,limits,assertions,foodSources:sources,optionEvidence,possibleEvidence,alternativeEvidence,notDocumented:unknown.split(' ').filter(Boolean)};
  if(Object.keys(unknownOriginEvidence).length) detail.unknownOriginEvidence=unknownOriginEvidence;
  if(Object.keys(priorUnresolvedEvidence).length) detail.priorUnresolvedEvidence=priorUnresolvedEvidence;
  if(Object.keys(qualityHoldEvidence).length) detail.qualityHoldEvidence=qualityHoldEvidence;
  return {review,detail};
}
export const additions=(presence,pairs)=>pairs.map(([raw,ko])=>[raw,ko,presence]);

// An explicit scope clarification may weaken a mandatory ingredient while its
// existing possible-conflict hold stays unchanged. Nothing else may drift.
export function verifyPossiblePresenceRefresh(previous,current,declaredPresence){
  assert.equal(previous.kind,'possible'); assert.equal(current.kind,'possible');
  assert.deepEqual(current.ingredientIds,previous.ingredientIds);
  assert.equal(current.ingredientSnapshot.length,previous.ingredientSnapshot.length);
  let changes=0;
  for(let n=0;n<previous.ingredientSnapshot.length;n++){
    const before=previous.ingredientSnapshot[n],after=current.ingredientSnapshot[n];
    const {presence:oldPresence,...oldFields}=before;
    const {presence:newPresence,...newFields}=after;
    assert.deepEqual(newFields,oldFields);
    if(oldPresence!==newPresence){
      assert.equal(oldPresence,'core');
      assert.ok(['typical','optional','variant_only'].includes(newPresence));
      assert.equal(declaredPresence[before.raw],newPresence);
      changes++;
    }
  }
  assert.ok(changes>0);
  return changes;
}

// A newly documented preparation can invalidate an exhaustive protein choice.
// Preserve every old witness and its snapshot, but withdraw the exhaustive claim.
export function verifyNonExhaustiveChoiceHold(previous,current){
  assert.equal(previous.kind,'required_any_of');
  assert.equal(previous.choiceGroup?.required,true);
  assert.equal(previous.choiceGroup?.exhaustive,true);
  assert.equal(current.kind,'possible');
  assert.ok(previous.ingredientIds.length>=2);
  assert.deepEqual(current.ingredientIds,previous.ingredientIds);
  assert.deepEqual(current.ingredientSnapshot,previous.ingredientSnapshot);
  assert.ok(!current.choiceGroup);
}

// Keep each source section and its ingredient names together in the reading.
export function ingredientGroup(source, section, existing, added=[], presence='variant_only'){
  return [source,section,[...existing,...additions(presence,added)]];
}
