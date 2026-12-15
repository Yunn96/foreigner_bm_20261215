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
const previous = await read('meal-scope-final.json');
const current = await read('meal-scope-country.json');
const data = applyMealScope(base, current);
const previousIds = new Set(previous.foods.map(f => f.id));
const additions = current.foods.filter(f => !previousIds.has(f.id));
const sources = new Map(current.sources.map(s => [s.id, s]));

test('country expansion preserves earlier foods, ingredients, dietary decisions and audit history', () => {
  for (const food of previous.foods) {
    assert.deepEqual(current.foods.find(f => f.id === food.id), food, food.id);
  }
  assert.deepEqual(current.countries, previous.countries);
  assert.deepEqual(current.previousReviewRevisions, previous.reviewRevisions);
  const priorReviews = new Map(previous.reviews.map(r => [`${r.foodId}/${r.country}`, r]));
  for (const revision of current.reviewRevisions) {
    assert.deepEqual(revision.previous, priorReviews.get(revision.key.join('/')));
    assert.equal(revision.current.previousInclude, revision.previous.include);
    assert.equal(revision.current.previousTier, revision.previous.tier);
  }
  for (const held of base.meta.heldFoods) assert.ok(!data.foods.some(f => f.id === held.id));
  assert.equal(new Set(data.foods.map(f => f.id)).size, data.foods.length);
  assert.equal(current.meta.stageDelta.newFoods, additions.length);
});

test('every country target and shortfall reflects actual local-meal candidates, never a padded target', () => {
  assert.equal(data.countries.length, 83);
  assert.equal(current.meta.countryTargetProgress.length, 83);
  assert.equal(new Set(current.meta.countryTargetProgress.map(c => c.code)).size, 83);
  let associations = 0, gap = 0, reached = 0;
  const uniqueMeals = new Set();
  for (const country of data.countries) {
    const meals = getPool(data, { ...DEFAULT_STATE, country: country.code }).visible;
    const all = getPool(data, { ...DEFAULT_STATE, country: country.code, foodScope: 'all' }).visible;
    const progress = current.meta.countryTargetProgress.find(c => c.code === country.code);
    const count = current.meta.countryCounts.find(c => c.code === country.code);
    assert.equal(progress.before, previous.meta.countryCounts.find(c => c.code === country.code).everyday);
    assert.equal(progress.target, 50);
    assert.equal(progress.after, meals.length);
    assert.equal(progress.foodFamilies, new Set(meals.map(f => f.familyId)).size);
    assert.equal(progress.gap, Math.max(0, 50 - meals.length));
    assert.equal(progress.reached, meals.length >= 50);
    assert.equal(count.everyday, meals.length);
    assert.equal(count.all, all.length);
    assert.ok(meals.every(f => all.some(a => a.id === f.id)));
    associations += meals.length; gap += progress.gap; reached += Number(progress.reached);
    for (const food of meals) uniqueMeals.add(food.id);
  }
  assert.equal(current.meta.everydayAssociationCount, associations);
  assert.equal(current.meta.everydayFoodCount, uniqueMeals.size);
  assert.equal(current.meta.targetReachedCountries, reached);
  assert.equal(current.meta.targetGapAssociations, gap);
  assert.equal(current.meta.stageDelta.addedMealAssociations, associations - previous.meta.everydayAssociationCount);
});

test('meal inclusion retains directly read sources and distinguishes contextual and regional grounds', () => {
  const previousSources = new Set(previous.sources.map(s => s.id));
  for (const row of current.reviews) {
    const stageEvidence = row.usageEvidence.filter(e => !previousSources.has(e.sourceId));
    for (const evidence of stageEvidence) {
      const source = sources.get(evidence.sourceId);
      assert.equal(source?.status, 'read');
      assert.equal(source.url, evidence.url);
      const host = new URL(evidence.url).hostname;
      if (!/(^|\.)wikipedia\.org$/.test(host)) {
        assert.ok(current.meta.approvedMealUsageHosts.includes(host));
        assert.equal(source.sourcePurpose, 'meal_usage_only');
        assert.ok(source.publisher && source.sourceType && source.reliabilityNoteKo);
      }
    }
    if (!row.include) continue;
    assert.equal(row.tier, 'everyday_meal');
    assert.ok(row.mealRoles.length);
    if (stageEvidence.some(e => e.evidenceType === 'regional_familiar')) assert.ok(row.region || row.countryLocality);
    if (stageEvidence.some(e => e.evidenceType === 'contextual_common')) {
      assert.ok(row.mealRoleBasisKo);
      assert.ok(row.familiarityBasisKo);
    }
  }
  for (const link of current.countryAssociationAdditions.slice(previous.countryAssociationAdditions.length)) {
    assert.equal(sources.get(link.sourceId)?.url, link.url);
    assert.equal(sources.get(link.sourceId)?.status, 'read');
    assert.ok(link.scopeCheckKo);
  }
});

