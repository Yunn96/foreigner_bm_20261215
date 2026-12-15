import { getOptionPolicy } from './policy.js';

// Exact, reviewed ingredient identities connect existing assertions to possible
// conflicts only. They cannot establish recipe inclusion, absence or FALSE/TRUE.
export const INGREDIENT_GUARD_VERSION = 'exact-ingredient-holds-2026-11-04-v1';
const list = x => Array.isArray(x) ? x : [];
const unique = xs => [...new Set(xs)];
const supported = new Set(['supported', 'new_source_supported_not_independently_reaudited']);
const wiki = value => {
  try { const u = new URL(value); return u.protocol === 'https:' && /(^|\.)wikipedia\.org$/.test(u.hostname); } catch { return false; }
};
const canonical = value => JSON.stringify(value, (_, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b))) : item);
export const ingredientRuleKey = ingredient => JSON.stringify([ingredient.language, ingredient.raw]);
export const foodGuardScope = food => ({ id: food.id, compositionId: food.compositionId, nameEn: food.nameEn, scope: food.scope });

export function validateIngredientRules(document) {
  if (document?.schemaVersion !== 1 || !document.date || !Array.isArray(document.sources) || !Array.isArray(document.rules)) throw Error('Invalid ingredient rules');
  const sources = new Map();
  for (const s of document.sources) {
    if (!s.id || sources.has(s.id) || s.status !== 'read' || !wiki(s.url) || !s.readDate || !s.section || !s.paraphrase) throw Error('Unread ingredient definition');
    sources.set(s.id, s);
  }
  const ids = new Set();
  for (const rule of document.rules) {
    if (!rule.id || ids.has(rule.id) || !rule.language || !rule.rawNames?.length || !rule.optionIds?.length
      || !rule.sourceIds?.length || !rule.reasonKo || !rule.reasonEn || !rule.basis || !rule.bounds) throw Error('Incomplete ingredient rule');
    if (rule.rawNames.some(x => typeof x !== 'string' || !x || x !== x.trim()) || unique(rule.rawNames).length !== rule.rawNames.length
      || unique(rule.optionIds).length !== rule.optionIds.length || rule.optionIds.some(id => !getOptionPolicy(id).screeningSupported)
      || rule.sourceIds.some(id => !sources.has(id))) throw Error('Unscoped ingredient rule');
    ids.add(rule.id);
  }
  return document;
}

export function buildIngredientGuards(base, document) {
  validateIngredientRules(document);
  const index = new Map(), sources = new Map(document.sources.map(s => [s.id, s]));
  for (const rule of document.rules) for (const raw of rule.rawNames) {
    const key = ingredientRuleKey({ language: rule.language, raw });
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(rule);
  }
  const foods = [];
  for (const food of base.foods) {
    const options = new Map();
    for (const ingredient of food.ingredients) {
      if (!supported.has(ingredient.status) || !ingredient.sourceUrls?.length || !ingredient.sourceUrls.every(wiki)) continue;
      for (const rule of index.get(ingredientRuleKey(ingredient)) || []) for (const optionId of rule.optionIds) {
        if (food.reviewedExclusions?.[optionId]) continue;
        if (!options.has(optionId)) options.set(optionId, { optionId, ingredients: new Map(), rules: new Map() });
        const item = options.get(optionId); item.ingredients.set(ingredient.id, ingredient); item.rules.set(rule.id, rule);
      }
    }
    if (!options.size) continue;
    foods.push({ foodId: food.id, expectedScope: foodGuardScope(food), guards: [...options.values()].map(item => ({
      optionId: item.optionId,
      ingredientSnapshots: structuredClone([...item.ingredients.values()]),
      ruleSignatures: Object.fromEntries([...item.rules].map(([id, rule]) => [id, canonical(rule)])),
      evidenceUrls: unique([...item.ingredients.values()].flatMap(i => i.sourceUrls).concat([...item.rules.values()].flatMap(r => r.sourceIds.map(id => sources.get(id).url)))),
    })) });
  }
  return { schemaVersion: 1, policyVersion: INGREDIENT_GUARD_VERSION, reviewDate: document.date, ruleDocument: document, foods };
}

