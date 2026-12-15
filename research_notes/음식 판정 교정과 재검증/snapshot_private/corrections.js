import { getOptionPolicy } from './policy.js';

// This is a reviewed, food/composition-specific evidence layer, never a term
// classifier. Historical catalog/evaluations and the pre-repair audit stay intact.
export const CORRECTION_POLICY_VERSION = 'explicit-exclusions-2026-11-04-v1';
const supported = new Set(['supported', 'new_source_supported_not_independently_reaudited']);
const kinds = new Set(['core', 'required_any_of', 'possible', 'unknown']);
const list = value => Array.isArray(value) ? value : [];
const unique = values => [...new Set(values)];
const wiki = value => {
  try { const url = new URL(value); return url.protocol === 'https:' && /(^|\.)wikipedia\.org$/.test(url.hostname); } catch { return false; }
};
const urlsValid = urls => Array.isArray(urls) && urls.length > 0 && urls.every(wiki);
const canonical = value => JSON.stringify(value, (_, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b))) : item);
const alternative = ingredient => !!ingredient.choiceGroupId || ingredient.choiceOperator === 'OR' || ingredient.unresolvedAlternatives === true;

/** Recheck the proof at evaluation time too: changed evidence cannot retain FALSE. */
export function validCorrection(food, decision) {
  if (!decision || decision.policyVersion !== CORRECTION_POLICY_VERSION || !getOptionPolicy(decision.optionId).screeningSupported
    || decision.compositionId !== food.compositionId || !kinds.has(decision.kind)
    || !decision.reasonKo || !decision.reasonEn || !urlsValid(decision.evidenceUrls)) return false;
  const ingredientIds = list(decision.ingredientIds);
  if (unique(ingredientIds).length !== ingredientIds.length) return false;
  const ingredients = ingredientIds.map(id => food.ingredients.find(item => item.id === id));
  if (ingredients.some(item => !item || !supported.has(item.status) || !urlsValid(item.sourceUrls))) return false;
  if (decision.ingredientSnapshot && canonical(decision.ingredientSnapshot) !== canonical(ingredients)) return false;
  if (decision.kind === 'unknown') return decision.hold === true;
  if (!ingredients.length) return false;
  if (decision.kind === 'possible') return true;
  if (decision.kind === 'core') return ingredients.every(item => item.presence === 'core' && !alternative(item));
  const group = decision.choiceGroup;
  if (!group?.id || group.required !== true || group.exhaustive !== true || list(group.alternatives).length < 2) return false;
  // Explicit source-reviewed alternatives, not a list of usual/example fillings.
  // Each branch must contain a reviewed conflict for this exact option.
  const branchIds = group.alternatives.flatMap(branch => list(branch.ingredientIds));
  if (group.alternatives.some(branch => !list(branch.ingredientIds).length)
    || unique(branchIds).length !== branchIds.length
    || canonical([...branchIds].sort()) !== canonical([...ingredientIds].sort())) return false;
  return ingredients.every(item => item.presence === 'core' && item.choiceGroupId === group.id
    && item.choiceOperator === 'OR' && item.unresolvedAlternatives !== true);
}

/** An explicit reviewed UNKNOWN overrides stale evidence, but never grants pass. */
export function assessCorrection(food, optionId) {
  const decision = food.reviewedExclusions?.[optionId];
  if (!decision) return null;
  const valid = validCorrection(food, decision);
  const definite = valid && ['core', 'required_any_of'].includes(decision.kind);
  return {
    result: definite ? 'FALSE' : 'UNKNOWN',
    avoidInExploration: !definite,
    reason: {
      type: !valid ? 'invalid_reviewed_evidence' : definite ? 'reviewed_ingredient_conflict' : 'reviewed_possible_conflict',
      optionId,
      reviewId: decision.id,
      ingredientIds: list(decision.ingredientIds).filter(id => food.ingredients.some(item => item.id === id)),
      evidenceUrls: list(decision.evidenceUrls).filter(wiki),
      messageKo: valid ? decision.reasonKo : '검토한 재료·구성의 연결을 확인할 수 없어 이번 탐색에서 보류합니다.',
      messageEn: valid ? decision.reasonEn : 'The reviewed ingredient/composition link cannot be verified; this food is withheld from exploration.',
    },
  };
}

