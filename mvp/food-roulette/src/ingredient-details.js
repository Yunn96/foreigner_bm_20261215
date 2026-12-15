import { ingredientRuleKey, validateIngredientRules } from './ingredient-guards.js';
/** Direct reviewed facts can add holds; general definitions remain display only. */
export const INGREDIENT_DETAIL_POLICY = 'ingredient-details-evidence-only-2026-11-04-v1';
export const INGREDIENT_DETAIL_DIETARY_EFFECT = 'existing_exact_rules_direct_holds_only';
const list = value => Array.isArray(value) ? value : [];
const text = value => typeof value === 'string' && value.trim().length > 0;
const presence = new Set(['core', 'typical', 'optional', 'variant_only', 'unknown']);
const canonical = value => JSON.stringify(value, (_, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b))) : item);
const directProofs = new WeakMap();
function existingRuleIndex(base) {
  const index = new Map();
  try {
    const document = validateIngredientRules({ schemaVersion: 1, date: base.ingredientGuardMeta?.reviewDate,
      rules: base.ingredientGuardRules, sources: base.ingredientGuardSources });
    if (!document.sources.every(source => ingredientWikipediaUrl(source.url))) return index;
    const sources = new Map(document.sources.map(source => [source.id, source]));
    for (const rule of document.rules) for (const raw of rule.rawNames) {
      const key = ingredientRuleKey({ raw, language: rule.language });
      if (!index.has(key)) index.set(key, []);
      index.get(key).push({ id: rule.id, fingerprint: canonical(rule), optionIds: [...rule.optionIds],
        sources: rule.sourceIds.map(id => ({ id, fingerprint: canonical(sources.get(id)) })) });
    }
  } catch { /* Missing or invalid prior rules cannot authorize new connections. */ }
  return index;
}
export function ingredientWikipediaUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && !url.port
      && /(^|\.)wikipedia\.org$/.test(url.hostname)
      && (url.pathname.startsWith('/wiki/') || url.pathname === '/w/index.php');
  } catch { return false; }
}
const validUrls = urls => Array.isArray(urls) && urls.length > 0 && urls.every(ingredientWikipediaUrl);
export function approvedIngredientSource(source, approvedUrls = []) {
  if (ingredientWikipediaUrl(source?.url)) return true;
  try {
    const url = new URL(source?.url);
    const institution = ['public_institution', 'professional_culinary_institution'].includes(source.institutionType);
    const fieldwork = source.sourceType === 'attributed_culinary_fieldwork'
      && [source.author, source.cook, source.location, source.mealContext].every(text);
    return url.protocol === 'https:' && !url.username && !url.password && !url.port
      && approvedUrls.includes(source.url) && source.authorityVerified === true && source.sourceRole === 'food_ingredient_recipe'
      && text(source.publisher) && (institution || fieldwork) && text(source.recipeScope);
  } catch { return false; }
}
export function ingredientSourceItems(urls, data) {
  const sources = new Map(list(data.ingredientDetailSources).filter(source => approvedIngredientSource(source,
    list(data.ingredientDetailsMeta?.approvedIngredientSourceUrls))).map(source => [source.url, source]));
  const mealReferences = list(data.mealIngredientReferences);
  const mealUrls = mealReferences.map(source => source.url);
  for (const source of mealReferences) {
    if (approvedIngredientSource(source, mealUrls)) sources.set(source.url, source);
  }
  return [...new Set(list(urls))].flatMap(url => {
    if (!ingredientWikipediaUrl(url) && !sources.has(url)) return [];
    const source = sources.get(url);
    try { return [{ url, label: source?.publisher || decodeURIComponent(new URL(url).pathname.split('/wiki/')[1] || 'Wikipedia').replaceAll('_', ' '),
      recipeScope: source?.recipeScope || '', culinaryFieldwork: source?.sourceType === 'attributed_culinary_fieldwork',
      institutional: !ingredientWikipediaUrl(url) && source?.sourceType !== 'attributed_culinary_fieldwork' }]; } catch { return []; }
  });
}
const reviewedReceipt = receipt => receipt?.status === 'read' && text(receipt.readDate) && text(receipt.section)
  && receipt.provenance === 'new_component_review';
