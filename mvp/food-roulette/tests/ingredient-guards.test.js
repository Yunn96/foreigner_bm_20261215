import test from 'node:test';
import assert from 'node:assert/strict';
import { buildIngredientGuards, applyIngredientGuards, validateIngredientRules } from '../src/ingredient-guards.js';
import { DEFAULT_STATE, evaluateFood, getPool } from '../src/engine.js';

// Explicit fixtures exercise the guard contract, not real dish composition.
const url = 'https://en.wikipedia.org/wiki/Milk';
const ruleDocument = {
  schemaVersion: 1, date: '2026-11-04',
  sources: [{ id: 'milk-definition', url, status: 'read', readDate: '2026-11-04', section: 'Lead', paraphrase: 'Fixture: mammalian milk identity.' }],
  rules: [{ id: 'milk', language: 'en', rawNames: ['milk'], optionIds: ['E001'], sourceIds: ['milk-definition'],
    reasonKo: '시험 연결', reasonEn: 'Test link', basis: 'Explicit identity fixture', bounds: 'Possible conflict only' }],
};
const ingredient = patch => ({ id: 'i1', raw: 'milk', language: 'en', termId: 'milk', presence: 'core', status: 'supported', sourceUrls: [url], ...patch });
const fixture = ingredients => ({
  countries: [{ code: 'KR' }], options: [{ id: 'E001' }, { id: 'A001' }, {id:'X001'}], terms: [],
  profiles: [{ id: 'REF_E001_v1', optionId: 'E001', parameters: { excluded: 'all animal-derived ingredients; no positive absence inference' }, status: 'declared_research_screen' }],
  foods: [{ id: 'test', compositionId: 'test-c', nameEn: 'Test composition', scope: 'Fixture only', countries: ['KR'], categories: ['meal'], identityStatus: 'supported', ingredients, evaluations: {} }],
});
const selected = { ...DEFAULT_STATE, selectedOptions: ['E001'], mode: 'explore', foodScope: 'all' };
const guarded = base => applyIngredientGuards(base, buildIngredientGuards(base, ruleDocument));

test('a recorded ingredient closes the missing-evaluation path without claiming recipe certainty', () => {
  for (const patch of [{}, { presence: 'optional' }, { presence: 'typical' }, { presence: 'variant_only' }, { choiceOperator: 'OR', choiceGroupId: 'alternative' }]) {
    const base = fixture([ingredient(patch)]);
    assert.equal(getPool(base, selected).visible.length, 1);
    const data = guarded(base), result = evaluateFood(data.foods[0], selected, data);
    assert.equal(result.status, 'unknown');
    assert.equal(result.requirements[0].result, 'UNKNOWN');
    assert.equal(result.venueSuitability, 'UNKNOWN');
    assert.equal(result.reasons[0].type, 'documented_possible_ingredient_conflict');
    assert.equal(getPool(data, selected).visible.length, 0);
    assert.equal(getPool(data, { ...DEFAULT_STATE, foodScope: 'all' }).visible.length, 1);
    assert.equal(getPool(data, { ...selected, selectedOptions: ['X001'] }).visible.length, 1);
  }
});

test('literal language-scoped matching cannot infer aliases, subwords, species or absence', () => {
  for (const raw of ['coconut milk', 'soy milk', 'rice milk', 'eggplant', 'seaweed', 'vegetable broth', 'Milk', 'milk powder', 'meat']) {
    const data = guarded(fixture([ingredient({ raw })]));
    assert.equal(getPool(data, selected).visible.length, 1, raw);
    assert.equal(evaluateFood(data.foods[0], selected, data).status, 'unknown');
  }
  const data = guarded(fixture([ingredient({ language: 'fr' })]));
  assert.equal(getPool(data, selected).visible.length, 1);
});

test('existing evidence-based FALSE and pre-existing UNKNOWN holds retain their meaning', () => {
  const base = fixture([ingredient({})]);
  base.foods[0].evaluations.E001 = { result: 'FALSE', profileId: 'REF_E001_v1', ingredientIds: ['i1'], evidenceUrls: [url] };
  const data = guarded(base), verdict = evaluateFood(data.foods[0], selected, data);
  assert.equal(verdict.status, 'fail');
  assert.equal(verdict.reasons[0].type, 'ingredient_conflict');
  base.foods[0].ingredients[0].presence = 'optional';
  const optional = guarded(base);
  assert.equal(evaluateFood(optional.foods[0], selected, optional).reasons[0].type, 'unresolved_conflict_avoided');
});

test('unread, unsupported and changed evidence cannot silently produce a new live guard', () => {
  for (const patch of [{ status: 'unclear' }, { sourceUrls: [] }, { sourceUrls: ['https://example.com'] }]) {
    const data = guarded(fixture([ingredient(patch)]));
    assert.equal(getPool(data, selected).visible.length, 1);
  }
  const base = fixture([ingredient({})]), overlay = buildIngredientGuards(base, ruleDocument);
  const changed = structuredClone(base); changed.foods[0].ingredients[0].raw = 'coconut milk';
  assert.throws(() => applyIngredientGuards(changed, overlay), /Invalid ingredient guard evidence/);
  const changedScope = structuredClone(base); changedScope.foods[0].scope = 'Different composition';
  assert.throws(() => applyIngredientGuards(changedScope, overlay), /Stale ingredient guard scope/);
  const unread = structuredClone(ruleDocument); unread.sources[0].status = 'not_read';
  assert.throws(() => validateIngredientRules(unread), /Unread ingredient definition/);
  const unsupported = structuredClone(ruleDocument); unsupported.rules[0].optionIds = ['A001'];
  assert.throws(() => validateIngredientRules(unsupported), /Unscoped ingredient rule/);
});

test('changed runtime assertions or rule proofs stay withheld until review', () => {
  for (const mutate of [
    data => { data.foods[0].ingredients[0].raw = 'other'; },
    data => { data.ingredientGuardRules[0].rawNames = ['other']; },
    data => { data.ingredientGuardSources[0].status = 'not_read'; },
    data => { data.foods[0].ingredientGuards.E001.evidenceUrls = []; },
  ]) {
    const data = guarded(fixture([ingredient({})])); mutate(data);
    const result = evaluateFood(data.foods[0], selected, data);
    assert.equal(result.status, 'unknown');
    assert.equal(result.reasons[0].type, 'invalid_ingredient_guard_evidence');
    assert.equal(getPool(data, selected).visible.length, 0);
  }
});
