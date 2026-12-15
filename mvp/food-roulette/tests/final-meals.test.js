import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope } from '../src/catalog.js';
import { DEFAULT_STATE, getPool, evaluateFood } from '../src/engine.js';
import { profileMatchesPolicy } from '../src/policy.js';

const root = new URL('../../../', import.meta.url);
const read = async file => JSON.parse(await readFile(new URL(`../public/data/${file}`, import.meta.url)));
const base = await read('catalog.json');
const fifth = await read('meal-scope.json');
const final = await read('meal-scope-final.json');
const data = applyMealScope(base, final);

test('final meal research preserves all fifth-sample compositions and dietary findings', () => {
  for (const food of fifth.foods) {
    assert.deepEqual(final.foods.find(f => f.id === food.id), food, food.id);
  }
  assert.deepEqual(final.countries, fifth.countries);
  assert.equal(final.meta.countryCount, 83);
  assert.equal(final.meta.finalAddedFoodCount, final.foods.length - fifth.foods.length);
  assert.equal(final.meta.liveFoodCount, data.foods.length);
  for (const held of base.meta.heldFoods) assert.ok(!data.foods.some(f => f.id === held.id));
});

test('reclassified meals preserve previous decisions and point to directly read usage sources', () => {
  const sources = new Map(final.sources.map(s => [s.id, s]));
  const prior = new Map(fifth.reviews.map(r => [`${r.foodId}/${r.country}`, r]));
  for (const revision of final.reviewRevisions) {
    const { current, previous } = revision;
    assert.ok(['everyday_meal', 'usage_unverified', 'snack_dessert_breakfast', 'side_or_component', 'regional_specialty'].includes(current.tier));
    assert.deepEqual(previous, prior.get(`${current.foodId}/${current.country}`));
    assert.equal(current.previousInclude, previous.include);
    assert.equal(current.previousTier, previous.tier);
    for (const evidence of current.usageEvidence) {
      const source = sources.get(evidence.sourceId);
      assert.equal(source?.status, 'read');
      assert.equal(source.url, evidence.url);
    }
    if (current.include) {
      assert.equal(current.tier, 'everyday_meal');
      assert.ok(current.mealRoles.length);
      assert.ok(current.usageEvidence.some(e => ['explicit_common', 'explicit_popular', 'staple'].includes(e.evidenceType)));
    }
  }
  assert.equal(final.meta.finalPromotedAssociationCount, final.reviewRevisions.filter(r => !r.previous.include && r.current.include).length);
  assert.equal(final.meta.finalDemotedAssociationCount, final.reviewRevisions.filter(r => r.previous.include && !r.current.include).length);
});

test('all 83 countries use their revised meal scope without losing full-collection candidates', () => {
  for (const country of data.countries) {
    const state = { ...DEFAULT_STATE, country: country.code };
    const all = getPool(data, { ...state, foodScope: 'all' }).visible;
    const meals = getPool(data, state).visible;
    const metadata = final.meta.countryCounts.find(c => c.code === country.code);
    assert.equal(all.length, metadata.all);
    assert.equal(meals.length, metadata.everyday);
    assert.ok(all.every(food => food.mealReviews[country.code]));
    const pending = all.filter(food => food.mealReviews[country.code].tier === 'usage_unverified');
    const other = all.filter(food => !food.mealReviews[country.code].include && food.mealReviews[country.code].tier !== 'usage_unverified');
    assert.equal(all.length, meals.length + pending.length + other.length);
    assert.equal(getPool(data, { ...state, selectedOptions: ['E001'] }).visible.length, 0);
  }
  for (const name of ['대추곰', '은어죽']) {
    assert.ok(getPool(data, { ...DEFAULT_STATE, foodScope: 'all' }).visible.some(f => f.nameKo === name));
    assert.ok(!getPool(data, DEFAULT_STATE).visible.some(f => f.nameKo === name));
  }
});

test('final additions retain exact ingredient terms and only supported negative dietary findings', () => {
  const terms = new Map(data.terms.map(t => [t.id, t]));
  const oldIds = new Set(fifth.foods.map(f => f.id));
  for (const food of final.foods.filter(f => !oldIds.has(f.id))) {
    for (const item of food.ingredients) {
      assert.equal(terms.get(item.termId)?.raw, item.raw);
      assert.equal(terms.get(item.termId)?.language, item.language);
    }
    for (const [option, finding] of Object.entries(food.evaluations)) {
      assert.equal(finding.result, 'FALSE');
      assert.ok(profileMatchesPolicy(data.profiles.find(p => p.id === finding.profileId), option));
      assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data).status, 'fail');
    }
  }
  assert.equal(final.meta.positiveCount, 0);
});

test('final package hashes cover preserved fifth research and the final research delta', async () => {
  assert.ok(final.meta.inputSha256['mvp/food-roulette/public/data/meal-scope.json']);
  for (const [path, hash] of Object.entries(final.meta.inputSha256)) {
    assert.equal(createHash('sha256').update(await readFile(new URL(path, root))).digest('hex'), hash, path);
  }
});
