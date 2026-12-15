import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanCards, recommendationKey, setCards} from '../src/recommendations.js';
import {foodShareUrl} from '../src/food-share.js';

test('saved recipes, destinations and unresolved entries remain independent', () => {
  const card = {id:'sushi', country:'JP', recipe:'cucumber', query:'Cucumber hosomaki'};
  const generic = {id:'sushi', country:'JP', check:true};
  const other = {...card,country:'KR', mapLanguage:'local'};
  const records = cleanCards([card,generic,other,card,{id:'missing'}],['sushi','older'],200);
  assert.deepEqual(records,[card,generic,other,{id:'older'}]);
  const state = {};
  setCards(state,'saved',records.filter(item=>recommendationKey(item)!==recommendationKey(generic)));
  assert.deepEqual(state.saved,['sushi','older']);
  assert.deepEqual(cleanCards(state.savedCards,state.saved,200),[card,other,{id:'older'}]);
  const link = new URL(foodShareUrl('https://example.org/saved.html',other.id,other.country,other.recipe,false,other.mapLanguage));
  assert.equal(link.searchParams.get('map'),'local');
  assert.equal(link.searchParams.get('recipe'),'cucumber');
});

test('ID-only bookmarks survive migration and limits apply to individual cards', () => {
  const cards = [{id:'a',country:'JP'}, {id:'a',country:'KR'}];
  assert.deepEqual(cleanCards(undefined,['a','b'],200),[{id:'a'},{id:'b'}]);
  assert.deepEqual(cleanCards(cards,['a','b'],2),cards);
});