const sourceProof = (row, sourceById) => Array.isArray(row.sourceUrls) && row.sourceUrls.length > 0 && list(row.sourceIds).length > 0
  && row.sourceIds.every(id => {
    const source = sourceById.get(id);
    return source && row.sourceUrls.includes(source.url)
      && list(source.reviewReceipts).some(receipt => list(row.reviewReceiptIds).includes(receipt.id)
        && receipt.url === source.url && reviewedReceipt(receipt));
  }) && row.sourceUrls.every(url => row.sourceIds.some(id => sourceById.get(id)?.url === url));
const validTerm = (row, terms) => {
  const term = terms.get(row.termId);
  return term && text(row.raw) && text(row.language) && term.raw === row.raw && term.language === row.language;
};
function validAddition(row, food, terms, sources) {
  return row && /^R41_/.test(row.id) && row.assertionId === row.id
    && row.foodId === food.id && row.compositionId === food.compositionId
    && row.provenance === 'new_source_reviewed_assertion' && row.status === 'source_reviewed'
    && row.semanticReviewStatus === 'new_specific_composition_reviewed'
    && row.exactExclusionEligible === true && row.displayActive === true
    && presence.has(row.presence) && (text(row.evidenceKo) || text(row.evidenceEn))
    && validTerm(row, terms) && sourceProof(row, sources);
}
const unavailable = (base, reason) => ({ ...base, ingredientDetailsStatus: 'unavailable', ingredientDetailsReason: reason,
  foods: base.foods.map(food => ({ ...food, ingredientDetails: null })) });

