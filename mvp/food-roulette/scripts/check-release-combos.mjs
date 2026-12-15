// BiteTrip 1.0 release check for combined dietary conditions.
// For every country, both menus (local meals / all foods) and every combination of one to three of
// the nine automatically judged conditions it verifies that
//   • the default (strict) draw contains only foods whose single, country-matched recipe meets ALL
//     selected conditions, and never an unverified food;
//   • unverified foods only appear in the explicit explore mode;
//   • adding a condition never adds a candidate;
//   • every candidate can actually be drawn, and an empty pool draws nothing.
//   node scripts/check-release-combos.mjs   → prints the summary and writes release/1.0/combo-check.json
import {mkdirSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {loadReleaseData, RELEASE} from './release-manifest.mjs';

export function subsets(items, maxSize) {
  const out = [];
  const walk = (start, picked, size) => {
    if (picked.length === size) { out.push([...picked]); return; }
    for (let i = start; i < items.length; i++) { picked.push(items[i]); walk(i + 1, picked, size); picked.pop(); }
  };
  for (let size = 1; size <= maxSize; size++) walk(0, [], size);
  return out;
}

export function checkPool(pool, explore, selected, country, {getDrawCandidates, pickFood}) {
  const problems = [];
  const where = `${country} [${selected.join('+')}]`;
  if (pool.mode !== 'strict') problems.push(`${where}: default draw is not strict`);
  if (pool.visible.some(food => pool.unknown.includes(food))) problems.push(`${where}: unknown food in the default draw`);
  const exploreIds = new Set(explore.visible.map(food => food.id));
  const candidates = getDrawCandidates(pool);
  for (const food of candidates) {
    const evaluation = pool.evaluationById[food.id];
    const recipe = evaluation?.recipe;
    if (evaluation?.status !== 'pass') problems.push(`${where}: ${food.id} drawn with status ${evaluation?.status}`);
    if (!recipe) { problems.push(`${where}: ${food.id} drawn without a recipe`); continue; }
    if (recipe.countries && !recipe.countries.includes(country)) problems.push(`${where}: ${food.id} recipe ${recipe.id} not recorded for ${country}`);
    const missing = selected.filter(id => !recipe.matches.includes(id));
    if (missing.length) problems.push(`${where}: ${food.id} recipe ${recipe.id} misses ${missing.join(',')}`);
    if (!exploreIds.has(food.id)) problems.push(`${where}: ${food.id} missing from explore mode`);
  }
  // Family first, then member — feed the engine the midpoint of each slot so every candidate is reached.
  const families = new Map();
  for (const food of candidates) {
    const key = food.drawFamilyId || food.familyId || food.id;
    if (!families.has(key)) families.set(key, []);
    families.get(key).push(food);
  }
  const groups = [...families.values()];
  let draws = 0;
  for (const [i, family] of groups.entries()) for (const [j, food] of family.entries()) {
    const choices = [(i + 0.5) / groups.length, (j + 0.5) / family.length];
    const won = pickFood(pool, {random: () => choices.shift()});
    if (won?.id !== food.id) problems.push(`${where}: ${food.id} cannot be drawn`);
    draws++;
  }
  if (!candidates.length && pickFood(pool, {random: Math.random}) !== null) problems.push(`${where}: empty pool still drew a food`);
  return {problems, draws};
}

export function checkCombos(data, engine, options, {maxSize = 3, countries = null} = {}) {
  const {DEFAULT_STATE, getPool, getDrawCandidates} = engine;
  const combos = subsets(options, maxSize);
  const summary = {pools: 0, draws: 0, zeroPools: 0, zeroWithUnverified: 0, problems: [], zeroSingles: {}};
  for (const {code: country} of data.countries) for (const foodScope of ['everyday', 'all']) {
    if (countries && !countries.includes(country)) continue;
    const ids = new Map();
    for (const selected of combos) {
      const state = {...DEFAULT_STATE, country, foodScope, selectedOptions: selected};
      const pool = getPool(data, state);
      const explore = getPool(data, {...state, mode: 'explore'});
      const {problems, draws} = checkPool(pool, explore, selected, country, engine);
      summary.problems.push(...problems);
      summary.draws += draws;
      const candidates = getDrawCandidates(pool).map(food => food.id);
      ids.set(selected.join('+'), new Set(candidates));
      for (const id of selected) {
        if (selected.length === 1) break;
        const smaller = ids.get(selected.filter(other => other !== id).join('+'));
        const extra = candidates.filter(food => !smaller.has(food));
        if (extra.length) summary.problems.push(`${country} [${selected.join('+')}]: adds ${extra.join(',')} beyond [${selected.filter(o => o !== id).join('+')}]`);
      }
      if (!candidates.length) {
        summary.zeroPools++;
        if (explore.visible.length) summary.zeroWithUnverified++;
        if (selected.length === 1) (summary.zeroSingles[`${country}/${foodScope}`] ??= []).push(selected[0]);
      }
      summary.pools++;
    }
  }
  return summary;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const {data, engine, options} = await loadReleaseData(app);
  const summary = checkCombos(data, engine, options, {maxSize: 3});
  const report = {release: RELEASE.version, dataAsOf: RELEASE.dataAsOf, checkedAt: new Date().toISOString(), options, maxConditions: 3,
    ...summary, problems: summary.problems.slice(0, 200), problemCount: summary.problems.length};
  mkdirSync(join(app, 'release/1.0'), {recursive: true});
  writeFileSync(join(app, 'release/1.0/combo-check.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({pools: report.pools, draws: report.draws, zeroPools: report.zeroPools, zeroWithUnverified: report.zeroWithUnverified, problems: report.problemCount}));
  if (report.problemCount) process.exitCode = 1;
}
