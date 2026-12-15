import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DEFAULT_STATE, STORAGE_KEY, sanitizeState, readState, saveState, evaluateFood, getPool, pickFood, buildMapsUrl } from '../src/engine.js';
import { getOptionPolicy, profileMatchesPolicy } from '../src/policy.js';

const source = 'https://en.wikipedia.org/wiki/Bibimbap';
const veganProfile = { id: 'REF_E001_v1', optionId: 'E001', parameters: { excluded: 'all animal-derived ingredients; no positive absence inference' }, status: 'declared_research_screen' };
const beefTerm = { id: 'beef', nameKo: '소고기', nameEn: 'beef', groupIds: ['animal'] };
const food = (id, props = {}) => ({ id, compositionId: `C_${id}`, nameKo: `음식 ${id}`, nameEn: `Food ${id}`, localNames: [], countries: ['KR'], categories: ['soup'], identityStatus: 'supported', familyId: id, ingredients: [], evaluations: {}, ...props });
const beef = { id: 'I_beef', termId: 'beef', nameKo: '소고기', nameEn: 'beef', presence: 'core', status: 'supported', sourceUrls: [source] };
const negative = { result: 'FALSE', profileId: veganProfile.id, ingredientIds: ['I_beef'], evidenceUrls: [source] };
const data = (foods = []) => ({ countries: [{ code: 'KR' }, { code: 'JP' }], options: [{ id: 'E001' }, { id: 'R001' }, { id: 'A001' }, {id: 'X001'}], terms: [beefTerm, { id: 'lamb', groupIds: ['animal'] }], profiles: [veganProfile], foods });
const state = props => ({ ...DEFAULT_STATE, ...props });

test('unfiltered discovery is available without inventing dietary suitability', () => {
  const a = food('a');
  const verdict = evaluateFood(a, state(), data([a]));
  assert.equal(verdict.status, 'unfiltered');
  assert.equal(verdict.venueSuitability, 'UNKNOWN');
  assert.equal(getPool(data([a]), state()).visible.length, 1);
});

test('strict combines every requirement, keeps missing/unsupported evidence UNKNOWN, and never falls back', () => {
  const a = food('a');
  const db = data([a]);
  const selected = state({ selectedOptions: ['E001', 'X001'] });
  const verdict = evaluateFood(a, selected, db);
  assert.equal(verdict.status, 'unknown');
  assert.equal(verdict.requirements.length, 2);
  assert.deepEqual(verdict.requirements.map(item => item.result), ['UNKNOWN', 'UNKNOWN']);
  const pool = getPool(db, selected);
  assert.equal(pool.visible.length, 0);
  assert.equal(pool.unknown.length, 1);
  assert.equal(pickFood(pool), null);
  assert.equal(getPool(db, { ...selected, mode: 'explore' }).visible.length, 1);
  assert.equal(getPool(db, { ...selected, mode: 'explore' }).evaluationById.a.status, 'unknown');
});

test('one documented conflict excludes even when other requirements are UNKNOWN', () => {
  const a = food('a', { ingredients: [beef], evaluations: { E001: negative } });
  const db = data([a]);
  const selected = state({ selectedOptions: ['E001', 'A001'], mode: 'explore' });
  const result = evaluateFood(a, selected, db);
  assert.equal(result.status, 'fail');
  assert.deepEqual(result.requirements.map(item => item.result), ['FALSE', 'UNKNOWN']);
  assert.equal(getPool(db, selected).visible.length, 0);
  assert.equal(result.reasons[0].profileId, 'REF_E001_v1');
});

test('an unresolved ingredient origin remains UNKNOWN and is held from exploration', () => {
  const a = food('a', { ingredients: [beef], possibleExclusions: { E001: { ingredientIds: ['I_beef'], evidenceUrls: [source] } } });
  const selected = state({ selectedOptions: ['E001'], mode: 'explore' });
  const verdict = evaluateFood(a, selected, data([a]));
  assert.equal(verdict.status, 'unknown');
  assert.equal(verdict.reasons[0].type, 'ingredient_origin_unresolved');
  assert.equal(getPool(data([a]), selected).visible.length, 0);
});

