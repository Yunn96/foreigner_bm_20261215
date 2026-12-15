import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections, CORRECTION_POLICY_VERSION } from '../src/corrections.js';

const root = new URL('../../../', import.meta.url);
const notes = new URL('research_notes/남은 식이 판정 후속 검수/', root);
const dataDir = new URL('../public/data/', import.meta.url);
const read = async url => JSON.parse(await readFile(url, 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const base = applyDiningScope(applyMealScope(await read(new URL('catalog.json', dataDir)),
  await read(new URL('meal-scope-country.json', dataDir))), await read(new URL('dining-scope-census.json', dataDir)));
const originals = new Map(base.foods.map(food => [food.id, food]));
const audited = await read(new URL('research_notes/음식 데이터 독립 표본 검수/runtime_before.json', root));
const auditedById = new Map(audited.foods.map(food => [food.id, food]));
const previousBytes = await readFile(new URL('previous_dietary-corrections.json', notes));
const historical = await read(new URL('previous_research_hashes.json', notes));
const previousFrozenPath = 'research_notes/음식 판정 교정과 재검증/snapshot_private/dietary-corrections.json';
if (hash(previousBytes) !== historical[previousFrozenPath]) throw Error('Previous correction layer changed');
const previous = JSON.parse(previousBytes);
applyDietaryCorrections(base, previous);
const foods = [...previous.foods], foodIds = new Set(foods.map(food => food.foodId));
const terms = [...previous.terms], termById = new Map([...base.terms, ...terms].map(term => [term.id, term]));
const provenance = [...previous.provenance, { file: 'previous_dietary-corrections.json', sha256: hash(previousBytes) }];
const files = ['proposals_a.json', 'proposals_b.json', 'proposals_population.json'];
for (const file of files) {
  const bytes = await readFile(new URL(file, notes));
  const proposal = JSON.parse(bytes);
  provenance.push({ file: `남은 식이 판정 후속 검수/${file}`, sha256: hash(bytes) });
  for (const term of proposal.terms || []) {
    if (termById.has(term.id)) {
      if (!same(termById.get(term.id), term)) throw Error(`Conflicting term: ${term.id}`);
    } else { terms.push(term); termById.set(term.id, term); }
  }
  for (const incoming of proposal.foods) {
    const original = originals.get(incoming.foodId), source = auditedById.get(incoming.foodId);
    if (!original || incoming.compositionId !== original.compositionId) throw Error('Unknown proposed composition');
    if (foodIds.has(original.id)) throw Error(`Overlapping review requires explicit reconciliation: ${original.id}`);
    // Rerunning the export must never silently approve changed source inputs.
    for (const key of ['compositionId', 'nameEn', 'scope', 'ingredients', 'sourceUrls']) {
      if (!source || !same(original[key], source[key])) throw Error(`Audited input changed: ${original.id}/${key}`);
    }
    const reads = [...(proposal.sourceReads || []), ...(proposal.sources || []), ...(incoming.sourceReads || [])];
    if (!incoming.decisions?.length) throw Error(`Empty proposed review: ${original.id}`);
    for (const decision of incoming.decisions) {
      if (decision.status !== 'source_reviewed' || !decision.evidenceUrls?.length
        || decision.evidenceUrls.some(url => !reads.some(record => record.url === url && record.status === 'read'))) {
        throw Error(`Unread or unreviewed correction: ${original.id}/${decision.optionId}`);
      }
    }
    const patch = {
      foodId: original.id, compositionId: original.compositionId,
      expectedNameEn: original.nameEn, expectedIngredients: original.ingredients,
      scopeNoteKo: incoming.scopeNoteKo, scopeNoteEn: incoming.scopeNoteEn,
      addIngredients: incoming.addIngredients || [], ingredientPatches: incoming.ingredientPatches || [],
      decisions: incoming.decisions.map(decision => ({ ...decision,
        id: `R37_${original.id}_${decision.optionId}`, ...(decision.kind === 'unknown' ? { hold: true } : {}) })),
      sourceReads: reads,
    };
    for (const key of ['nameKo', 'nameEn', 'mapQueryEnglish']) if (incoming[key]) patch[key] = incoming[key];
    if (incoming.resolutionMode === 'explicit_existing_composition' && incoming.nameEn) patch.mapQueryEnglish = incoming.nameEn;
    foods.push(patch); foodIds.add(original.id);
  }
}
const overlay = { schemaVersion: 1, policyVersion: CORRECTION_POLICY_VERSION,
  reviewDate: '2026-11-04', provenance, terms, foods };
const runtime = applyDietaryCorrections(base, overlay);
const serialized = `${JSON.stringify(overlay, null, 2)}\n`;
const target = new URL('dietary-corrections.json', dataDir);
if (process.argv.includes('--check')) {
  if (await readFile(target, 'utf8') !== serialized) throw Error('Followup export differs from applied layer');
} else await writeFile(target, serialized);
console.log(JSON.stringify({ foods: runtime.foods.length, previousReviewedFoods: previous.foods.length,
  ...runtime.dietaryCorrectionMeta, proposals: files, checkOnly: process.argv.includes('--check') }));
