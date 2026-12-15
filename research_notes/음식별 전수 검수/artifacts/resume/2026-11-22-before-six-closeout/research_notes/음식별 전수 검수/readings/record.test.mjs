import test from 'node:test';
import assert from 'node:assert/strict';
import {verifyUnknownWitnesses,verifyPossiblePresenceRefresh,verifyNonExhaustiveChoiceHold,makeFood} from './record.mjs';

test('withdraw an exhaustive choice without losing or rewriting its witnesses',()=>{
  const old={kind:'required_any_of',ingredientIds:['fish','chicken'],ingredientSnapshot:[{id:'fish',raw:'fish',presence:'core'},{id:'chicken',raw:'chicken',presence:'core'}],choiceGroup:{required:true,exhaustive:true}};
  const next={...structuredClone(old),kind:'possible'};delete next.choiceGroup;
  verifyNonExhaustiveChoiceHold(old,next);
  for(const mutate of [c=>c.kind='core',c=>c.ingredientIds.pop(),c=>c.ingredientSnapshot[0].presence='variant_only',c=>c.ingredientSnapshot[1].raw='lobster',c=>c.choiceGroup={required:true,exhaustive:true}]){
    const bad=structuredClone(next);mutate(bad);assert.throws(()=>verifyNonExhaustiveChoiceHold(old,bad));
  }
  assert.throws(()=>verifyNonExhaustiveChoiceHold({...old,kind:'possible'},next));
});

test('possible hold refresh allows only declared core-to-variant presence changes',()=>{
  const previous={kind:'possible',ingredientIds:['one'],ingredientSnapshot:[{id:'one',raw:'meat',presence:'core',sourceUrls:['https://en.wikipedia.org/wiki/Meat']}]};
  const current=structuredClone(previous); current.ingredientSnapshot[0].presence='variant_only';
  assert.equal(verifyPossiblePresenceRefresh(previous,current,{meat:'variant_only'}),1);
  for(const mutate of [c=>c.kind='core',c=>c.ingredientIds=['other'],c=>c.ingredientSnapshot[0].raw='fish',c=>c.ingredientSnapshot[0].sourceUrls=[],c=>c.ingredientSnapshot[0].presence='core']){
    const bad=structuredClone(current);mutate(bad);assert.throws(()=>verifyPossiblePresenceRefresh(previous,bad,{meat:'variant_only'}));
  }
  assert.throws(()=>verifyPossiblePresenceRefresh(previous,current,{}));
});

test('retained composite uncertainty requires every original witness',()=>{
  const proof=[{raw:'pizza'},{raw:'spaghetti'}];
  assert.deepEqual(verifyUnknownWitnesses(['pizza','spaghetti'],proof),['pizza','spaghetti']);
  for(const names of [['pizza'],['spaghetti'],['pizza','sauce'],['spaghetti','pizza'],['pizza','spaghetti','sauce']]){
    assert.throws(()=>verifyUnknownWitnesses(names,proof));
  }
  assert.throws(()=>verifyUnknownWitnesses(['pizza','pizza'],[{raw:'pizza'},{raw:'pizza'}]));
  assert.deepEqual(verifyUnknownWitnesses('stock',[{raw:'stock'}]),['stock']);
});

test('reading adapter does not discard the second unresolved component',()=>{
  const item=makeFood({id:'composite',name:'composite',scope:'named preparation',country:'source',limits:'partial composition',groups:[['source','named section',['pizza','spaghetti']]],predicates:[['P001','unknown','pizza','spaghetti']],unknown:''});
  assert.deepEqual(item.detail.unknownOriginEvidence.P001,['pizza','spaghetti']);
  assert.deepEqual(item.review.decisions,[['P001','unknown','pizza','spaghetti']]);
});
