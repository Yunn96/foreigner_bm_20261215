import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  RESTRICTIONS,
  DISHES,
  DEFAULT_DISH,
  PRESETS,
  STAFF_PROMPT,
  STAFF_REPLIES,
} from './options.js';

const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;

test('restrictions follow the fixed card order (spec 3-1)', () => {
  assert.deepEqual(
    RESTRICTIONS.map((r) => r.id),
    ['meat', 'seafood', 'egg', 'dairy', 'pungent'],
  );
});

test('every restriction has a label, hint, Korean line and English gloss', () => {
  for (const r of RESTRICTIONS) {
    for (const key of ['label', 'hint', 'ko', 'en']) {
      assert.ok(nonEmpty(r[key]), `${r.id}.${key}`);
    }
  }
});

test('dish ids are unique and include the default "any"', () => {
  const ids = DISHES.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(DEFAULT_DISH, 'any');
  assert.ok(ids.includes(DEFAULT_DISH));
});

test('every real dish has a Korean name and an English name; "any" has none', () => {
  for (const d of DISHES) {
    assert.ok(nonEmpty(d.label), `${d.id}.label`);
    if (d.id === DEFAULT_DISH) {
      assert.equal(d.ko, null);
      continue;
    }
    assert.match(d.ko, /^[가-힣]+$/, `${d.id}.ko`);
    assert.ok(nonEmpty(d.en), `${d.id}.en`);
  }
});

test('presets match spec 3-9', () => {
  const byId = Object.fromEntries(PRESETS.map((p) => [p.id, p.restrictions]));
  assert.deepEqual(byId, {
    vegan: ['meat', 'seafood', 'egg', 'dairy'],
    vegetarian: ['meat', 'seafood'],
  });
  for (const p of PRESETS) assert.ok(nonEmpty(p.label), `${p.id}.label`);
});

test('staff replies are the four answers of spec 3-7, each with English', () => {
  assert.deepEqual(
    STAFF_REPLIES.map((r) => r.id),
    ['yes', 'partial', 'other', 'no'],
  );
  for (const r of [STAFF_PROMPT, ...STAFF_REPLIES]) {
    assert.ok(nonEmpty(r.ko));
    assert.ok(nonEmpty(r.en));
  }
});
