import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { DEFAULT_STATE, getPool, getDrawCandidates, pickFood, evaluateFood } from '../src/engine.js';

const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const baseline = applyMealScope(await read('../public/data/catalog.json'), await read('../public/data/meal-scope-country.json'));
const previous = await read('../public/data/dining-scope.json');
const census = await read('../public/data/dining-scope-census.json');
const oldData = applyDiningScope(baseline, previous);
const data = applyDiningScope(baseline, census);
const foodById = new Map(data.foods.map(food => [food.id, food]));
const oldIds = new Set(oldData.foods.map(food => food.id));
const additions = data.foods.filter(food => !oldIds.has(food.id));
const freshSources = new Map(census.sources.filter(s => !previous.sources.some(old => old.id === s.id)).map(s => [s.id, s]));
const axes = ['everyday_local', 'regional_meals', 'adopted_international', 'localized_forms', 'prior_gaps'];

test('all registered countries have the same source-backed five-axis review and candidate dispositions', () => {
  assert.equal(census.countryAudit.length, 83);
  assert.equal(new Set(census.countryAudit.map(row => row.country)).size, 83);
  assert.equal(census.meta.coverage.reviewedCountries, 83);
  assert.equal(census.meta.coverage.reviewedAxes, 415);
  for (const country of data.countries) {
    const review = country.surveyReview;
    assert.equal(review?.status, 'reviewed');
    assert.deepEqual(Object.keys(review.axes).sort(), [...axes].sort());
    const sources = review.sourceIds.map(id => freshSources.get(id)).filter(s => s?.status === 'read');
    assert.ok(new Set(sources.map(s => s.url)).size >= 2, country.code);
    for (const axis of axes) {
      assert.ok(['reviewed', 'no_supported_candidate'].includes(review.axes[axis].status));
      assert.ok(review.axes[axis].conclusionKo && review.axes[axis].sourceIds.length);
      review.axes[axis].sourceIds.forEach(id => assert.equal(freshSources.get(id)?.status, 'read'));
    }
    const candidates = census.candidateAudit.filter(row => row.country === country.code);
    assert.ok(candidates.length > 0);
    assert.equal(review.candidateCount, candidates.length);
    candidates.forEach(row => assert.ok(row.name && row.reasonKo && row.sourceIds.length));
  }
  const broken = structuredClone(census);
  broken.countryAudit.pop();
  assert.throws(() => applyDiningScope(baseline, broken), /Country census is incomplete/);
  const wrongCount = structuredClone(census);
  wrongCount.meta.coverage.reviewedCountries--;
  assert.throws(() => applyDiningScope(baseline, wrongCount), /Country census is incomplete/);
});

test('cumulative census preserves all earlier food facts and verified dining links', () => {
  assert.deepEqual(census.foods.slice(0, previous.foods.length), previous.foods);
  assert.deepEqual(census.links.slice(0, previous.links.length), previous.links);
  assert.deepEqual(census.sources.slice(0, previous.sources.length), previous.sources);
  for (const original of oldData.foods) {
    const food = foodById.get(original.id);
    for (const key of ['nameEn', 'nameKo', 'countries', 'ingredients', 'evaluations', 'possibleExclusions', 'sourceUrls', 'scope', 'familyId', 'mealReviews']) {
      assert.deepEqual(food[key], original[key], `${original.id}/${key}`);
    }
    for (const code of original.everydayCountries) assert.ok(food.everydayCountries.includes(code));
    for (const [code, review] of Object.entries(original.diningReviews)) assert.deepEqual(food.diningReviews[code], review);
  }
  assert.equal(census.meta.stageDelta.newFoods, additions.length);
  assert.equal(census.meta.stageDelta.addedMealAssociations, census.meta.everydayAssociationCount - previous.meta.everydayAssociationCount);
  for (const held of data.meta.heldFoods) assert.ok(!foodById.has(held.id));
});

test('every candidate including the new international and regional meals reaches the actual country draw', () => {
  let total = 0, all = 0, reached = 0, gap = 0;
  const unique = new Set();
  for (const country of data.countries) {
    const pool = getPool(data, { ...DEFAULT_STATE, country: country.code });
    assert.equal(pool.visible.length, country.everydayCount);
    assert.equal(getPool(data, { ...DEFAULT_STATE, country: country.code, foodScope: 'all' }).visible.length, country.count);
    const counts = census.meta.countryCounts.find(row => row.code === country.code);
    assert.equal(counts.everyday, country.everydayCount);
    assert.equal(counts.all, country.count);
    total += pool.visible.length; all += country.count;
    reached += Number(country.everydayCount >= 50); gap += Math.max(0, 50 - country.everydayCount);
    const groups = new Map();
    for (const food of getDrawCandidates(pool)) {
      unique.add(food.id);
      const key = food.drawFamilyId || food.familyId || food.id;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(food);
    }
    [...groups.values()].forEach((members, gi) => members.forEach((food, mi) => {
      const values = [(gi + .5) / groups.size, (mi + .5) / members.length];
      assert.equal(pickFood(pool, { random: () => values.shift() }).id, food.id);
    }));
  }
  assert.equal(census.meta.everydayAssociationCount, total);
  assert.equal(census.meta.everydayFoodCount, unique.size);
  assert.equal(census.meta.availableAssociationCount, all);
  assert.equal(census.meta.targetReachedCountries, reached);
  assert.equal(census.meta.targetGapAssociations, gap);
});

