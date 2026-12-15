import test from 'node:test';
import assert from 'node:assert/strict';
import { sourceLinkItems } from '../src/sources.js';

const url = 'https://tourism.example/food/local-meals';
const source = { url, status: 'read', sourcePurpose: 'meal_usage_only', publisher: 'Regional tourism board', title: 'Local meals' };
const settings = { mealUsage: true, sources: [source], approvedHosts: ['tourism.example'] };

test('food and ingredient citations remain Wikipedia-only', () => {
  const wikipedia = 'https://en.wikipedia.org/wiki/Food_culture';
  assert.deepEqual(sourceLinkItems([wikipedia, wikipedia, url, 'http://en.wikipedia.org/wiki/Food', 'https://en.wikipedia.org.evil.test/wiki/Food', 'javascript:alert(1)']), [
    { url: wikipedia, label: 'Food culture', kind: 'food_reference' },
  ]);
  assert.deepEqual(sourceLinkItems([url], { ...settings, mealUsage: false }), []);
});

test('supplementary usage links require a reviewed exact URL and an approved publisher host', () => {
  assert.equal(sourceLinkItems([url], settings)[0].kind, 'meal_usage');
  assert.deepEqual(sourceLinkItems([`${url}/unreviewed`], settings), []);
  assert.deepEqual(sourceLinkItems([url], { ...settings, approvedHosts: [] }), []);
  assert.deepEqual(sourceLinkItems([url], { ...settings, sources: [{ ...source, status: 'existence_only' }] }), []);
  assert.deepEqual(sourceLinkItems([url], { ...settings, sources: [{ ...source, sourcePurpose: 'ingredients' }] }), []);
});