function validGuard(food, guard, data) {
  if (!getOptionPolicy(guard?.optionId).screeningSupported || !guard.ingredientSnapshots?.length
    || !guard.evidenceUrls?.length || !guard.evidenceUrls.every(wiki)
    || canonical(foodGuardScope(food)) !== canonical(food.ingredientGuardScope)) return false;
  const rules = Object.entries(guard.ruleSignatures || {}).map(([id, signature]) => {
    const rule = data.ingredientGuardRules?.find(r => r.id === id);
    return rule && canonical(rule) === signature && rule.optionIds.includes(guard.optionId) ? rule : null;
  });
  if (!rules.length || rules.some(r => !r)) return false;
  const sources = rules.flatMap(r => r.sourceIds.map(id => data.ingredientGuardSources?.find(s => s.id === id)));
  if (sources.some(s => !s || s.status !== 'read' || !wiki(s.url))) return false;
  const expectedUrls = unique(guard.ingredientSnapshots.flatMap(i => list(i.sourceUrls)).concat(sources.map(s => s.url))).sort();
  if (canonical([...guard.evidenceUrls].sort()) !== canonical(expectedUrls)) return false;
  return guard.ingredientSnapshots.every(snapshot => {
    const actual = food.ingredients.find(i => i.id === snapshot.id);
    return actual && canonical(actual) === canonical(snapshot) && supported.has(actual.status)
      && actual.sourceUrls?.length && actual.sourceUrls.every(wiki)
      && rules.some(r => r.language === actual.language && r.rawNames.includes(actual.raw));
  }) && rules.every(r => guard.ingredientSnapshots.some(i => r.language === i.language && r.rawNames.includes(i.raw)));
}

export function applyIngredientGuards(base, overlay) {
  if (overlay?.schemaVersion !== 1 || overlay.policyVersion !== INGREDIENT_GUARD_VERSION || !Array.isArray(overlay.foods)) throw Error('Invalid ingredient guard layer');
  validateIngredientRules(overlay.ruleDocument);
  const data = { ...base, ingredientGuardRules: structuredClone(overlay.ruleDocument.rules), ingredientGuardSources: structuredClone(overlay.ruleDocument.sources) };
  const patches = new Map();
  for (const patch of overlay.foods) {
    if (patches.has(patch.foodId)) throw Error('Duplicate ingredient guard food');
    patches.set(patch.foodId, patch);
  }
  data.foods = base.foods.map(original => {
    const patch = patches.get(original.id); if (!patch) return original;
    patches.delete(original.id);
    if (original.ingredientGuards || canonical(foodGuardScope(original)) !== canonical(patch.expectedScope)) throw Error('Stale ingredient guard scope');
    const food = { ...original, ingredientGuardScope: structuredClone(patch.expectedScope), ingredientGuards: {} };
    for (const guard of patch.guards) {
      if (food.ingredientGuards[guard.optionId] || !validGuard(food, guard, data)) throw Error('Invalid ingredient guard evidence');
      food.ingredientGuards[guard.optionId] = structuredClone(guard);
    }
    return food;
  });
  if (patches.size) throw Error('Ingredient guard cannot add or revive food');
  data.ingredientGuardMeta = { reviewDate: overlay.reviewDate, foods: overlay.foods.length,
    rules: overlay.ruleDocument.rules.length, optionGuards: overlay.foods.reduce((n, f) => n + f.guards.length, 0),
    sourceScope: 'Ingredient identity review; existing dish assertions not newly reread; UNKNOWN holds only' };
  return data;
}

export function assessIngredientGuard(food, optionId, data) {
  const guard = food.ingredientGuards?.[optionId]; if (!guard || !getOptionPolicy(optionId).screeningSupported) return null;
  const valid = validGuard(food, guard, data);
  return { result: 'UNKNOWN', avoidInExploration: true, reason: {
    type: valid ? 'documented_possible_ingredient_conflict' : 'invalid_ingredient_guard_evidence', optionId,
    ingredientIds: list(guard.ingredientSnapshots).map(i => i.id).filter(id => food.ingredients.some(i => i.id === id)),
    evidenceUrls: list(guard.evidenceUrls).filter(wiki),
    messageKo: valid ? '기록된 재료에 선택 조건과 충돌할 수 있는 원료가 있습니다. 선택 재료·변형·대안일 수 있어 확정 부적합으로 단정하지 않지만 이번 탐색에서는 보류합니다.' : '검토한 재료 연결을 다시 확인해야 하므로 이번 탐색에서는 보류합니다.',
    messageEn: valid ? 'A recorded ingredient may conflict with this exclusion. It may be optional, a variant or an alternative, so this is not a definite incompatibility; the food is withheld from exploration.' : 'The reviewed ingredient link needs rechecking, so this food is withheld from exploration.',
  } };
}
