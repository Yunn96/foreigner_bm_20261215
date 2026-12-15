import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope, applyDiningScope, getMealReview } from '../src/catalog.js';
import { DEFAULT_STATE, getPool, getDrawCandidates, pickFood, evaluateFood, buildMapsUrl, getAvailableCountries } from '../src/engine.js';
import { sourceLinkItems } from '../src/sources.js';

const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const base = applyMealScope(await read('../public/data/catalog.json'), await read('../public/data/meal-scope-country.json'));
const overlay = await read('../public/data/dining-scope.json');
const before = JSON.stringify(base);
const data = applyDiningScope(base, overlay);
const byId = new Map(data.foods.map(food => [food.id, food]));

test('dining expansion preserves culinary identity, recipes, verdicts, and prior reviews', () => {
  assert.equal(JSON.stringify(base), before);
  for (const original of base.foods) {
    const food = byId.get(original.id);
    for (const key of Object.keys(original)) {
      if (key === 'everydayCountries') continue;
      assert.deepEqual(food[key], original[key], `${original.id}/${key}`);
    }
    assert.ok(original.everydayCountries.every(code => food.everydayCountries.includes(code)));
  }
  const sushi = byId.get('WP8_GLOBAL_001');
  assert.deepEqual(sushi.countries, ['JP']);
  assert.ok(sushi.availableCountries.includes('KR'));
  assert.ok(sushi.everydayCountries.includes('KR'));
  assert.equal(getMealReview(sushi, 'KR').relationType, 'adopted_international');
  assert.ok(!sushi.availableCountries.includes('FJ'), 'Never spread a global food to every destination');
});

test('every destination count and every added meal agree with the actual full draw pool', () => {
  let associations = 0;
  const unique = new Set();
  for (const country of data.countries) {
    const state = { ...DEFAULT_STATE, country: country.code, foodScope: 'everyday' };
    const pool = getPool(data, state);
    assert.equal(pool.visible.length, country.everydayCount);
    assert.equal(getPool(data, { ...state, foodScope: 'all' }).visible.length, country.count);
    assert.equal(country.count, data.foods.filter(f => getAvailableCountries(f).includes(country.code)).length);
    const counts = overlay.meta.countryCounts.find(c => c.code === country.code);
    assert.equal(counts.all, country.count);
    assert.equal(counts.everyday, country.everydayCount);
    associations += pool.visible.length;
    pool.visible.forEach(food => unique.add(food.id));
    const groups = new Map();
    for (const food of getDrawCandidates(pool)) {
      const key = food.drawFamilyId || food.familyId || food.id;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(food);
    }
    [...groups.values()].forEach((members, groupIndex) => members.forEach((food, memberIndex) => {
      const values = [(groupIndex + .5) / groups.size, (memberIndex + .5) / members.length];
      assert.equal(pickFood(pool, { random: () => values.shift() }).id, food.id);
    }));
  }
  assert.equal(overlay.meta.everydayAssociationCount, associations);
  assert.equal(overlay.meta.everydayFoodCount, unique.size);
  for (const row of overlay.links) {
    assert.ok(getPool(data, { ...DEFAULT_STATE, foodScope: 'everyday', country: row.country }).visible.some(f => f.id === row.foodId));
  }
});

test('dining evidence has exact read sources and cannot grant food-fact authority to supplementary articles', () => {
  const sources = new Map(overlay.sources.map(source => [source.id, source]));
  for (const row of overlay.links) {
    assert.ok(row.compositionMatchKo && row.reasonKo && row.reasonEn && row.mealRoles.length);
    for (const evidence of row.usageEvidence) {
      const source = sources.get(evidence.sourceId);
      assert.equal(source?.status, 'read');
      assert.equal(source.url, evidence.url);
      const supplementary = !/(^|\.)wikipedia\.org$/.test(new URL(source.url).hostname);
      if (supplementary) {
        assert.equal(source.sourcePurpose, 'meal_usage_only');
        assert.ok(source.publisher && source.reliabilityNoteKo);
        assert.equal(sourceLinkItems([source.url], { sources: data.mealSources, approvedHosts: data.mealScopeMeta.approvedMealUsageHosts }).length, 0);
      }
      assert.equal(sourceLinkItems([source.url], { mealUsage: true, sources: data.mealSources, approvedHosts: data.mealScopeMeta.approvedMealUsageHosts }).length, 1);
    }
    if (row.usageEvidence.some(e => e.evidenceType === 'regional_familiar')) assert.ok(row.region || row.countryLocality);
  }
  const broken = structuredClone(overlay);
  broken.links[0].usageEvidence[0].url = 'https://example.com/unread';
  assert.throws(() => applyDiningScope(base, broken), /Unread dining evidence/);
  const duplicate = structuredClone(overlay);
  duplicate.links.push(duplicate.links[0]);
  assert.throws(() => applyDiningScope(base, duplicate), /Duplicate dining inclusion/);
});