test('new recipes retain partial ingredients and cannot inherit dietary suitability from a destination', () => {
  const terms = new Map(data.terms.map(term => [term.id, term]));
  for (const food of additions) {
    assert.ok(food.uncertainties.length);
    assert.ok(food.sourceUrls.every(url => /(^|\.)wikipedia\.org$/.test(new URL(url).hostname)));
    for (const ingredient of food.ingredients) {
      assert.equal(terms.get(ingredient.termId)?.raw, ingredient.raw);
      assert.equal(terms.get(ingredient.termId)?.language, ingredient.language);
      assert.ok(ingredient.sourceUrls.every(url => /(^|\.)wikipedia\.org$/.test(new URL(url).hostname)));
    }
    if (!food.ingredients.length) assert.equal(food.ingredientEvidenceStatus, 'not_documented');
    for (const [option, finding] of Object.entries(food.evaluations)) {
      assert.equal(finding.result, 'FALSE');
      assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data).status, 'fail');
      for (const id of finding.ingredientIds) {
        const ingredient = food.ingredients.find(item => item.id === id);
        assert.equal(ingredient.presence, 'core');
        assert.ok(!ingredient.choiceGroupId && !ingredient.unresolvedAlternatives && ingredient.choiceOperator !== 'OR');
      }
    }
    for (const option of Object.keys(food.possibleExclusions || {})) {
      if (food.evaluations[option]) continue;
      const evaluation = evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option], mode: 'explore' }, data);
      assert.equal(evaluation.status, 'unknown', `${food.id}/${option}`);
      assert.equal(evaluation.excludedFromExploration, true, `${food.id}/${option}`);
    }
  }
  for (const country of data.countries) assert.equal(getPool(data, { ...DEFAULT_STATE, country: country.code, selectedOptions: ['E001'] }).visible.length, 0);
  assert.equal(census.meta.positiveCount, 0);
});

test('source files for the census and all historical audit inputs remain unchanged', async () => {
  const root = new URL('../../../', new URL('.', import.meta.url));
  for (const [path, expected] of Object.entries(census.meta.inputSha256)) {
    assert.equal(createHash('sha256').update(await readFile(new URL(path, root))).digest('hex'), expected, path);
  }
});

test('explicit new animal and allium ingredients retain their actual dietary meanings', () => {
  const flesh = ['E001', 'E002', 'E003', 'E004'];
  const meanings = new Map([
    ['chicken', [...flesh, 'E005']], ['duck', [...flesh, 'E005']], ['lamb', [...flesh, 'E005']],
    ['pork', [...flesh, 'E005', 'P001']], ['beef', [...flesh, 'E005', 'P002']],
    ['fish', [...flesh, 'P003']], ['shrimp', [...flesh, 'P003']], ['mussels', [...flesh, 'P003']],
    ['egg', ['E001', 'E003']], ['eggs', ['E001', 'E003']],
    ['milk', ['E001', 'E004']], ['butter', ['E001', 'E004']], ['cream', ['E001', 'E004']], ['cheese', ['E001', 'E004']],
    ['honey', ['E001']], ['garlic', ['P008']], ['onion', ['P008']], ['onions', ['P008']],
    ['scallion', ['P008']], ['scallions', ['P008']], ['leek', ['P008']], ['leeks', ['P008']],
    ['shallot', ['P008']], ['shallots', ['P008']], ['chive', ['P008']], ['chives', ['P008']],
  ]);
  for (const food of additions) {
    for (const ingredient of food.ingredients) {
      if (ingredient.presence !== 'core' || ingredient.choiceGroupId || ingredient.choiceOperator === 'OR' || ingredient.unresolvedAlternatives) continue;
      const expected = meanings.get(ingredient.raw.trim().toLowerCase());
      if (!expected) continue;
      for (const option of expected) assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data).status, 'fail', `${food.id}: ${ingredient.raw} / ${option}`);
      for (const [option, finding] of Object.entries(food.evaluations)) {
        if (finding.ingredientIds.includes(ingredient.id)) assert.ok(expected.includes(option), `${food.id}: ${ingredient.raw} cannot prove ${option}`);
      }
    }
  }
});