/** Invalid optional evidence never prevents the original app from opening. */
export function applyIngredientDetails(base, overlay) {
  if (!overlay || overlay.schemaVersion !== 1 || overlay.policyVersion !== INGREDIENT_DETAIL_POLICY
    || !Array.isArray(overlay.foods) || !Array.isArray(overlay.sources) || !Array.isArray(overlay.terms)
    || overlay.meta?.automaticDietaryOptionEffect !== INGREDIENT_DETAIL_DIETARY_EFFECT
    || overlay.meta?.exactIngredientEffect !== 'source_reviewed_direct_holds_only') return unavailable(base, 'invalid_or_missing_layer');
  const sources = new Map(), sourceDuplicates = new Set();
  for (const source of overlay.sources) {
    if (!source?.id || sources.has(source.id)) { if (source?.id) sourceDuplicates.add(source.id); continue; }
    if (approvedIngredientSource(source, list(overlay.meta.approvedIngredientSourceUrls))) sources.set(source.id, source);
  }
  for (const id of sourceDuplicates) sources.delete(id);
  const terms = new Map(base.terms.map(term => [term.id, term]));
  const potentialTerms = new Map(terms), duplicateTerms = new Set();
  const seenTermIds = new Set();
  for (const term of overlay.terms) {
    if (!term?.id || seenTermIds.has(term.id)) { if (term?.id) duplicateTerms.add(term.id); continue; }
    seenTermIds.add(term.id);
    if (terms.has(term.id)) {
      if (terms.get(term.id).raw !== term.raw || terms.get(term.id).language !== term.language) duplicateTerms.add(term.id);
    } else if (/^R41_TERM_/.test(term.id) && term.provenance === 'new_source_reviewed_scoped_term'
      && text(term.raw) && text(term.language) && text(term.nameEn)) potentialTerms.set(term.id, term);
  }
  for (const id of duplicateTerms) potentialTerms.delete(id);
  const patches = new Map(), duplicateFoods = new Set();
  for (const patch of overlay.foods) {
    if (patches.has(patch?.foodId)) duplicateFoods.add(patch.foodId);
    else if (patch?.foodId) patches.set(patch.foodId, patch);
  }
  const definitions = new Map();
  for (const definition of list(overlay.compoundDefinitions)) {
    if (!definition?.id || definitions.has(definition.id) || definition.status !== 'source_reviewed'
      || definition.inheritToDietaryEngine !== false || !Array.isArray(definition.components)
      || !validUrls(definition.sourceUrls)) continue;
    definitions.set(definition.id, definition);
  }
  const usedNewTerms = new Set();
  const ruleIndex = existingRuleIndex(base);
  let rejectedFoods = 0, rejectedAssertions = 0;
  const foods = base.foods.map(original => {
    const patch = patches.get(original.id);
    const food = { ...original, ingredientDetails: null };
    if (!patch || duplicateFoods.has(original.id) || patch.compositionId !== original.compositionId || patch.scope !== original.scope
      || patch.automaticDietaryOptionEffect !== INGREDIENT_DETAIL_DIETARY_EFFECT || !Array.isArray(patch.assertions)) { rejectedFoods++; return food; }
    const ids = new Set(), duplicates = new Set();
    for (const row of patch.assertions) {
      if (ids.has(row?.id)) duplicates.add(row.id);
      ids.add(row?.id);
    }
    const additions = patch.assertions.filter(row => {
      if (row?.provenance !== 'new_source_reviewed_assertion') return false;
      const valid = !duplicates.has(row.id) && !original.ingredients.some(item => item.id === row.id)
        && validAddition(row, original, potentialTerms, sources);
      if (!valid) rejectedAssertions++;
      return valid;
    });
    const replaced = new Set(additions.flatMap(row => list(row.replacesAssertionIds)));
    const existing = original.ingredients.map(item => {
      const row = patch.assertions.find(candidate => candidate.id === item.id && candidate.provenance === 'existing_catalog_assertion');
      const valid = row && !duplicates.has(row.id) && canonical(row.originalAssertion) === canonical(item);
      if (!valid) rejectedAssertions++;
      return { ...(valid ? row : {}), ...item, provenance: 'existing_catalog_assertion',
        displayNameKo: valid && text(row.displayNameKo) ? row.displayNameKo : item.nameKo,
        displayActive: !(valid && row.displayActive === false && replaced.has(item.id)),
        definitionIds: valid ? list(row.definitionIds) : [], sourceUrls: list(item.sourceUrls).filter(ingredientWikipediaUrl) };
    });
    const assertions = [...existing, ...additions].map(row => ({ ...row,
      definitionIds: list(row.definitionIds).filter(id => {
        const definition = definitions.get(id);
        return definition?.language === row.language && list(definition.exactRawNames).includes(row.raw);
      }) }));
    const allowedIds = new Set(assertions.map(row => row.id));
    const alternativeGroups = list(patch.alternativeGroups).filter(group => group?.id && group.operator === 'OR'
      && list(group.assertionIds).length > 0 && group.assertionIds.every(id => allowedIds.has(id))
      && (group.branches === undefined || Array.isArray(group.branches) && group.branches.length > 1
        && group.branches.every(branch => list(branch.ingredientIds).length > 0
          && branch.ingredientIds.every(id => allowedIds.has(id) && group.assertionIds.includes(id)))
        && group.assertionIds.every(id => group.branches.some(branch => branch.ingredientIds.includes(id)))));
    food.ingredientDetails = { ...patch, assertions, alternativeGroups, runtimeStatus: 'available',
      rejectedAssertionCount: patch.assertions.filter(row => row?.provenance === 'new_source_reviewed_assertion').length - additions.length };
    for (const row of additions) if (!terms.has(row.termId)) usedNewTerms.add(row.termId);
    directProofs.set(food, { compositionId: original.compositionId, scope: original.scope,
      rows: additions.map(row => ({ id: row.id, termId: row.termId, fingerprint: canonical(row),
        rules: ruleIndex.get(ingredientRuleKey(row)) || [] })) });
    return food;
  });
  return { ...base, foods, terms: [...base.terms, ...[...usedNewTerms].map(id => potentialTerms.get(id))],
    ingredientDetailsStatus: rejectedFoods || rejectedAssertions ? 'partial' : 'available',
    ingredientDetailsMeta: { ...overlay.meta, approvedIngredientSourceUrls: list(overlay.meta.approvedIngredientSourceUrls), rejectedFoods, rejectedAssertions },
    ingredientDetailSources: [...sources.values()], ingredientCompoundDefinitions: [...definitions.values()] };
}

export function ingredientDetailTermIds(food) {
  const proof = directProofs.get(food);
  return [...new Set([...list(food.ingredients).map(row => row.termId), ...list(proof?.rows).map(row => row.termId)])];
}