test('reusing a profile ID with different parameters cannot reuse its FALSE', () => {
  const a = food('a', { ingredients: [beef], evaluations: { E001: negative } });
  const db = data([a]);
  db.profiles = [{ ...veganProfile, parameters: { excluded: 'only honey' } }];
  const result = evaluateFood(a, state({ selectedOptions: ['E001'] }), db);
  assert.equal(result.status, 'unknown');
  assert.equal(result.reasons[0].type, 'unconfigured_research_conflict_avoided');
  assert.equal(result.excludedFromExploration, true);
});

test('broad option cannot accept an unreviewed regional profile solely by option ID', () => {
  const a = food('a', { ingredients: [beef], evaluations: { E001: { ...negative, profileId: 'unreviewed' } } });
  const db = data([a]);
  db.profiles.push({ ...veganProfile, id: 'unreviewed' });
  assert.equal(evaluateFood(a, state({ selectedOptions: ['E001'] }), db).status, 'unknown');
  assert.equal(profileMatchesPolicy({ ...veganProfile, optionId: 'E002' }, 'E001'), false);
});

test('source TRUE cannot become a complete-condition clearance', () => {
  const a = food('a', { ingredients: [beef], evaluations: { E001: { ...negative, result: 'TRUE' } } });
  assert.equal(evaluateFood(a, state({ selectedOptions: ['E001'] }), data([a])).status, 'unknown');
});

test('a changed or unsupported ingredient assertion cannot uphold a dietary FALSE', () => {
  for (const patch of [{ status: 'unclear' }, { presence: 'optional' }, { choiceGroupId: 'choice1', choiceOperator: 'OR' }, { unresolvedAlternatives: true }]) {
    const a = food('a', { ingredients: [{ ...beef, ...patch }], evaluations: { E001: negative } });
    assert.equal(evaluateFood(a, state({ selectedOptions: ['E001'] }), data([a])).status, 'unknown');
    assert.equal(getPool(data([a]), state({ selectedOptions: ['E001'], mode: 'explore' })).visible.length, 0);
  }
  const a = food('a', { ingredients: [beef], evaluations: { E001: { ...negative, evidenceUrls: ['https://example.com'] } } });
  assert.equal(evaluateFood(a, state({ selectedOptions: ['E001'] }), data([a])).status, 'unknown');
});

test('exact ingredient exclusion does not expand navigation groups or infer absence', () => {
  const a = food('a', { ingredients: [beef] });
  assert.equal(evaluateFood(a, state({ excludedTerms: ['beef'] }), data([a])).status, 'fail');
  assert.equal(evaluateFood(a, state({ excludedTerms: ['lamb'] }), data([a])).status, 'unknown');
  assert.equal(evaluateFood(a, state({ excludedTerms: ['missing'] }), data([a])).status, 'unknown');
});

test('optional/typical/variant/OR exact matches stay UNKNOWN while withheld from exploration', () => {
  for (const patch of [{ presence: 'optional' }, { presence: 'typical' }, { presence: 'variant_only' }, { choiceGroupId: 'choice1', choiceOperator: 'OR' }]) {
    const a = food('a', { ingredients: [{ ...beef, ...patch }] });
    const selected = state({ excludedTerms: ['beef'], mode: 'explore' });
    const result = evaluateFood(a, selected, data([a]));
    assert.equal(result.status, 'unknown');
    assert.equal(result.excludedFromExploration, true);
    assert.equal(result.reasons[0].type, 'possible_ingredient_avoided');
    assert.equal(getPool(data([a]), selected).visible.length, 0);
  }
});

test('country/category/search apply together and held identities never enter roulette', () => {
  const foods = [food('a'), food('b', { countries: ['JP'] }), food('c', { categories: ['bread'] }), food('d', { identityStatus: 'unclear' })];
  assert.deepEqual(getPool(data(foods), state({ category: 'soup' })).visible.map(item => item.id), ['a']);
  assert.deepEqual(getPool(data(foods), state({ country: 'JP', search: 'food B' })).visible.map(item => item.id), ['b']);
  assert.equal(getPool(data(foods), state({ mode: 'explore' })).excluded.length, 1);
});

