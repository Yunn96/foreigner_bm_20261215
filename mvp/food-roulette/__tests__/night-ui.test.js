import test from 'node:test';
import assert from 'node:assert/strict';
import { statsModel, summaryModel, drawModel, stageChip, filterKey, scopeCounts, artNote } from '../src/night-ui.js';

const base = {
  language: 'ko', spinning: false, history: 0,
  country: { code: 'KR', name: '한국', flag: '🇰🇷', total: 81, everyday: 69 },
  foodScope: 'everyday', mode: 'strict', filtered: false, canExplore: false, exploring: false,
  counts: { all: 69, visible: 69, eligible: 69, unknown: 0, excluded: 0, draw: 69 },
  selections: [],
  spin: { disabled: false, label: '오늘의 메뉴 뽑기', note: '' },
  result: null,
};
const view = patch => ({ ...base, ...patch, counts: { ...base.counts, ...patch.counts }, country: { ...base.country, ...patch.country } });

test('stats separate the country collection from the drawable candidates', () => {
  const s = statsModel(view({ filtered: true, selections: [{ kind: 'option', id: 'E001', label: '비건' }], counts: { visible: 2, eligible: 2, unknown: 7, excluded: 60, draw: 2 } }));
  assert.equal(s.place, '🇰🇷 한국');
  assert.equal(s.collection, '수록 음식 81개 · 현지인의 한 끼 69개');
  assert.equal(s.count, 2);
  assert.equal(s.label, '지금 조건으로 뽑을 수 있는 후보');
  assert.match(s.detail, /확정 2개/);
  assert.match(s.detail, /미확인 7개는 추첨 제외/);
});

test('stats say when the last pick sits out the next draw', () => {
  assert.match(statsModel(view({ counts: { visible: 4, draw: 3 } })).detail, /다음 추첨 3개\(직전 음식 제외\)$/);
  assert.match(statsModel(view({ language: 'en', counts: { visible: 4, draw: 3 } })).detail, /next draw 3 \(last pick sits out\)$/);
  assert.doesNotMatch(statsModel(view({ counts: { visible: 1, draw: 1 } })).detail, /다음 추첨/);
});

test('stats describe mixed candidates while exploring unverified foods', () => {
  const s = statsModel(view({ filtered: true, mode: 'explore', exploring: true, counts: { visible: 6, eligible: 0, unknown: 6, excluded: 53 } }));
  assert.equal(s.count, 6);
  assert.match(s.detail, /확정 0개 · 확인 필요 6개/);
});

test('stats in English use English wording and the full-collection label', () => {
  const s = statsModel(view({ language: 'en', foodScope: 'all', country: { name: 'Korea' }, counts: { visible: 81, draw: 81 } }));
  assert.equal(s.collection, '81 foods recorded · 69 local meals');
  assert.equal(s.label, 'Candidates you can draw now');
  assert.equal(s.detail, 'All foods · no dietary filter');
});

test('summary lists the menu scope and every selected condition', () => {
  const s = summaryModel(view({ selections: [{ kind: 'option', id: 'E001', label: '비건' }, { kind: 'term', id: 'T9', label: '마늘' }] }));
  assert.equal(s.scope, '현지인의 한 끼');
  assert.deepEqual(s.items.map(item => item.label), ['비건', '마늘 제외']);
  assert.equal(s.items[0].attr, 'data-option');
  assert.equal(s.items[1].attr, 'data-term');
  assert.equal(summaryModel(view({})).empty, '식이조건 없음');
});