test('undocumented and partial ingredients never become confirmed dietary matches', () => {
  const terms = new Map(data.terms.map(t => [t.id, t]));
  for (const food of additions) {
    for (const url of food.sourceUrls) assert.match(new URL(url).hostname, /(^|\.)wikipedia\.org$/);
    if (!food.ingredients.length) {
      assert.equal(food.ingredientEvidenceStatus, 'not_documented');
      assert.ok(food.uncertainties.length);
      assert.deepEqual(food.evaluations, {});
      assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: ['E001'] }, data).status, 'unknown');
    }
    for (const item of food.ingredients) {
      for (const url of item.sourceUrls) assert.match(new URL(url).hostname, /(^|\.)wikipedia\.org$/);
      assert.equal(terms.get(item.termId)?.raw, item.raw);
      assert.equal(terms.get(item.termId)?.language, item.language);
    }
    for (const [option, finding] of Object.entries(food.evaluations)) {
      assert.equal(finding.result, 'FALSE');
      assert.ok(profileMatchesPolicy(data.profiles.find(p => p.id === finding.profileId), option));
      assert.equal(finding.profileId, current.meta.stageDietaryProfiles[option]);
      for (const id of finding.ingredientIds) {
        const ingredient = food.ingredients.find(i => i.id === id);
        assert.equal(ingredient?.presence, 'core');
        assert.ok(!ingredient.choiceGroupId && ingredient.choiceOperator !== 'OR' && !ingredient.unresolvedAlternatives);
      }
      assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data).status, 'fail');
    }
  }
  for (const country of data.countries) {
    assert.equal(getPool(data, { ...DEFAULT_STATE, country: country.code, selectedOptions: ['E001'] }).visible.length, 0);
  }
  assert.equal(current.meta.positiveCount, 0);
  assert.equal(current.meta.stageIngredientCoverage.undocumented, additions.filter(f => !f.ingredients.length).length);
});

test('explicit core animal ingredients exclude the right dietary selections without swapping egg and dairy rules', () => {
  // Regression cases from the source review, not a runtime ingredient classifier.
  // A partial recipe can prove a conflict; it cannot prove an ingredient absent.
  const flesh = ['E001', 'E002', 'E003', 'E004'];
  const expectedByExactName = new Map([
    ['chicken', [...flesh, 'E005']], ['duck', [...flesh, 'E005']],
    ['lamb', [...flesh, 'E005']], ['pork', [...flesh, 'E005', 'P001']],
    ['beef', [...flesh, 'E005', 'P002']], ['fish', [...flesh, 'P003']],
    ['mussels', [...flesh, 'P003']],
    ['egg', ['E001', 'E003']], ['eggs', ['E001', 'E003']],
    ['milk', ['E001', 'E004']], ['butter', ['E001', 'E004']],
    ['cheese', ['E001', 'E004']], ['cream', ['E001', 'E004']],
    ['honey', ['E001']], ['garlic', ['P008']], ['onion', ['P008']],
    ['scallion', ['P008']], ['scallions', ['P008']],
    ['leek', ['P008']], ['leeks', ['P008']],
    ['shallot', ['P008']], ['shallots', ['P008']],
    ['chive', ['P008']], ['chives', ['P008']],
  ]);
  for (const food of additions) {
    for (const ingredient of food.ingredients) {
      if (ingredient.presence !== 'core' || ingredient.choiceGroupId || ingredient.choiceOperator === 'OR' || ingredient.unresolvedAlternatives) continue;
      const expected = expectedByExactName.get(ingredient.raw.trim().toLowerCase());
      if (!expected) continue;
      for (const option of expected) {
        assert.equal(evaluateFood(food, { ...DEFAULT_STATE, selectedOptions: [option] }, data).status, 'fail', `${food.id} ${ingredient.raw} should exclude ${option}`);
      }
      for (const [option, finding] of Object.entries(food.evaluations)) {
        if (finding.ingredientIds.includes(ingredient.id)) {
          assert.ok(expected.includes(option), `${food.id}: ${ingredient.raw} alone cannot support ${option}`);
        }
      }
    }
  }
});

test('country package verifies all preserved inputs and each regional expansion input', async () => {
  assert.ok(current.meta.inputSha256['mvp/food-roulette/public/data/meal-scope-final.json']);
  for (const part of ['asia', 'europe', 'other']) {
    for (const kind of ['review', 'additions']) {
      assert.ok(current.meta.inputSha256[`research_notes/나라별 한끼 50개 확장/${part}_${kind}.json`]);
    }
  }
  for (const [path, expected] of Object.entries(current.meta.inputSha256)) {
    assert.equal(createHash('sha256').update(await readFile(new URL(path, root))).digest('hex'), expected, path);
  }
});