/** A reviewed direct statement only adds a possible-conflict hold for that exact term. */
export function assessIngredientDetailTerm(food, termId, data) {
  const proof = directProofs.get(food), matches = list(proof?.rows).filter(row => row.termId === termId);
  if (!matches.length) return null;
  const current = matches.map(saved => list(food.ingredientDetails?.assertions).find(row => row.id === saved.id));
  const sources = new Map(list(data.ingredientDetailSources).filter(source => approvedIngredientSource(source, list(data.ingredientDetailsMeta?.approvedIngredientSourceUrls))).map(source => [source.id, source]));
  const terms = new Map(list(data.terms).map(term => [term.id, term]));
  const valid = food.compositionId === proof.compositionId && food.scope === proof.scope
    && current.every((row, index) => row && canonical(row) === matches[index].fingerprint && validAddition(row, food, terms, sources));
  return { result: 'UNKNOWN', avoidInExploration: true,
    reason: { type: valid ? 'new_direct_ingredient_avoided' : 'invalid_ingredient_detail_evidence', termId,
      ingredientIds: current.filter(Boolean).map(row => row.id),
      evidenceUrls: ingredientSourceItems(current.flatMap(row => list(row?.sourceUrls)), data).map(item => item.url),
      messageKo: valid ? '이번에 원문에서 확인한 재료와 정확히 일치하여 탐색에서 보류합니다. 선택·대안·변형 재료도 포함하므로 모든 조리법의 필수 성분이라는 뜻은 아닙니다.' : '새 재료 기록의 출처·구성 연결이 바뀌어 확인할 때까지 이번 탐색에서 보류합니다.',
      messageEn: valid ? 'This exact term appears in a newly reviewed direct statement, so the food is withheld. Optional ingredients and alternatives are included; this does not mean every recipe contains it.' : 'The new ingredient proof or composition changed. This food remains withheld until the link is checked.' } };
}

/** Reuse only the prior reviewed exact identities, and only for fresh direct facts.
 * Optional or alternative presence still yields UNKNOWN; no definition children
 * or automatic synonyms enter this path. A changed proof retains its old hold. */
export function assessIngredientDetailOption(food, optionId, data) {
  const proof = directProofs.get(food);
  const matches = list(proof?.rows).filter(saved => saved.rules.some(rule => rule.optionIds.includes(optionId)));
  if (!matches.length) return null;
  const current = matches.map(saved => list(food.ingredientDetails?.assertions).find(row => row.id === saved.id));
  const sources = new Map(list(data.ingredientDetailSources).filter(source => approvedIngredientSource(source,
    list(data.ingredientDetailsMeta?.approvedIngredientSourceUrls))).map(source => [source.id, source]));
  const terms = new Map(list(data.terms).map(term => [term.id, term]));
  const ruleProofs = matches.flatMap(saved => saved.rules.filter(rule => rule.optionIds.includes(optionId)));
  const ruleSources = ruleProofs.flatMap(saved => saved.sources.map(source => list(data.ingredientGuardSources).find(item => item.id === source.id)));
  const valid = food.compositionId === proof.compositionId && food.scope === proof.scope
    && current.every((row, index) => row && canonical(row) === matches[index].fingerprint && validAddition(row, food, terms, sources)
      && matches[index].rules.filter(rule => rule.optionIds.includes(optionId)).every(saved => {
        const rule = list(data.ingredientGuardRules).find(item => item.id === saved.id);
        return rule && canonical(rule) === saved.fingerprint && rule.language === row.language && rule.rawNames.includes(row.raw)
          && rule.optionIds.includes(optionId) && saved.sources.every(source => {
            const actual = list(data.ingredientGuardSources).find(item => item.id === source.id);
            return actual && canonical(actual) === source.fingerprint && actual.status === 'read' && ingredientWikipediaUrl(actual.url);
          });
      }));
  return { result: 'UNKNOWN', avoidInExploration: true, reason: {
    type: valid ? 'new_direct_ingredient_option_avoided' : 'invalid_ingredient_detail_option_evidence', optionId,
    ingredientIds: current.filter(Boolean).map(row => row.id),
    evidenceUrls: [...new Set(ingredientSourceItems(current.flatMap(row => list(row?.sourceUrls)), data).map(item => item.url)
      .concat(ruleSources.filter(source => source && ingredientWikipediaUrl(source.url)).map(source => source.url)))],
    messageKo: valid ? '출처에 기록된 재료가 선택 조건과 충돌할 수 있어 이번 탐색에서 보류합니다. 선택·대안·변형일 수 있으므로 모든 조리법에 들어간다는 뜻은 아닙니다.' : '재료의 출처와 제외 조건의 연결을 다시 확인해야 해 이번 탐색에서 보류합니다.',
    messageEn: valid ? 'A documented ingredient may conflict with this condition, so the food is withheld. It may be optional or a recipe alternative, not present in every version.' : 'The link between this ingredient evidence and exclusion needs rechecking, so the food remains withheld.'
  } };
}
