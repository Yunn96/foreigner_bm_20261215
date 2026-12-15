import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeState,
  encodeState,
  decodeState,
  stateFromEntries,
  applyPreset,
} from './state.js';

const EMPTY = { restrictions: [], dish: 'any', group: false };

test('normalizeState fills defaults for missing input', () => {
  assert.deepEqual(normalizeState(undefined), EMPTY);
  assert.deepEqual(normalizeState({}), EMPTY);
});

test('normalizeState orders, de-duplicates and drops unknown restrictions (spec 3-1)', () => {
  const state = normalizeState({ restrictions: ['pungent', 'beef', 'meat', 'meat'] });
  assert.deepEqual(state.restrictions, ['meat', 'pungent']);
});

test('normalizeState falls back to "any" for an unknown dish', () => {
  assert.equal(normalizeState({ dish: 'pizza' }).dish, 'any');
  assert.equal(normalizeState({ dish: 'gimbap' }).dish, 'gimbap');
});

test('normalizeState only treats group === true as on', () => {
  assert.equal(normalizeState({ group: 'yes' }).group, false);
  assert.equal(normalizeState({ group: true }).group, true);
});

test('encodeState writes r, d, g in spec 3-8 form', () => {
  const query = encodeState({ restrictions: ['egg', 'meat'], dish: 'bibimbap', group: true });
  assert.equal(query, 'r=meat,egg&d=bibimbap&g=1');
});

test('encodeState leaves out default values', () => {
  assert.equal(encodeState(EMPTY), '');
  assert.equal(encodeState({ restrictions: ['pungent'], dish: 'any', group: false }), 'r=pungent');
});

test('decodeState reads a query with or without the leading "?"', () => {
  const expected = { restrictions: ['meat', 'egg'], dish: 'bibimbap', group: true };
  assert.deepEqual(decodeState('?r=meat,egg&d=bibimbap&g=1'), expected);
  assert.deepEqual(decodeState('r=meat,egg&d=bibimbap&g=1'), expected);
});

test('decodeState accepts percent-encoded commas', () => {
  assert.deepEqual(decodeState('?r=meat%2Cegg').restrictions, ['meat', 'egg']);
});

test('decodeState drops invalid values instead of failing (spec 3-8)', () => {
  assert.deepEqual(decodeState('?r=meat,beef,,egg&d=pizza&g=yes'), {
    restrictions: ['meat', 'egg'],
    dish: 'any',
    group: false,
  });
  assert.deepEqual(decodeState(''), EMPTY);
});

test('decodeState(encodeState(state)) returns the same state', () => {
  const state = { restrictions: ['seafood', 'dairy', 'pungent'], dish: 'sundubu', group: true };
  assert.deepEqual(decodeState(encodeState(state)), state);
});

test('stateFromEntries reads form fields r, d and g', () => {
  const entries = [['r', 'egg'], ['r', 'meat'], ['d', 'gimbap'], ['g', '1'], ['other', 'x']];
  assert.deepEqual(stateFromEntries(entries), {
    restrictions: ['meat', 'egg'],
    dish: 'gimbap',
    group: true,
  });
  assert.deepEqual(stateFromEntries([]), EMPTY);
});

test('applyPreset vegan turns on the four animal-product rows and keeps pungent, dish, group', () => {
  const before = { restrictions: ['pungent'], dish: 'gimbap', group: true };
  assert.deepEqual(applyPreset(before, 'vegan'), {
    restrictions: ['meat', 'seafood', 'egg', 'dairy', 'pungent'],
    dish: 'gimbap',
    group: true,
  });
});

test('applyPreset vegetarian turns egg and dairy off (spec 3-9)', () => {
  const before = { restrictions: ['egg', 'dairy', 'pungent'], dish: 'any', group: false };
  assert.deepEqual(applyPreset(before, 'vegetarian').restrictions, ['meat', 'seafood', 'pungent']);
});

test('applyPreset does not mutate its input', () => {
  const before = { restrictions: ['egg'], dish: 'any', group: false };
  applyPreset(before, 'vegan');
  assert.deepEqual(before, { restrictions: ['egg'], dish: 'any', group: false });
});

test('applyPreset with an unknown preset leaves the selection unchanged', () => {
  const before = { restrictions: ['egg', 'pungent'], dish: 'any', group: false };
  assert.deepEqual(applyPreset(before, 'keto'), before);
});
