import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync, createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const app = fileURLToPath(new URL('../', import.meta.url));
const root = path.resolve(app, '../..');
const dataPath = path.join(app, 'public/data/catalog.json');
const catalog = JSON.parse(readFileSync(dataPath, 'utf8'));
const byId = new Map(catalog.foods.map(food => [food.id, food]));
const terms = new Map(catalog.terms.map(term => [term.id, term]));
const profiles = new Map(catalog.profiles.map(profile => [profile.id, profile]));
const research = path.join(root, 'research_notes/위키백과 음식 4차 최종 수집');
const readResearch = file => JSON.parse(readFileSync(path.join(research, file), 'utf8'));

test('compact export has internally consistent counts, 35 countries and all 119 options', () => {
  assert.ok(statSync(dataPath).size < 8_000_000);
  assert.equal(catalog.version, '2026-11-02-mvp1');
  assert.equal(catalog.meta.totalResearchFoods, 1363);
  assert.equal(catalog.foods.length, catalog.meta.liveFoodCount);
  assert.equal(catalog.foods.length + catalog.meta.heldFoodCount, 1363);
  assert.equal(byId.size, catalog.foods.length);
  assert.equal(catalog.countries.length, 35);
  assert.equal(catalog.options.length, 119);
  assert.equal(new Set(catalog.options.map(x => x.id)).size, 119);
  assert.equal(catalog.groups.length, 8);
  assert.equal(catalog.ingredientGroups.length, 20);
  assert.equal(profiles.size, 248);
  assert.equal(catalog.meta.defaultEvaluation, 'UNKNOWN');
  assert.equal(catalog.meta.productionEligible, false);
  assert.equal(catalog.meta.positiveCount, 0);
  for (const country of catalog.countries) {
    assert.equal(country.count, catalog.foods.filter(f => f.countries.includes(country.code)).length);
  }
});

test('only directly supported selected-country relations survive the audit gate', () => {
  const reviewed = readResearch('country_associations_reviewed.json').associations;
  const allowed = new Set(reviewed.filter(x => x.effective_category === 'supported_direct')
    .map(x => `${x.food_id}:${x.country_code}`));
  const selected = new Set(catalog.countries.map(x => x.code));
  for (const food of catalog.foods) {
    assert.ok(food.countries.length);
    for (const code of food.countries) {
      assert.ok(selected.has(code));
      assert.ok(allowed.has(`${food.id}:${code}`), `${food.id} must not restore a held country relation`);
    }
  }
  assert.ok(!byId.get('WP_D047').countries.includes('IN'), 'Kottu must not inherit related kothu parotta country');
  assert.ok(!byId.get('WP_D703').countries.includes('LK'), 'Nasi kuning must not inherit related kaha buth country');
  assert.ok(!byId.get('WP_D718').countries.includes('ID'), 'Curry puff must not inherit related pastel country');
});

test('unclear identities and composition splits are held; scoped audit corrections are visible', () => {
  const reviews = readResearch('baseline_audit_catalog.json').food_reviews;
  for (const review of reviews) {
    if (['unclear', 'unavailable'].includes(review.identity_assessment.status)) {
      assert.ok(!byId.has(review.food_id));
    }
  }
  for (const id of ['WP_D029', 'WP_D170', 'WP_D731']) assert.ok(!byId.has(id));
  assert.equal(byId.get('WP_D192').nameEn, 'Taiwanese red-braised beef noodle soup');
  assert.equal(byId.get('WP_D138').nameEn, 'Grilled provoleta (Argentina)');
  assert.ok(byId.get('WP_D717').localNames.every(name => name.language === 'zh'));
});

