import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanObservances,instant,observance,religionContext} from '../src/religion.js';
import {DEFAULT_STATE,getPool,pickFood,evaluateFood} from '../src/engine.js';
import {applyRecipeSuitability} from '../src/recipe-suitability.js';

const window={country:'KR',choice:'window',offset:'+09:00',start:'2026-12-01T17:30',end:'2026-12-01T19:00'};
const state=(id,entry=window)=>({...DEFAULT_STATE,country:'KR',selectedOptions:[id],observances:{[id]:entry}});
test('Personal intervals include the start and exclude the end in the supplied zone',()=>{
  const s=state('R002');
  assert.equal(observance(s,'R002',Date.parse('2026-12-01T08:29Z')).hold,'early');
  assert.equal(observance(s,'R002',Date.parse('2026-12-01T08:30Z')).rule,'window');
  assert.equal(observance(s,'R002',Date.parse('2026-12-01T10:00Z')).hold,'ended');
  for(const [local,offset] of [['2026-02-30T10:00','+05:45'],['2026-12-01T24:00','+09:00'],[window.start,'+14:15']])assert.ok(Number.isNaN(instant(local,offset)));
  assert.equal(instant(window.start,'+05:45'),Date.parse('2026-12-01T11:45Z'));
  assert.equal(observance(state('R009',{...window,end:'2026-12-03T17:30'}),'R009').hold,'interval');
  assert.equal(observance(state('R012',{...window,choice:'plan'}),'R012').rule,'plan');
});
test('Travel destination, deselection and invalid choices cannot inherit observances',()=>{
  assert.deepEqual(cleanObservances({R002:window},['R002'],'JP'),{});
  assert.deepEqual(cleanObservances({R002:window},[],'KR'),{});
  assert.equal(cleanObservances({R002:{...window,choice:'other'}},['R002'],'KR').R002.choice,'');
});
test('Certificates require the right country, dates, scheme and jointly documented criteria',()=>{
  const s={...DEFAULT_STATE,country:'US',selectedOptions:['R003']};
  const now=Date.parse('2026-12-04T00:00Z');
  assert.equal(religionContext(s,now).venues[0].address.startsWith('9149'),true);
  assert.equal(religionContext(s,Date.parse('2027-01-01T06:00Z')).hold,'cert');
  assert.equal(religionContext({...s,country:'CA'},now).hold,'cert');
  assert.equal(religionContext({...s,selectedOptions:['R004']},now).hold,'cert');
  assert.equal(religionContext({...s,selectedOptions:['R003','P001']},now).hold,'combined');
  assert.equal(religionContext({...s,selectedOptions:['R001','R003']},now).hold,'combined');
});
const food={id:'one',compositionId:'c',countries:['KR'],identityStatus:'supported',ingredients:[]};
const db={foods:[food],countries:[{code:'KR'}],options:['R008','R015','R004','R002','R016','P001','R010'].map(id=>({id})),terms:[]};
const recipe=(id,tags,parts)=>({id,foodId:'one',compositionId:'c',countries:['KR'],labelKo:id,labelEn:id,
 publisher:'Fixture',locator:'recipe',methodKo:'방법',methodEn:'method',url:'https://example.org/recipe',passageHash:'1'.repeat(64),parts,hold:[],observanceTags:tags});
applyRecipeSuitability(db,{schemaVersion:1,recipes:[recipe('one-plant',['plant'],[{name:'corn',type:'plant'}]),recipe('two-tea',['tea'],[{name:'egg',type:'egg'}])]});
test('Multiple ingredient rules need a single preparation; exploration cannot bypass this',()=>{
  const s=state('R008',{country:'KR',choice:'plant'});
  assert.equal(getPool(db,s).eligible[0].id,'one');
  const both={...s,selectedOptions:['R008','R015'],mode:'explore'};
  assert.equal(pickFood(getPool(db,both)),null);
  assert.equal(getPool(db,{...both,selectedOptions:['R015']}).eligible[0].id,'one');
  assert.equal(getPool(db,{...both,selectedOptions:['R004']}).unknown.length,0);
  const raw={...state('R016'),selectedOptions:['R016'],observances:{}};
  assert.equal(getPool(db,{...raw,mode:'explore'}).visible.length,0);
});
test('Planning gives ordinary discovery without claiming venue or recipe suitability',()=>{
 const plan=state('R002',{country:'KR',choice:'plan'});
 const v=evaluateFood(food,plan,db);
 assert.equal(v.status,'unfiltered');assert.equal(v.timingOnly,true);
 assert.equal(v.venueSuitability,'UNKNOWN');
 assert.equal(pickFood(getPool(db,plan)).id,'one');
});
