import test from 'node:test';
import assert from 'node:assert/strict';
import { applyMealScope } from '../src/catalog.js';
import { DEFAULT_STATE, getPool, sanitizeState } from '../src/engine.js';

const food = id => ({ id, familyId: id, countries: ['KR'], identityStatus: 'supported', ingredients: [], evaluations: {}, categories: [], localNames: [], nameEn: id });
const base = () => ({ countries: [{ code: 'KR' }], foods: [food('meal'), food('traditional')], terms: [], options: [], profiles: [], meta: {} });
const review = (foodId, country = 'KR', include = true) => ({ foodId, country, include, tier: include ? 'everyday_meal' : 'usage_unverified', mealRoles: ['lunch'], usageEvidence: include ? [{ evidenceType: 'explicit_common', url: 'https://en.wikipedia.org/wiki/Test' }] : [] });
const overlay = () => ({ schemaVersion: 1, reviews: [review('meal'), review('traditional', 'KR', false)], foods: [], terms: [], countries: [], countryAssociationAdditions: [] });

test('default meal scope preserves the complete baseline and does not fall back to traditional foods', () => {
  const original = base(), snapshot = structuredClone(original);
  const data = applyMealScope(original, overlay());
  assert.deepEqual(original, snapshot);
  assert.equal(data.foods.length, 2);
  assert.deepEqual(getPool(data, DEFAULT_STATE).visible.map(f => f.id), ['meal']);
  assert.equal(getPool(data, { ...DEFAULT_STATE, foodScope: 'all' }).visible.length, 2);
  assert.equal(data.countries[0].everydayCount, 1);
  assert.equal(data.countries[0].count, 2);
  const empty = overlay(); empty.reviews[0] = review('meal', 'KR', false);
  assert.equal(getPool(applyMealScope(original, empty), DEFAULT_STATE).visible.length, 0);
});

test('usage eligibility is per country; sharing a food does not propagate local popularity', () => {
  const layer = overlay(); layer.countries = [{ code: 'GB' }];
  layer.countryAssociationAdditions = [{ foodId: 'meal', country: 'GB' }];
  layer.reviews.push(review('meal', 'GB', false));
  const data = applyMealScope(base(), layer);
  assert.equal(getPool(data, { ...DEFAULT_STATE, country: 'GB' }).visible.length, 0);
  assert.equal(getPool(data, { ...DEFAULT_STATE, country: 'GB', foodScope: 'all' }).visible.length, 1);
  assert.equal(sanitizeState({ country: 'GB' }, data).foodScope, 'everyday');
  assert.equal(sanitizeState({ foodScope: 'unexpected' }, data).foodScope, 'everyday');
  assert.equal(sanitizeState({ foodScope: 'all', mealScopeVersion: 0 }, data).foodScope, 'everyday');
  assert.equal(sanitizeState({ foodScope: 'all', mealScopeVersion: 1 }, data).foodScope, 'all');
});

test('overlay cannot resurrect held foods, invent links or promote tradition-only evidence', () => {
  const held = overlay(); held.reviews.push(review('held'));
  assert.throws(() => applyMealScope(base(), held), /held food/);
  const wrongCountry = overlay(); wrongCountry.reviews.push(review('meal', 'JP'));
  assert.throws(() => applyMealScope(base(), wrongCountry), /country association/);
  const tradition = overlay(); tradition.reviews[0].usageEvidence[0].evidenceType = 'traditional_only';
  assert.throws(() => applyMealScope(base(), tradition), /explicit usage/);
  const duplicate = overlay(); duplicate.reviews.push(review('meal'));
  assert.throws(() => applyMealScope(base(), duplicate), /Duplicate country meal/);
});

test('regional familiar meals require an explicit locality and do not alter dietary findings', () => {
  const layer = overlay();
  layer.reviews[0].usageEvidence[0].evidenceType = 'regional_familiar';
  assert.throws(() => applyMealScope(base(), layer), /locality/);
  layer.reviews[0].region = 'Documented local region';
  const data = applyMealScope(base(), layer);
  assert.equal(getPool(data, DEFAULT_STATE).visible.length, 1);
  assert.deepEqual(data.foods[0].evaluations, {});
});

test('contextual meal inclusion requires both meal role and familiarity grounds', () => {
  const layer = overlay();
  layer.reviews[0].usageEvidence[0].evidenceType = 'contextual_common';
  assert.throws(() => applyMealScope(base(), layer), /meal role and familiarity/);
  layer.reviews[0].mealRoleBasisKo = '문서의 식사 구성 설명';
  assert.throws(() => applyMealScope(base(), layer), /meal role and familiarity/);
  layer.reviews[0].familiarityBasisKo = '문서의 현지 식당 이용 설명';
  const data = applyMealScope(base(), layer);
  assert.equal(getPool(data, DEFAULT_STATE).visible.length, 1);
  assert.deepEqual(data.foods[0].evaluations, {});
});
