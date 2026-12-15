import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { DEFAULT_STATE, evaluateFood, getPool, buildMapsUrl } from '../src/engine.js';

const read = async name => JSON.parse(await readFile(new URL(`../public/data/${name}`, import.meta.url), 'utf8'));
const base = applyDiningScope(applyMealScope(await read('catalog.json'), await read('meal-scope-country.json')), await read('dining-scope-census.json'));
const data = applyDietaryCorrections(base, await read('dietary-corrections.json'));
const food = id => data.foods.find(item => item.id === id);
const assess = (id, optionId) => evaluateFood(food(id), { ...DEFAULT_STATE, selectedOptions: [optionId] }, data);

test('Dibbelabbes bacon and leek exclusions remove the actual food from exploration', () => {
  for (const optionId of ['E001', 'E002', 'E003', 'E004', 'E005', 'P001', 'P008']) {
    assert.equal(assess('WP_D1197', optionId).status, 'fail');
    const pool = getPool(data, { ...DEFAULT_STATE, country: 'DE', foodScope: 'all', mode: 'explore', selectedOptions: [optionId] });
    assert.ok(!pool.visible.some(item => item.id === 'WP_D1197'));
  }
});

test('a meat-or-vegetable Ražnjići family is held instead of retaining a definite meat exclusion', () => {
  for (const optionId of ['E001', 'E002', 'E003', 'E004']) {
    const result = assess('WP7_EU_141', optionId);
    assert.equal(result.status, 'unknown');
    assert.equal(result.excludedFromExploration, true);
  }
});

test('typical, regional and historic ingredient evidence cannot become a definite conflict', () => {
  for (const [id, optionId] of [['WP_D492', 'P008'], ['WP5_EUX_024', 'P001'], ['WP_D301', 'P008']]) {
    const result = assess(id, optionId);
    assert.equal(result.status, 'unknown', `${id}/${optionId}`);
    assert.equal(result.excludedFromExploration, true);
  }
});

test('Loco moco beef evidence remains attached to its explicitly named traditional version', () => {
  const loco = food('WP_D1066');
  assert.equal(loco.nameEn, 'Loco moco (traditional hamburger-steak version)');
  assert.equal(new URL(buildMapsUrl(loco)).searchParams.get('query'), 'Loco moco hamburger steak');
  assert.equal(assess(loco.id, 'P002').status, 'fail');
});
