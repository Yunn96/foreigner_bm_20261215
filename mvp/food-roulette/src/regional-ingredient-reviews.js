import { approvedIngredientSource, ingredientWikipediaUrl } from './ingredient-details.js';
import { getOptionPolicy } from './policy.js';

export const REGIONAL_OPTIONS = ['E001', 'E002', 'E003', 'E004', 'E005', 'P001', 'P002', 'P003', 'P008'];
const flesh = ['E001', 'E002', 'E003', 'E004'];
const land = [...flesh, 'E005'];
const conflictOptions = {
  flesh, land, pig: [...land, 'P001'], beef: [...land, 'P002'], sea: [...flesh, 'P003'],
  egg: ['E001', 'E003'], dairy: ['E001', 'E004'], honey: ['E001'], allium: ['P008'],
};
const reviewByFood = new WeakMap();
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const unique = array => new Set(array).size === array.length;
const refsOf = (rows, review) => [...new Set(rows.flatMap(row => row.receiptIds.map(i => review.receipts[i].url)))];
const groupKinds = new Set(['recipe', 'register', 'read_definition', 'household']);
const sourceKinds = new Set([...groupKinds, 'definition', 'infobox', 'catalogue_entry', 'source_ingredient_list', 'published_name', 'dish_description', 'unresolved_context']);

function validate(patch, food, terms, approved) {
  if (patch.compositionId !== food.compositionId || patch.scope !== food.scope || !nonempty(patch.noteKo)
    || !Array.isArray(patch.receipts) || !Array.isArray(patch.ingredients) || !patch.decisions) return false;
  const extra = patch.additionalSourceUrls || [];
  if (!Array.isArray(extra) || !extra.every(url => ingredientWikipediaUrl(url) || approved.get(url)?.foodId === food.id)) return false;
  if (!patch.receipts.every(r => sourceKinds.has(r.kind) && nonempty(r.locator) && /^[a-f0-9]{64}$/.test(r.sha256)
    && (food.sourceUrls.includes(r.url) || extra.includes(r.url)) && (ingredientWikipediaUrl(r.url) || approved.has(r.url)))) return false;
  const prior = new Map(food.ingredients.map(x => [x.id, x]));
  if (!unique(patch.ingredients.map(x => x.id))) return false;
  for (const row of patch.ingredients) {
    const old = prior.get(row.id);
    if ((!old && !row.id.startsWith(food.id + '_R47_')) || (old && (old.raw !== row.raw || (terms.has(old.termId) && old.termId !== row.termId) || (!terms.has(old.termId) && terms.get(row.termId)?.raw !== row.raw)))
      || !nonempty(row.raw) || !terms.has(row.termId) || !['core','typical','variant_only','optional'].includes(row.presence)
      || !Array.isArray(row.receiptIds) || !row.receiptIds.length || !row.receiptIds.every(idx => Number.isInteger(idx) && patch.receipts[idx] && !['unresolved_context','published_name'].includes(patch.receipts[idx].kind))) return false;
  }
  const byId = new Map(patch.ingredients.map(x => [x.id, x]));
  return Object.keys(patch.decisions).length === REGIONAL_OPTIONS.length && REGIONAL_OPTIONS.every(id => {
    const d = patch.decisions[id];
    if (!getOptionPolicy(id).screeningSupported || !d || !Array.isArray(d.ingredientIds)
      || !unique(d.ingredientIds) || !d.ingredientIds.every(i => byId.has(i))) return false;
    const rows = d.ingredientIds.map(i => byId.get(i));
    if (!rows.every(r => conflictOptions[r.dietaryClass]?.includes(id))) return false;
    if (d.result === 'UNKNOWN') return d.basis === (rows.length ? 'variable_ingredient' : 'absence_unverified');
    if (d.result !== 'FALSE' || !rows.length) return false;
    if (d.basis === 'documented_alternatives') {
      const group = patch.alternativeIngredientIds;
      return Array.isArray(group) && group.length > 1 && unique(group) && group.length === rows.length
        && rows.every(row => group.includes(row.id) && row.receiptIds.some(i => patch.receipts[i].kind === 'read_definition'));
    }
    if (d.basis === 'every_recorded_recipe') return patch.receipts.length > 0 && patch.receipts.every((r, i) =>
      r.kind === 'household' && rows.some(row => row.receiptIds.includes(i)));
    return d.basis === 'specified_preparation' && rows.every(row => row.presence === 'core'
      && row.receiptIds.some(i => groupKinds.has(patch.receipts[i].kind)));
  });
}

