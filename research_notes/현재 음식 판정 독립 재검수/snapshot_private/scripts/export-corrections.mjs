import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections, CORRECTION_POLICY_VERSION } from '../src/corrections.js';

const root = new URL('../../../', import.meta.url);
const notes = new URL('research_notes/음식 판정 교정과 재검증/', root);
const dataDir = new URL('../public/data/', import.meta.url);
const read = async url => JSON.parse(await readFile(url, 'utf8'));
const base = applyDiningScope(applyMealScope(await read(new URL('catalog.json', dataDir)),
  await read(new URL('meal-scope-country.json', dataDir))), await read(new URL('dining-scope-census.json', dataDir)));
const byId = new Map(base.foods.map(food => [food.id, food]));
const auditedBase = await read(new URL('research_notes/음식 데이터 독립 표본 검수/runtime_before.json', root));
const auditedById = new Map(auditedBase.foods.map(food => [food.id, food]));
const checkOnly = process.argv.includes('--check');
const files = process.argv.slice(2).filter(arg => arg !== '--check');
if (!files.length) throw Error('Provide reviewed proposal filenames in application order');
const foods = new Map(), terms = new Map(), provenance = [];
for (const file of files) {
  if (!/^[a-z0-9_-]+\.json$/.test(file)) throw Error('Proposal filename must be local to correction notes');
  const bytes = await readFile(new URL(file, notes));
  const proposal = JSON.parse(bytes);
  provenance.push({ file, sha256: createHash('sha256').update(bytes).digest('hex') });
  for (const term of proposal.terms || []) {
    if (terms.has(term.id) && JSON.stringify(terms.get(term.id)) !== JSON.stringify(term)) throw Error('Conflicting term proposal');
    terms.set(term.id, term);
  }
  for (const incoming of proposal.foods) {
    const original = byId.get(incoming.foodId);
    if (!original || incoming.compositionId !== original.compositionId) throw Error('Unmatched proposed food');
    // Never stamp today's changed ingredients as the expected input for an old
    // source review merely by rerunning the exporter. Re-review/rebase explicitly.
    const audited = auditedById.get(incoming.foodId);
    for (const field of ['compositionId', 'nameEn', 'scope', 'ingredients', 'sourceUrls']) {
      if (!audited || JSON.stringify(original[field]) !== JSON.stringify(audited[field])) throw Error(`Audited composition changed: ${incoming.foodId}/${field}`);
    }
    const reads = [...(proposal.sourceReads || []), ...(proposal.sources || []), ...(incoming.sourceReads || [])];
    for (const decision of incoming.decisions || []) {
      if (!decision.evidenceUrls?.length || decision.evidenceUrls.some(url => !reads.some(read => read.url === url && read.status === 'read'))) {
        throw Error(`Unread correction evidence: ${incoming.foodId}/${decision.optionId}`);
      }
    }
    const patch = foods.get(original.id) || {
      foodId: original.id, compositionId: original.compositionId, expectedNameEn: original.nameEn,
      expectedIngredients: original.ingredients, addIngredients: [], ingredientPatches: [], decisions: [], sourceReads: [],
    };
    for (const field of ['scopeNoteKo', 'scopeNoteEn', 'nameKo', 'nameEn', 'mapQueryEnglish']) {
      if (incoming[field] && !(file === 'pattern_repairs_proposed.json' && foods.has(original.id) && field.startsWith('scopeNote'))) patch[field] = incoming[field];
    }
    if (incoming.resolutionMode === 'explicit_existing_composition' && incoming.nameEn) patch.mapQueryEnglish = incoming.nameEn;
    for (const field of ['addIngredients', 'ingredientPatches']) for (const row of incoming[field] || []) {
      const existing = patch[field].find(item => item.id === row.id);
      if (existing && JSON.stringify(existing) !== JSON.stringify(row)) throw Error(`Conflicting ingredient proposals: ${row.id}`);
      if (!existing) patch[field].push(row);
    }
    for (const row of incoming.decisions || []) {
      if (patch.decisions.some(item => item.optionId === row.optionId)) throw Error(`Duplicate option proposal: ${original.id}/${row.optionId}`);
      patch.decisions.push({ ...row, id: `R36_${original.id}_${row.optionId}`, ...(row.kind === 'unknown' ? { hold: true } : {}) });
    }
    patch.sourceReads.push(...reads);
    foods.set(original.id, patch);
  }
}
const overlay = { schemaVersion: 1, policyVersion: CORRECTION_POLICY_VERSION, reviewDate: '2026-11-04',
  provenance, terms: [...terms.values()], foods: [...foods.values()] };
const runtime = applyDietaryCorrections(base, overlay);
const serialized = `${JSON.stringify(overlay, null, 2)}\n`;
if (checkOnly) {
  if (await readFile(new URL('dietary-corrections.json', dataDir), 'utf8') !== serialized) throw Error('Correction export differs from the applied layer');
} else await writeFile(new URL('dietary-corrections.json', dataDir), serialized);
console.log(JSON.stringify({ foods: runtime.foods.length, ...runtime.dietaryCorrectionMeta, proposals: files }));