test('sanitization strips stale IDs and executable keys while preserving a blocking indicator', () => {
  const db = data([food('a')]);
  const result = sanitizeState({ selectedOptions: ['E001', '<img onerror=alert(1)>', 'E001'], excludedTerms: ['missing'], saved: ['a', 'unknown'], history: ['a', 'a'], country: 'invalid', mode: 'bypass', mapCity: ' Seoul\u0000 ', executable: 'bad' }, db);
  assert.deepEqual(result.selectedOptions, ['E001']);
  assert.deepEqual(result.excludedTerms, []);
  assert.equal(result.invalidSelectionCount, 2);
  assert.equal(result.country, 'KR');
  assert.equal(result.mode, 'strict');
  assert.equal(result.mapCity, 'Seoul');
  assert.equal(result.executable, undefined);
  assert.deepEqual(result.saved, ['a']);
  assert.deepEqual(result.history, ['a']);
  assert.equal(getPool(db, result).visible.length, 0);
  assert.equal(sanitizeState(result, db).invalidSelectionCount, 2);
});

test('corrupt/inaccessible storage fails closed, missing storage starts fresh, saving is bounded to state fields', () => {
  const db = data([food('a')]);
  assert.equal(readState({ getItem: () => '{bad json' }, db).invalidSelectionCount, 1);
  assert.equal(readState({ getItem: () => { throw new Error('blocked'); } }, db).invalidSelectionCount, 1);
  assert.equal(readState({ getItem: () => null }, db).invalidSelectionCount, 0);
  const memory = new Map();
  const storage = { getItem: key => memory.get(key), setItem: (key, val) => memory.set(key, val) };
  assert.equal(saveState(storage, state({ saved: ['a'], html: '<script>' })), true);
  assert.equal(JSON.parse(memory.get(STORAGE_KEY)).html, undefined);
  assert.deepEqual(readState(storage, db).saved, ['a']);
  assert.equal(saveState({ setItem: () => { throw new Error('full'); } }, state()), false);
});

test('roulette gives families equal intervals before selecting members and skips immediate repeats', () => {
  const a = food('a', { familyId: 'A' }), b = food('b', { familyId: 'A' }), c = food('c', { familyId: 'A' }), d = food('d', { familyId: 'B' });
  const pool = { visible: [a, b, c, d] };
  const values = [0.49, 0.99];
  assert.equal(pickFood(pool, { random: () => values.shift() }).id, 'c');
  assert.equal(pickFood(pool, { random: () => 0.5 }).id, 'd');
  assert.equal(pickFood({ visible: [a, d] }, { lastId: 'a', random: () => 0 }).id, 'd');
  assert.equal(pickFood({ visible: [a] }, { lastId: 'a', random: () => 0 }).id, 'a');
  assert.equal(pickFood({ visible: [] }), null);
  assert.equal(pickFood(pool, { random: () => 1 }).id, 'd');
});

test('Maps encodes Unicode and ampersands, preserves named variants, and never invents current country/location', () => {
  const a = food('a', { nameEn: 'Fish & chips', mapQuery: 'Fish & chips', localNames: [{ text: '생선 & 감자', language: 'ko' }] });
  let url = new URL(buildMapsUrl(a));
  assert.equal(url.origin, 'https://www.google.com');
  assert.equal(url.pathname, '/maps/search/');
  assert.equal(url.searchParams.get('api'), '1');
  assert.equal(url.searchParams.get('query'), 'Fish & chips');
  assert.equal(url.searchParams.size, 2);
  url = new URL(buildMapsUrl(a, { city: '서울 & 부산', language: 'local' }));
  assert.equal(url.searchParams.get('query'), '생선 & 감자 Fish & chips 서울 & 부산');
  const variant = { ...a, familyId: 'parent', mapQuery: 'Specific fish & chips variant' };
  assert.match(new URL(buildMapsUrl(variant, { language: 'local' })).searchParams.get('query'), /Specific fish & chips variant/);
});

