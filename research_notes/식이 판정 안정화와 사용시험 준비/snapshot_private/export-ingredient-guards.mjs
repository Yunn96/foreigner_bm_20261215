import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { buildIngredientGuards, applyIngredientGuards } from '../src/ingredient-guards.js';

const root = new URL('../../../', import.meta.url);
const notes = new URL('research_notes/식이 판정 안정화와 사용시험 준비/', root);
const dataDir = new URL('../public/data/', import.meta.url);
const read = async url => JSON.parse(await readFile(url, 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
// A separate, frozen review manifest prevents an export from approving new
// assertions merely because their spelling still matches a reviewed rule.
const manifest = await read(new URL('ingredient_guard_inputs.json', notes));
if (manifest.status !== 'FROZEN') throw Error('Ingredient guard inputs are not frozen');
const required = ['catalog.json', 'meal-scope-country.json', 'dining-scope-census.json', 'dietary-corrections.json']
  .map(file => `mvp/food-roulette/public/data/${file}`)
  .concat(['research_notes/식이 판정 안정화와 사용시험 준비/source_read_rules.json']);
if (manifest.ruleAmendment) required.push(manifest.ruleAmendment);
for (const relative of required) {
  if (hash(await readFile(new URL(relative, root))) !== manifest.inputs?.[relative]) throw Error(`Reviewed ingredient input changed: ${relative}`);
}
const base = applyDietaryCorrections(applyDiningScope(applyMealScope(await read(new URL('catalog.json', dataDir)),
  await read(new URL('meal-scope-country.json', dataDir))), await read(new URL('dining-scope-census.json', dataDir))),
  await read(new URL('dietary-corrections.json', dataDir)));
let ruleDocument = await read(new URL('source_read_rules.json', notes));
if (manifest.ruleAmendment) {
  const amendment = await read(new URL(manifest.ruleAmendment, root));
  if (amendment.frozenRulesSha256 !== manifest.inputs['research_notes/식이 판정 안정화와 사용시험 준비/source_read_rules.json']) throw Error('Rule amendment is based on another review');
  if (amendment.newSourceReads !== 0 || !Array.isArray(amendment.rules)) throw Error('Unexpected rule amendment scope');
  ruleDocument = { ...ruleDocument, scope: `${ruleDocument.scope} Four exact literal links added from the same frozen definitions before holdout.`,
    rules: [...ruleDocument.rules, ...amendment.rules] };
}
const overlay = buildIngredientGuards(base, ruleDocument);
overlay.provenance = { manifest: 'ingredient_guard_inputs.json', inputs: manifest.inputs };
const runtime = applyIngredientGuards(base, overlay);
const serialized = JSON.stringify(overlay, null, 2) + '\n';
const target = new URL('ingredient-guards.json', dataDir);
if (process.argv.includes('--check')) {
  if (await readFile(target, 'utf8') !== serialized) throw Error('Ingredient guards differ from frozen review');
} else await writeFile(target, serialized);
console.log(JSON.stringify({ populationFoods: runtime.foods.length, ...runtime.ingredientGuardMeta, checkOnly: process.argv.includes('--check') }));
