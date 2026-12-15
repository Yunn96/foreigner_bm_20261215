import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {subsets, checkPool, checkCombos} from '../scripts/check-release-combos.mjs';
import {loadReleaseData} from '../scripts/release-manifest.mjs';

const app = fileURLToPath(new URL('../', import.meta.url));
let loaded;
const release = async () => (loaded ??= await loadReleaseData(app));

test('subsets lists every combination up to the requested size once', () => {
  assert.deepEqual(subsets(['a', 'b', 'c'], 2), [['a'], ['b'], ['c'], ['a', 'b'], ['a', 'c'], ['b', 'c']]);
  assert.equal(subsets(Array.from({length: 9}, (_, i) => i), 3).length, 9 + 36 + 84);
});

test('a strict pool fails the check when a candidate recipe misses one selected condition', () => {
  const food = {id: 'f1'};
  const pool = {visible: [food], eligible: [food], unknown: [], mode: 'strict', evaluationById: {f1: {status: 'pass', recipe: {id: 'r1', countries: ['KR'], matches: ['E001']}}}};
  const explore = {visible: [food]};
  const engine = {getDrawCandidates: p => [...p.visible], pickFood: (p, {random}) => p.visible[Math.floor(random() * p.visible.length)] ?? null};
  assert.deepEqual(checkPool(pool, explore, ['E001'], 'KR', engine), {problems: [], draws: 1});
  const {problems} = checkPool(pool, explore, ['E001', 'P008'], 'KR', engine);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /P008/);
});

test('a strict pool fails the check when an unverified food is mixed into the draw', () => {
  const food = {id: 'f1'};
  const pool = {visible: [food], eligible: [], unknown: [food], mode: 'strict', evaluationById: {f1: {status: 'unknown', recipe: null}}};
  const engine = {getDrawCandidates: p => [...p.visible], pickFood: () => food};
  assert.ok(checkPool(pool, {visible: [food]}, ['E001'], 'KR', engine).problems.some(line => /unknown|recipe/.test(line)));
});

test('Korea local meals: vegan + allium-free keeps kongguksu on one recipe meeting both', async () => {
  const {data, engine} = await release();
  const pool = engine.getPool(data, {...engine.DEFAULT_STATE, country: 'KR', foodScope: 'everyday', selectedOptions: ['E001', 'P008']});
  const kong = pool.visible.find(food => food.nameEn === 'Kong-guksu' || food.id === 'WP_D005');
  assert.ok(kong, 'kongguksu is a candidate');
  assert.deepEqual(['E001', 'P008'].filter(id => !pool.evaluationById[kong.id].recipe.matches.includes(id)), []);
});

// The full sweep (83 countries, ~5 minutes) runs as `node scripts/check-release-combos.mjs`.
test('the four release-scenario countries hold the rules for all one-to-three condition combinations', async () => {
  const {data, engine, options} = await release();
  const countries = ['KR', 'JP', 'LK', 'CN'];
  const summary = checkCombos(data, engine, options, {maxSize: 3, countries});
  assert.deepEqual(summary.problems, []);
  assert.equal(summary.pools, countries.length * 2 * (9 + 36 + 84));
  assert.ok(summary.draws > 0);
  assert.ok(summary.zeroPools > 0, 'some combinations legitimately have no confirmed candidate');
});
