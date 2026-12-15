import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope } from '../src/catalog.js';
import { DEFAULT_STATE, evaluateFood, getPool, getDrawCandidates, buildMapsUrl } from '../src/engine.js';
import { profileMatchesPolicy } from '../src/policy.js';

const root = new URL('../../../', import.meta.url);
const base = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
const overlay = JSON.parse(await readFile(new URL('../public/data/meal-scope.json', import.meta.url)));
const data = applyMealScope(base, overlay);

test('fifth review preserves every original food composition, ingredient and verdict', () => {
  for (const original of base.foods) {
    const food = data.foods.find(f => f.id === original.id);
    assert.ok(food);
    for (const [key, value] of Object.entries(original)) {
      if (key === 'countries') assert.ok(value.every(code => food.countries.includes(code)));
      else assert.deepEqual(food[key], value, `${original.id}/${key}`);
    }
  }
  for (const held of base.meta.heldFoods) assert.ok(!data.foods.some(f => f.id === held.id));
  assert.equal(data.foods.length, overlay.meta.liveFoodCount);
  assert.equal(data.countries.length, overlay.meta.countryCount);
  assert.equal(new Set(data.foods.map(f => f.id)).size, data.foods.length);
});

test('all country counters, daily scope and draw candidates derive from the same complete collection', () => {
  for (const country of data.countries) {
    const state = { ...DEFAULT_STATE, country: country.code };
    const meals = getPool(data, state), all = getPool(data, { ...state, foodScope: 'all' });
    assert.equal(meals.visible.length, country.everydayCount, country.code);
    assert.equal(all.visible.length, country.count, country.code);
    assert.equal(getDrawCandidates(all).length, country.count);
    const expected = overlay.meta.countryCounts.find(c => c.code === country.code);
    assert.equal(expected.everyday, country.everydayCount);
    assert.equal(expected.all, country.count);
    assert.ok(country.count > 0);
  }
  assert.ok(data.countries.some(c => c.code === 'SG'));
  assert.ok(data.countries.some(c => c.code === 'GB'));
  assert.ok(data.countries.some(c => c.code === 'CA'));
});

test('Korean meals include samgyeopsal and retain obscure traditional foods only in the full collection', () => {
  const meals = getPool(data, DEFAULT_STATE).visible;
  const all = getPool(data, { ...DEFAULT_STATE, foodScope: 'all' }).visible;
  const samgyeopsal = data.foods.find(f => f.id === 'WP5_AS_001');
  assert.ok(meals.some(f => f.id === samgyeopsal.id));
  for (const title of ['대추곰', '은어죽']) {
    assert.ok(all.some(f => f.nameKo === title));
    assert.ok(!meals.some(f => f.nameKo === title));
  }
  for (const option of ['E001', 'P001']) {
    const state = { ...DEFAULT_STATE, selectedOptions: [option], mode: 'explore' };
    assert.equal(evaluateFood(samgyeopsal, state, data).status, 'fail');
    assert.ok(!getPool(data, state).visible.some(f => f.id === samgyeopsal.id));
  }
  assert.equal(new URL(buildMapsUrl(samgyeopsal)).searchParams.get('query'), samgyeopsal.mapQuery);
});

test('new conflicts use exact reviewed profiles and core sources; no positive suitability is invented', () => {
  const terms = new Map(data.terms.map(t => [t.id, t]));
  for (const food of overlay.foods) {
    for (const ingredient of food.ingredients) {
      const term = terms.get(ingredient.termId);
      assert.ok(term);
      assert.equal(ingredient.raw, term.raw);
      assert.equal(ingredient.language, term.language);
    }
    for (const [option, finding] of Object.entries(food.evaluations)) {
      assert.equal(finding.result, 'FALSE');
      assert.ok(profileMatchesPolicy(data.profiles.find(p => p.id === finding.profileId), option));
      assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data).status, 'fail', `${food.id}/${option}`);
    }
    for (const option of Object.keys(food.possibleExclusions || {})) {
      if (food.evaluations[option]) continue;
      const result = evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data);
      assert.equal(result.status, 'unknown');
      assert.equal(result.excludedFromExploration, true);
    }
  }
  for (const food of data.foods) assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: ['E001'] }, data).status === 'pass', false);
});

test('fifth package points to the exact unchanged research inputs used for export', async () => {
  for (const [path, hash] of Object.entries(overlay.meta.inputSha256)) {
    const bytes = await readFile(new URL(path, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, path);
  }
});