test('generic sushi and pizza stay unverified for dietary suitability; geography and family do not transfer verdicts', () => {
  for (const id of ['WP8_GLOBAL_001', 'WP8_GLOBAL_002']) {
    const food = byId.get(id);
    assert.deepEqual(food.evaluations, {});
    assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: ['E001'] }, data).status, 'unknown');
    assert.equal(new URL(buildMapsUrl(food, { language: 'en', city: 'Seoul' })).searchParams.get('query'), `${food.mapQuery} Seoul`);
    for (const item of food.ingredients) {
      assert.ok(item.sourceUrls.every(url => /(^|\.)wikipedia\.org$/.test(new URL(url).hostname)));
    }
  }
  const sushi = byId.get('WP8_GLOBAL_001');
  const seafood = sushi.ingredients.find(item => item.raw === 'seafood');
  const result = evaluateFood(sushi, { ...DEFAULT_STATE, excludedTerms: [seafood.termId] }, data);
  assert.equal(result.status, 'unknown');
  assert.equal(result.excludedFromExploration, true);
  for (const country of data.countries) {
    assert.equal(getPool(data, { ...DEFAULT_STATE, country: country.code, selectedOptions: ['E001'] }).visible.length, 0);
  }
  assert.equal(byId.get('WP8_GLOBAL_002').drawFamilyId, byId.get('WP_D276').drawFamilyId);
  assert.equal(byId.get('WP8_GLOBAL_001').drawFamilyId, byId.get('WP5_OT_011').drawFamilyId);
  assert.deepEqual(byId.get('WP_D276').evaluations, base.foods.find(f => f.id === 'WP_D276').evaluations);
});

test('all dining inputs and historical source packages are preserved by hash', async () => {
  const root = new URL('../../../', new URL('.', import.meta.url));
  for (const [path, expected] of Object.entries(overlay.meta.inputSha256)) {
    assert.equal(createHash('sha256').update(await readFile(new URL(path, root))).digest('hex'), expected, path);
  }
  for (const held of base.meta.heldFoods) assert.ok(!byId.has(held.id));
});

test('new localized recipes distinguish definite egg, chicken, pork and shrimp from optional alternatives', () => {
  const verdict = (id, option) => evaluateFood(byId.get(id), { ...DEFAULT_STATE, selectedOptions: [option] }, data).status;
  for (const option of ['E001', 'E003']) assert.equal(verdict('WP8_OT_001', option), 'fail');
  for (const option of ['E002', 'E004', 'E005', 'P001', 'P002', 'P003']) assert.equal(verdict('WP8_OT_001', option), 'unknown');
  for (const option of ['E001', 'E002', 'E003', 'E004', 'E005']) assert.equal(verdict('WP8_OT_002', option), 'fail');
  assert.equal(verdict('WP8_OT_002', 'P001'), 'unknown');
  for (const option of ['E001', 'E002', 'E003', 'E004', 'E005', 'P001', 'P003']) assert.equal(verdict('WP8_OT_003', option), 'fail');
  for (const food of overlay.foods) {
    for (const finding of Object.values(food.evaluations)) {
      assert.equal(finding.result, 'FALSE');
      for (const id of finding.ingredientIds) {
        const ingredient = food.ingredients.find(item => item.id === id);
        assert.equal(ingredient.presence, 'core');
        assert.ok(!ingredient.choiceGroupId && ingredient.choiceOperator !== 'OR' && !ingredient.unresolvedAlternatives);
      }
    }
  }
});