export function applyRegionalIngredientReviews(data, layer) {
  if (layer?.schemaVersion !== 1 || !Array.isArray(layer.foods) || !Array.isArray(layer.terms)) throw Error('Invalid regional ingredient review');
  const terms = new Map(data.terms.map(t => [t.id, t]));
  for (const t of layer.terms) {
    if (terms.has(t.id) || !/^AUD47_T_[a-f0-9]{12}$/.test(t.id) || !nonempty(t.raw) || !nonempty(t.nameKo) || !nonempty(t.nameEn)) throw Error('Invalid regional ingredient term');
    terms.set(t.id, t);
  }
  const reviews = new Map(layer.foods.map(r => [r.foodId, r]));
  const targets = data.foods.filter(f => f.pendingCompositionReview?.reviewId === 'meal-expansion-46');
  if (reviews.size !== layer.foods.length || reviews.size !== targets.length || targets.some(f => !reviews.has(f.id))) throw Error('Incomplete regional ingredient review');
  const refs = [...(data.mealIngredientReferences || []), ...(layer.ingredientReferences || [])];
  const urls = refs.map(r => r.url);
  const approved = new Map(refs.filter(r => approvedIngredientSource(r, urls)).map(r => [r.url, r]));
  const foods = data.foods.map(original => {
    const patch = reviews.get(original.id);
    if (!patch) return original;
    if (!validate(patch, original, terms, approved)) throw Error('Invalid ingredient evidence for ' + original.id);
    const old = new Map(original.ingredients.map(row => [row.id, row]));
    const assertions = patch.ingredients.map(row => {
      const term = terms.get(row.termId);
      return { ...old.get(row.id), ...row, nameKo:old.get(row.id)?.nameKo || term.nameKo, nameEn:old.get(row.id)?.nameEn || term.nameEn,
        sourceUrls:refsOf([row], patch), role:old.get(row.id)?.role || 'component', language:old.get(row.id)?.language || term.language,
        provenance:'new_source_reviewed_assertion', status:'supported' };
    });
    const food = { ...original, ingredients: assertions,
      pendingCompositionReview: {reviewId:'regional-source-review-47', issueKo: '이 음식은 문헌에서 확인한 조리형을 기준으로 표시합니다.', issueEn:'This entry describes the preparation documented in the sources.'},
      ingredientDetails:{assertions, alternativeGroups:patch.alternativeIngredientIds?.length ? [{assertionIds:patch.alternativeIngredientIds}] : [], reviewLocations:patch.receipts.map(r => ({url:r.url, locator:r.locator})), userScopeNoteKo:patch.noteKo,
        userScopeNoteEn:patch.kind === 'household' ? 'Ingredients common to all recorded households are distinguished from variations.' : patch.kind === 'held' ? 'The ingredients of this preparation could not be established from the source.' : 'The evidence applies to the preparation described in the source.'} };
    reviewByFood.set(food, patch);
    return food;
  });
  return {...data, foods, mealIngredientReferences:refs, terms:[...terms.values()]};
}

export function regionalDietaryAssessment(food, optionId) {
  const review = reviewByFood.get(food), decision = review?.decisions[optionId];
  if (!decision) return null;
  const {result, ingredientIds, basis} = decision;
  const rows = review.ingredients.filter(row => ingredientIds.includes(row.id));
  const messages = {
    specified_preparation:['원문의 해당 조리형에 선택 조건과 충돌하는 재료가 명시돼 있어 제외합니다.', 'The documented preparation contains an ingredient excluded by this selection.'],
    documented_alternatives:['원문에 명시된 어느 재료를 선택해도 이 조건과 충돌해 제외합니다.', 'Every documented alternative conflicts with this selection.'],
    every_recorded_recipe:['대조한 모든 가구의 조리표에서 이 조건과 충돌하는 재료를 확인해 제외합니다.', 'Every compared household recipe contains an ingredient excluded by this selection.'],
    variable_ingredient:['조리법에 따라 이 조건과 충돌할 수 있는 재료가 있어 추첨을 보류합니다.', 'A documented ingredient may conflict depending on the preparation. The draw is withheld.'],
    absence_unverified:['원문에서 이 조건의 제외 재료가 없다는 근거까지 확인되지 않아 추첨을 보류합니다.', 'The source does not establish the absence of excluded ingredients. The draw is withheld.'],
  };
  const [messageKo, messageEn] = messages[basis];
  return {result, avoidInExploration:result === 'UNKNOWN', reason:{type:'regional_'+basis, optionId, messageKo, messageEn, ingredientIds, evidenceUrls:refsOf(rows,review)}};
}

export function regionalIngredientAssessment(food, termId) {
  const review = reviewByFood.get(food);
  if (!review) return null;
  const rows = review.ingredients.filter(row => row.termId === termId);
  const certain = rows.filter(row => row.presence === 'core' && row.receiptIds.some(i => groupKinds.has(review.receipts[i].kind)));
  const result = certain.length ? 'FALSE' : 'UNKNOWN', evidence = certain.length ? certain : rows;
  return {result, avoidInExploration:result === 'UNKNOWN', reason:{type:'regional_exact_ingredient', termId,
    messageKo:certain.length ? '해당 조리형에 선택한 재료가 명시돼 있어 제외합니다.' : '이 재료의 사용 여부가 조리형에 따라 다르거나 충분히 확인되지 않아 보류합니다.',
    messageEn:certain.length ? 'This preparation explicitly contains the selected ingredient.' : 'Use of this ingredient varies or remains unverified.',
    ingredientIds:evidence.map(row => row.id), evidenceUrls:refsOf(evidence,review)}};
}
