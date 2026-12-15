// Read-only checks of source data and assets; only the validation report is updated.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { applyMealScope, applyDiningScope } from '../../../mvp/food-roulette/src/catalog.js';
import { applyDietaryCorrections } from '../../../mvp/food-roulette/src/corrections.js';
import { applyIngredientGuards } from '../../../mvp/food-roulette/src/ingredient-guards.js';
import { applyIngredientDetails } from '../../../mvp/food-roulette/src/ingredient-details.js';
import { indexFoodArt } from '../../../mvp/food-roulette/src/food-art.js';

const root = new URL('../../../', import.meta.url);
const folder = new URL('./', import.meta.url);
const read = path => JSON.parse(fs.readFileSync(path));
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const hash = path => digest(fs.readFileSync(path));
const manifest = read(new URL('manifest.json', folder));
const reportPath = new URL('validation.json', folder);
const report = read(reportPath);
const names = ['catalog', 'meal-scope-country', 'dining-scope-census', 'dietary-corrections', 'ingredient-guards', 'ingredient-details'];
const documents = names.map(name => read(new URL(`mvp/food-roulette/public/data/${name}.json`, root)));
const resolved = applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(applyDiningScope(applyMealScope(documents[0], documents[1]), documents[2]), documents[3]), documents[4]), documents[5]);
const runtime = read(new URL('mvp/food-roulette/public/data/food-art.json', root));
const indexed = indexFoodArt(runtime, resolved.foods);
const count = resolved.foods.length;
assert.equal(count, 2244);
assert.equal(resolved.countries.length, 83);
assert.deepEqual(manifest.counts, {total: count, generated: count, visuallyReviewed: count, pending: 0, failed: 0});
assert.deepEqual(runtime.counts, manifest.counts);
assert.equal(manifest.foods.length, count);
assert.equal(runtime.foods.length, count);
assert.equal(indexed.size, count);
assert.equal(new Set(manifest.foods.map(food => food.id)).size, count);
assert.deepEqual(new Set(manifest.foods.map(food => food.id)), new Set(resolved.foods.map(food => food.id)));
const originalInputs = names.map(name => ({name, unchanged: hash(new URL(`mvp/food-roulette/public/data/${name}.json`, root)) === manifest.inputHashes[name]}));
assert.ok(originalInputs.every(row => row.unchanged));
assert.equal(hash(new URL('prompts.json', folder)), manifest.promptSetSha256);
assert.equal(hash(manifest.styleReference), manifest.styleReferenceSha256);
const prompts = read(new URL('prompts.json', folder));
const promptIndex = new Map(prompts.map(prompt => [prompt.id, prompt]));
assert.equal(promptIndex.size, count);
const generationReceipts = [];
let preservedRevisions = 0;
for (const food of manifest.foods) {
  assert.equal(food.status, 'generated');
  assert.equal(food.visualReview, 'passed');
  assert.ok(food.visualReviewedAt);
  assert.equal(food.url, `/public/illustrations/warm-paper-v1/${food.id}.png`);
  assert.equal(food.file, fileURLToPath(new URL(`mvp/food-roulette${food.url}`, root)));
  const bytes = fs.readFileSync(food.file);
  assert.equal(digest(bytes), food.sha256, food.id);
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16), food.width);
  assert.equal(bytes.readUInt32BE(20), food.height);
  assert.equal(indexed.get(food.id)?.sha256, food.sha256);
  assert.equal(digest(promptIndex.get(food.id).prompt), food.promptSha256);
  if (food.generationReceipt) {
    const receipt = read(food.generationReceipt);
    const valid = receipt.id === food.id && receipt.basePromptSha256 === food.promptSha256
      && hash(food.generationReceipt) === food.generationReceiptSha256
      && digest(receipt.prompt) === food.generationPromptSha256;
    assert.ok(valid, food.id);
    generationReceipts.push({id: food.id, valid});
  }
  for (const revision of food.revisions || []) {
    assert.equal(hash(revision.archivedFile), revision.previousSha256, food.id);
    assert.ok(revision.editPrompt?.trim());
    preservedRevisions++;
  }
}
const uniqueHashes = new Set(manifest.foods.map(food => food.sha256)).size;
assert.equal(uniqueHashes, count);
Object.assign(report, {
  checkedAt: new Date().toISOString(),
  scope: 'Complete illustration coverage for the current 83-country, 2244-food catalog. Individual visual reviews are recorded in the manifest. This is not an audit of recipe completeness, cultural exhaustiveness or dietary suitability.',
  counts: manifest.counts, originalInputs, uniqueFoodIds: count, generatedFiles: count,
  matchingAssetHashes: count, uniqueAssetHashes: uniqueHashes, generationReceipts,
  preservedRevisionFilesChecked: preservedRevisions,
  promptSetUnchanged: true, styleReferenceUnchanged: true,
  currentCatalogCoverage: {countries: resolved.countries.length, foods: count, linkedReviewedAssets: indexed.size, missing: 0, unknown: 0},
  historicalVerificationNote: 'automatedTests (111) and browserChecks preserve earlier implementation checks; see latestAssetTests and completionBrowserChecks for final checks.'
});
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({counts: manifest.counts, coverage: report.currentCatalogCoverage, matchingAssetHashes: count, uniqueAssetHashes: uniqueHashes, generationReceipts: generationReceipts.length, originalInputsUnchanged: originalInputs.length, promptSetUnchanged: true}));