export function applyDietaryCorrections(base, overlay) {
  if (overlay?.schemaVersion !== 1 || overlay.policyVersion !== CORRECTION_POLICY_VERSION
    || !Array.isArray(overlay.foods) || !overlay.reviewDate) throw Error('Invalid dietary correction layer');
  const terms = [...base.terms], termIds = new Set(terms.map(term => term.id));
  for (const term of list(overlay.terms)) {
    if (!term.id || !term.nameEn || !term.nameKo || termIds.has(term.id)) throw Error('Duplicate or invalid correction term');
    terms.push(term); termIds.add(term.id);
  }
  const patches = new Map();
  for (const patch of overlay.foods) {
    if (patches.has(patch.foodId)) throw Error('Duplicate food correction');
    patches.set(patch.foodId, patch);
  }
  const foods = base.foods.map(original => {
    const patch = patches.get(original.id);
    if (!patch) return original;
    patches.delete(original.id);
    if (original.reviewedExclusions || patch.compositionId !== original.compositionId
      || patch.expectedNameEn !== original.nameEn
      || canonical(patch.expectedIngredients) !== canonical(original.ingredients)
      || !patch.scopeNoteKo || !patch.scopeNoteEn) throw Error(`Stale or unscoped correction: ${original.id}`);
    const ingredients = original.ingredients.map(ingredient => ({ ...ingredient }));
    const ingredientById = new Map(ingredients.map(ingredient => [ingredient.id, ingredient]));
    const changed = new Set();
    for (const change of list(patch.ingredientPatches)) {
      if (!ingredientById.has(change.id) || changed.has(change.id)) throw Error('Unknown or duplicate correction ingredient');
      Object.assign(ingredientById.get(change.id), change); changed.add(change.id);
    }
    for (const addition of list(patch.addIngredients)) {
      if (!addition.id || ingredientById.has(addition.id)) throw Error('Duplicate correction ingredient');
      const ingredient = { ...addition };
      ingredients.push(ingredient); ingredientById.set(ingredient.id, ingredient);
    }
    if (ingredients.some(ingredient => !termIds.has(ingredient.termId))) throw Error('Unknown correction ingredient term');
    const food = { ...original, ingredients, reviewedExclusions: {}, dietaryReview: {
      reviewDate: overlay.reviewDate, scopeNoteKo: patch.scopeNoteKo, scopeNoteEn: patch.scopeNoteEn,
      evidenceUrls: unique(list(patch.decisions).flatMap(item => list(item.evidenceUrls))),
    } };
    // Only explicit presentation fields may change; no country/identity revival.
    for (const key of ['nameKo', 'nameEn', 'mapQueryEnglish']) if (patch[key]) food[key] = patch[key];
    for (const record of list(patch.decisions)) {
      if (food.reviewedExclusions[record.optionId]) throw Error('Duplicate reviewed option');
      const decision = { ...record, compositionId: food.compositionId, policyVersion: overlay.policyVersion };
      if (!validCorrection(food, decision)) throw Error(`Invalid correction proof: ${food.id}/${decision.optionId}`);
      decision.ingredientSnapshot = structuredClone(decision.ingredientIds.map(id => ingredientById.get(id)));
      food.reviewedExclusions[decision.optionId] = decision;
    }
    food.sourceUrls = unique([...list(original.sourceUrls), ...food.dietaryReview.evidenceUrls]);
    return food;
  });
  if (patches.size) throw Error('Correction cannot add or revive a food');
  return { ...base, foods, terms, dietaryCorrectionMeta: {
    reviewDate: overlay.reviewDate, foodCount: overlay.foods.length,
    decisionCount: overlay.foods.reduce((n, food) => n + list(food.decisions).length, 0),
  }, meta: { ...base.meta, termCount: terms.length,
    ingredientAssertionCount: foods.reduce((n, food) => n + food.ingredients.length, 0) } };
}