test('unsupported or unmatched personal scope preserves documented research conflicts as UNKNOWN holds', () => {
  const a = food('a', { ingredients: [beef], evaluations: { A001: { ...negative, profileId: 'unconfigured_scope' } } });
  const selected = state({ selectedOptions: ['A001'], mode: 'explore' });
  const result = evaluateFood(a, selected, data([a]));
  assert.equal(result.status, 'unknown');
  assert.equal(result.reasons[0].type, 'unconfigured_research_conflict_avoided');
  assert.equal(result.excludedFromExploration, true);
  assert.equal(getPool(data([a]), selected).visible.length, 0);
  const unsupported = food('b', { evaluations: { A001: { ...negative, profileId: 'unconfigured_scope' } } });
  const missingProof = evaluateFood(unsupported, selected, data([unsupported]));
  assert.equal(missingProof.status, 'unknown');
  assert.equal(missingProof.excludedFromExploration, true);
});

test('real corrected regional names survive local Maps, native query has an English alternative, peanut conflict is held', async () => {
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url), 'utf8'));
  for (const id of ['WP_D192', 'WP_D031']) {
    const item = catalog.foods.find(entry => entry.id === id);
    const localQuery = new URL(buildMapsUrl(item, { language: 'local' })).searchParams.get('query');
    assert.ok(localQuery.includes(item.nameEn), `${id} keeps scoped English name`);
    assert.ok(localQuery.includes(item.localNames[0].text), `${id} keeps local name`);
  }
  const kungPao = catalog.foods.find(entry => entry.id === 'WP_D198');
  assert.equal(new URL(buildMapsUrl(kungPao, { language: 'en' })).searchParams.get('query'), 'Kung Pao chicken');
  const selected = state({ country: 'CN', selectedOptions: ['A003'], mode: 'explore' });
  const result = evaluateFood(kungPao, selected, catalog);
  assert.equal(result.status, 'unknown');
  assert.equal(result.excludedFromExploration, true);
  assert.equal(result.reasons[0].type, 'unconfigured_research_conflict_avoided');
  assert.ok(!getPool(catalog, selected).visible.some(item => item.id === kungPao.id));
});

test('public policy only grants negative screening to the nine reviewed scopes', () => {
  assert.equal(getOptionPolicy('E001').screeningSupported, true);
  assert.equal(getOptionPolicy('A001').screeningSupported, false);
  assert.equal(getOptionPolicy('__proto__').screeningSupported, false);
  assert.equal(getOptionPolicy('E001').positiveSuitabilitySupported, false);
});

test('real catalog keeps all 119 selections active without introducing any strict positive claims', async () => {
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url), 'utf8'));
  assert.equal(catalog.options.length, 119);
  assert.equal(catalog.profiles.length, 248);
  const kr = getPool(catalog, state());
  assert.ok(kr.visible.length > 20);
  const allSelected = state({ selectedOptions: catalog.options.map(item => item.id) });
  const result = evaluateFood(kr.visible[0], allSelected, catalog);
  assert.equal(result.requirements.length, 119);
  assert.ok(result.status === 'unknown' || result.status === 'fail');
  for (const country of catalog.countries) {
    const pool = getPool(catalog, state({ country: country.code, selectedOptions: ['E001'] }));
    assert.equal(pool.visible.length, 0, `No synthesized vegan TRUE for ${country.code}`);
    assert.equal(pool.eligible.length, 0);
    assert.ok(pool.all.length > 0);
  }
  assert.ok(kr.visible.some(item => evaluateFood(item, state({ selectedOptions: ['E001'] }), catalog).status === 'fail'));
});

test('destination meal search uses the locally documented name and the selected city', () => {
  const food = {
    nameEn: 'Moules-frites', mapQuery: 'Moules-frites Belgium',
    diningReviews: { NL: { destinationMapQuery: { en: 'mussels and fries', local: 'mosselen met friet' } } }
  };
  const query = options => new URL(buildMapsUrl(food, options)).searchParams.get('query');
  assert.equal(query({country:'NL', city:'Yerseke'}), 'mussels and fries Yerseke');
  assert.equal(query({country:'NL', language:'local'}), 'mosselen met friet mussels and fries');
  assert.equal(query({country:'BE'}), 'Moules-frites Belgium');
});