test('draw model mirrors the main button and shows the reason when nothing can be drawn', () => {
  const ready = drawModel(view({ counts: { visible: 4, draw: 3 } }));
  assert.equal(ready.disabled, false);
  assert.equal(ready.count, '후보 4개');
  const blocked = drawModel(view({ filtered: true, counts: { visible: 0, eligible: 0, unknown: 6, draw: 0 }, canExplore: true, spin: { disabled: true, label: '오늘의 메뉴 뽑기', note: '조건 충족 확인 0개 · 제외·보류 53개 · 미확인 6개.' } }));
  assert.equal(blocked.disabled, true);
  assert.equal(blocked.reason, '조건 충족 확인 0개 · 제외·보류 53개 · 미확인 6개.');
  assert.equal(blocked.canExplore, true);
  assert.equal(drawModel(view({ spinning: true, spin: { disabled: true, label: '고르는 중…', note: '' } })).disabled, true);
  const rule = drawModel(view({ filtered: true, counts: { visible: 0, draw: 0 }, spin: { disabled: true, label: '오늘의 메뉴 뽑기', note: '기준을 고르면…', configure: '한 끼 기준 고르기' } }));
  assert.equal(rule.configure, '한 끼 기준 고르기');
  assert.equal(drawModel(view({ spin: { disabled: false, label: 'x', note: '', configure: '' } })).configure, '');
});

test('stage chip marks unverified results and documented recipe matches', () => {
  assert.equal(stageChip(view({})), null);
  assert.deepEqual(stageChip(view({ filtered: true, exploring: true, result: { id: 'a', status: 'unknown', recipe: false } })), { tone: 'unknown', text: '확인 필요 · 재료를 직접 확인하세요' });
  assert.equal(stageChip(view({ result: { id: 'a', status: 'unknown', recipe: false } })), null, 'no dietary filter, no dietary chip');
  assert.deepEqual(stageChip(view({ filtered: true, result: { id: 'a', status: 'pass', recipe: true } })), { tone: 'pass', text: '선택한 조건을 충족한 조리법' });
  const both = [{ kind: 'option', id: 'E001', label: '비건' }, { kind: 'option', id: 'P008', label: '마늘·양파·파류 제외' }];
  assert.deepEqual(stageChip(view({ filtered: true, selections: both, result: { id: 'a', status: 'pass', recipe: true } })), { tone: 'pass', text: '비건 · 마늘·양파·파류 제외 충족 조리법' });
  assert.deepEqual(stageChip(view({ language: 'en', filtered: true, selections: [{ kind: 'option', id: 'E001', label: 'Vegan' }], result: { id: 'a', status: 'pass', recipe: true } })), { tone: 'pass', text: 'Recipe meets: Vegan' });
  assert.deepEqual(stageChip(view({ language: 'en', filtered: true, result: { id: 'a', status: 'unknown' } })), { tone: 'unknown', text: 'Needs checking · verify the ingredients' });
  assert.equal(stageChip(view({ spinning: true, result: { id: 'a', status: 'unknown' } })), null);
});

test('art note warns that the food illustration may not show the matched recipe', () => {
  assert.equal(artNote(view({})), null);
  assert.equal(artNote(view({ filtered: true, result: { id: 'a', status: 'pass', recipe: false } })), null);
  assert.match(artNote(view({ filtered: true, result: { id: 'a', status: 'pass', recipe: true } })), /대표 모습/);
  assert.match(artNote(view({ language: 'en', filtered: true, result: { id: 'a', status: 'pass', recipe: true } })), /illustration/);
});

test('filter key changes with country, scope, mode and selections only', () => {
  const a = filterKey(view({}));
  assert.equal(a, filterKey(view({ spinning: true, result: { id: 'x' } })));
  assert.notEqual(a, filterKey(view({ country: { code: 'JP' } })));
  assert.notEqual(a, filterKey(view({ foodScope: 'all' })));
  assert.notEqual(a, filterKey(view({ mode: 'explore' })));
  assert.notEqual(a, filterKey(view({ selections: [{ kind: 'option', id: 'E001' }] })));
});

test('scope counts label both menu scopes for the segmented control', () => {
  assert.deepEqual(scopeCounts(view({})), { everyday: '69', all: '81' });
  assert.deepEqual(scopeCounts(view({ country: { everyday: undefined } })), { everyday: '', all: '81' });
});
