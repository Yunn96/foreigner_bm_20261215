import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {getPool, getDrawCandidates, pickFood, DEFAULT_STATE} from '../src/engine.js';
import {createShuffleFrames} from '../src/shuffle.js';
const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json',import.meta.url),'utf8'));

test('every Taiwanese candidate, including positions beyond eight, is reachable in the actual draw',()=>{
  const pool = getPool(catalog,{...DEFAULT_STATE,country:'TW'});
  assert.equal(pool.visible.length,catalog.countries.find(c=>c.code==='TW').count);
  assert.ok(pool.visible.length > 8);
  const families = new Map();
  for (const food of pool.visible) {
    const key = food.familyId || food.id;
    if (!families.has(key)) families.set(key,[]);
    families.get(key).push(food);
  }
  const reached = new Set();
  const groups = [...families.values()];
  groups.forEach((members,groupIndex)=>members.forEach((food,memberIndex)=>{
    const values = [(groupIndex+.5)/groups.length,(memberIndex+.5)/members.length];
    const picked = pickFood(pool,{random:()=>values.shift()});
    assert.equal(picked.id,food.id);
    reached.add(picked.id);
  }));
  assert.deepEqual(reached,new Set(pool.visible.map(f=>f.id)));
});

test('the displayed draw pool shares repeat avoidance, empty and single candidate behavior',()=>{
  const pool = getPool(catalog,{...DEFAULT_STATE,country:'TW'});
  const last = pool.visible.at(-1);
  const candidates = getDrawCandidates(pool,{lastId:last.id});
  assert.equal(candidates.length,pool.visible.length-1);
  assert.ok(!candidates.some(f=>f.id===last.id));
  assert.equal(pool.visible.length,catalog.countries.find(c=>c.code==='TW').count);
  assert.deepEqual(getDrawCandidates([last],{lastId:last.id}),[last]);
  assert.deepEqual(getDrawCandidates([]),[]);
  assert.equal(getDrawCandidates(pool,{lastId:'not-in-country'}).length,pool.visible.length);
});

test('shuffle animation includes the entire candidate pool and ends on the engine-selected food',()=>{
  const pool = getPool(catalog,{...DEFAULT_STATE,country:'TW'});
  const candidates = getDrawCandidates(pool,{lastId:pool.visible[0].id});
  const before = candidates.map(f=>f.id);
  const winner = candidates.at(-1);
  const frames = createShuffleFrames(candidates,winner,{random:()=>.7});
  assert.deepEqual(new Set(frames.slice(0,candidates.length).map(f=>f.id)),new Set(before));
  assert.equal(frames.at(-1).id,winner.id);
  assert.ok(frames.every(f=>before.includes(f.id)));
  assert.deepEqual(candidates.map(f=>f.id),before);
  assert.deepEqual(createShuffleFrames([],null),[]);
  assert.deepEqual(createShuffleFrames(candidates,{id:'outside'}),[]);
  assert.deepEqual(createShuffleFrames([winner],winner),[winner]);
});