test('only supported ingredient assertions are active and source references resolve', () => {
  const source = new Map(readResearch('food_ingredient_links.json').links.map(x => [x.ingredient_assertion_id, x]));
  let count = 0;
  const allowed = new Set(['supported', 'new_source_supported_not_independently_reaudited']);
  for (const food of catalog.foods) {
    assert.ok(food.sourceUrls.length);
    assert.ok(typeof food.mapQuery === 'string' && food.mapQuery.trim());
    assert.ok(food.mapQuery !== '[object Object]');
    for (const ingredient of food.ingredients) {
      count++;
      const original = source.get(ingredient.id);
      assert.ok(original);
      assert.ok(allowed.has(original.assessment_status));
      assert.equal(ingredient.status, original.assessment_status);
      assert.equal(ingredient.termId, original.term_id);
      assert.equal(ingredient.presence, original.original_presence);
      assert.ok(terms.has(ingredient.termId));
      assert.ok(ingredient.sourceUrls.length);
      for (const url of ingredient.sourceUrls) {
        const parsed = new URL(url);
        assert.equal(parsed.protocol, 'https:');
        assert.ok(parsed.hostname.endsWith('.wikipedia.org'));
      }
      if (original.translation_link_hold) assert.equal(ingredient.nameKo, '');
    }
  }
  assert.equal(count, catalog.meta.ingredientAssertionCount);
  assert.ok(!byId.get('WP_D004').ingredients.some(i => i.id === 'WP_C004_I001'), 'corrected OR assertion is not an unqualified required ingredient');
  assert.ok(byId.get('WP_D004').uncertainties.some(x => x.includes('교정·보류')));
});

test('sparse negative references always retain exact profile and supported core evidence', () => {
  const optionIds = new Set(catalog.options.map(x => x.id));
  let count = 0;
  for (const food of catalog.foods) {
    for (const [optionId, evaluation] of Object.entries(food.evaluations)) {
      count++;
      assert.ok(optionIds.has(optionId));
      assert.equal(evaluation.result, 'FALSE');
      assert.equal(profiles.get(evaluation.profileId)?.optionId, optionId);
      assert.equal(profiles.get(evaluation.profileId).notAUserDefault, true);
      assert.ok(evaluation.evidenceUrls.length);
      assert.ok(evaluation.ingredientIds.length);
      for (const id of evaluation.ingredientIds) {
        assert.equal(food.ingredients.find(i => i.id === id)?.presence, 'core');
      }
    }
  }
  assert.equal(count, catalog.meta.knownNegativeCount);
  assert.equal(profiles.get('REF_E001_v1').parameters.excluded,
    'all animal-derived ingredients; no positive absence inference');
  assert.deepEqual(profiles.get('REF2_001').parameters.excluded_groups,
    ['animal body ingredients', 'eggs', 'explicit milk ingredients']);
  assert.equal(byId.get('WP_D001').evaluations.E001, undefined, 'Bibimbap is not automatically vegan');
  assert.equal(byId.get('WP_D004').evaluations.E001, undefined, 'negative relying on omitted corrected assertion is not restored');
});

test('term matching retains language qualification and does not collapse singulars or compounds', () => {
  const nativeSprouts = catalog.terms.find(t => t.id === 'QA_TERM_1599');
  assert.equal(nativeSprouts.raw, '콩나물');
  assert.equal(nativeSprouts.language, 'ko');
  assert.equal(nativeSprouts.translationPending, true);
  const rice = catalog.terms.find(t => t.id === 'QA_TERM_1181');
  assert.equal(rice.raw, 'rice');
  assert.equal(rice.language, 'en');
  const chickenAlternative = byId.get('WP_D1084').ingredients.find(i => i.id === 'WP_C1084_I001');
  assert.ok(chickenAlternative.choiceGroupId);
  assert.equal(chickenAlternative.choiceOperator, 'OR');
  assert.equal(chickenAlternative.raw, 'pig spine or neck bones');
});

test('parent and named variants share weighting groups without merging merely similar dishes', () => {
  assert.equal(byId.get('WP_D019').familyId, byId.get('WP_D188').familyId);
  assert.notEqual(byId.get('WP_D636').familyId, byId.get('WP_D161').familyId);
  for (const food of catalog.foods) assert.ok(byId.has(food.familyId));
  const relations = new Map(catalog.relationships.map(x => [x.id, x]));
  for (const food of catalog.foods) {
    for (const id of food.relationshipIds) assert.ok(relations.get(id)?.foodIds.includes(food.id));
  }
});

test('research inputs still match the exact audit-bound source files used to export', async () => {
  for (const [relative, expected] of Object.entries(catalog.meta.auditInputsSha256)) {
    const hash = createHash('sha256');
    for await (const chunk of createReadStream(path.join(root, relative))) hash.update(chunk);
    assert.equal(hash.digest('hex'), expected, relative);
  }
});
