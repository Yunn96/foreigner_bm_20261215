import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { indexFoodArt } from '../src/food-art.js';
const entry = {id:'WP_D001',url:'/public/illustrations/warm-paper-v1/WP_D001.png',sha256:'a'.repeat(64),width:1280,height:1280,visualReview:'passed'};
const document = rows => ({schemaVersion:1,style:'warm-paper-v1',foods:rows});
test('art links accept only reviewed assets for the exact known food and never change food data', () => {
  const foods=[{id:'WP_D001',ingredients:['original']}],before=structuredClone(foods);
  assert.equal(indexFoodArt(document([entry]),foods).size,1);
  for(const row of [{...entry,id:'WP_unknown'},{...entry,url:'https://example.com/image.png'},{...entry,url:'/public/illustrations/warm-paper-v1/WP_D002.png'},{...entry,visualReview:'pending'}]) assert.equal(indexFoodArt(document([row]),foods).size,0);
  assert.equal(indexFoodArt(document([entry,entry]),foods).size,0);
  assert.equal(indexFoodArt(null,foods).size,0);
  assert.deepEqual(foods,before);
});
test('every published art asset exists and matches its registered PNG hash', () => {
  const doc=JSON.parse(fs.readFileSync(new URL('../public/data/food-art.json',import.meta.url)));
  assert.equal(new Set(doc.foods.map(f=>f.id)).size,doc.foods.length);
  for(const row of doc.foods){
    const bytes=fs.readFileSync(new URL('..'+row.url,import.meta.url));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256);
    assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  }
});
