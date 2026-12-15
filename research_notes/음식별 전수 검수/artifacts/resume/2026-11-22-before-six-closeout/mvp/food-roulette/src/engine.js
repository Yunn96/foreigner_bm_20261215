import { getOptionPolicy, profileMatchesPolicy } from './policy.js';
import { assessCorrection } from './corrections.js';
import { assessIngredientGuard } from './ingredient-guards.js';
import { assessIngredientDetailTerm, assessIngredientDetailOption } from './ingredient-details.js';

export const STORAGE_KEY = 'food-roulette:state:v1';
export const DEFAULT_STATE = Object.freeze({
  country: 'KR', language: 'ko', selectedOptions: Object.freeze([]),
  excludedTerms: Object.freeze([]), category: 'all', mode: 'strict', search: '', foodScope: 'everyday',
  mapCity: '', mapLanguage: 'en', history: Object.freeze([]), saved: Object.freeze([]),
  invalidSelectionCount: 0, mealScopeVersion: 1,
});

const DISCOVERABLE_IDENTITIES = new Set(['supported', 'new_source_supported', 'corrected_scope_applied']);
const SUPPORTED_INGREDIENTS = new Set(['supported', 'new_source_supported_not_independently_reaudited']);
const MAX_SAVED = 200;
const MAX_HISTORY = 30;
const asArray = value => Array.isArray(value) ? value : [];
const unique = values => [...new Set(values)];
const text = (value, max = 100) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max) : '';
const ids = items => new Set(asArray(items).map(item => item.id));
const active = state => asArray(state.selectedOptions).length > 0 || asArray(state.excludedTerms).length > 0 || state.invalidSelectionCount > 0;
const wikipediaUrls = urls => unique(asArray(urls).filter(value => {
  try { const url = new URL(value); return url.protocol === 'https:' && /(^|\.)wikipedia\.org$/.test(url.hostname); } catch { return false; }
}));

/** Persist identifiers only. Stale selected requirements block instead of vanishing. */
export function sanitizeState(raw, data) {
  raw = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const countries = new Set(asArray(data?.countries).map(country => country.code));
  const options = ids(data?.options), terms = ids(data?.terms), foods = ids(data?.foods);
  const categories = new Set(asArray(data?.foods).flatMap(food => asArray(food.categories)));
  const rawOptions = unique(asArray(raw.selectedOptions));
  const rawTerms = unique(asArray(raw.excludedTerms));
  const selectedOptions = rawOptions.filter(id => typeof id === 'string' && options.has(id));
  const excludedTerms = rawTerms.filter(id => typeof id === 'string' && terms.has(id));
  const malformed = ['selectedOptions', 'excludedTerms'].filter(key => raw[key] !== undefined && !Array.isArray(raw[key])).length;
  const oldInvalid = Number.isSafeInteger(raw.invalidSelectionCount) && raw.invalidSelectionCount > 0 ? raw.invalidSelectionCount : 0;
  return {
    country: countries.has(raw.country) ? raw.country : countries.has('KR') ? 'KR' : [...countries][0] || '',
    language: raw.language === 'en' ? 'en' : 'ko',
    selectedOptions, excludedTerms,
    category: raw.category === 'all' || categories.has(raw.category) ? raw.category : 'all',
    mode: raw.mode === 'explore' ? 'explore' : 'strict',
    foodScope: data?.mealScopeAvailable ? (raw.mealScopeVersion === 1 && raw.foodScope === 'all' ? 'all' : 'everyday') : 'all',
    mealScopeVersion: data?.mealScopeAvailable ? 1 : 0,
    search: text(raw.search, 100), mapCity: text(raw.mapCity, 100),
    mapLanguage: raw.mapLanguage === 'local' ? 'local' : 'en',
    history: unique(asArray(raw.history).filter(id => typeof id === 'string' && foods.has(id))).slice(0, MAX_HISTORY),
    saved: unique(asArray(raw.saved).filter(id => typeof id === 'string' && foods.has(id))).slice(0, MAX_SAVED),
    invalidSelectionCount: Math.min(999, oldInvalid + malformed + rawOptions.length - selectedOptions.length + rawTerms.length - excludedTerms.length),
  };
}

export function readState(storage, data) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (raw == null) return sanitizeState(DEFAULT_STATE, data);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Malformed state');
    return sanitizeState(parsed, data);
  } catch {
    return sanitizeState({ ...DEFAULT_STATE, invalidSelectionCount: 1 }, data);
  }
}

export function saveState(storage, state) {
  try {
    if (!storage?.setItem) return false;
    const allowed = Object.fromEntries(Object.keys(DEFAULT_STATE).map(key => [key, state[key]]));
    storage.setItem(STORAGE_KEY, JSON.stringify(allowed));
    return true;
  } catch { return false; }
}

function reason(type, messageKo, messageEn, extras = {}) {
  return { type, messageKo, messageEn, evidenceUrls: [], ingredientIds: [], ...extras };
}

function ambiguous(ingredient) {
  return !!ingredient.choiceGroupId || ingredient.choiceOperator === 'OR' || ingredient.unresolvedAlternatives === true;
}

function documentedIngredientEvidence(food, evaluation) {
  if (!evaluation) return null;
  const evidenceUrls = wikipediaUrls(evaluation.evidenceUrls);
  const ingredients = unique(asArray(evaluation.ingredientIds))
    .map(id => asArray(food.ingredients).find(item => item.id === id))
    .filter(item => item && SUPPORTED_INGREDIENTS.has(item.status) && wikipediaUrls(item.sourceUrls).length);
  if (!evidenceUrls.length || !ingredients.length) return null;
  return { profileId: evaluation.profileId, ingredientIds: ingredients.map(item => item.id), evidenceUrls };
}

function assessOptionBeforeIngredientGuard(food, optionId, data) {
  const option = asArray(data.options).find(item => item.id === optionId);
  const policy = getOptionPolicy(optionId);
  const correction = option && policy.screeningSupported ? assessCorrection(food, optionId) : null;
  if (correction) return correction;
  const evaluation = Object.hasOwn(food.evaluations || {}, optionId) ? food.evaluations[optionId] : undefined;
  const potentialConflict = evaluation?.result === 'FALSE' ? documentedIngredientEvidence(food, evaluation) : null;
  const unresolved = documentedIngredientEvidence(food, food.possibleExclusions?.[optionId]);
  if (!option || !policy.screeningSupported) return potentialConflict && option ? {
    result: 'UNKNOWN', avoidInExploration: true,
    reason: reason('unconfigured_research_conflict_avoided', '연구 조건에서 재료 충돌이 기록되어 이번 탐색에서 보류합니다. 개인 기준이 정해지지 않아 개인의 적합·부적합 판정은 아닙니다.', 'A research profile records an ingredient conflict, so this food is withheld from exploration. Personal parameters are unset; this is not a personal suitability or clinical decision.', { optionId, ...potentialConflict }),
  } : {
    result: 'UNKNOWN',
    reason: reason('unsupported_option', policy.selectionScopeKo, policy.selectionScopeEn, { optionId }),
  };
  if (!evaluation && unresolved) return {
    result: 'UNKNOWN', avoidInExploration: true,
    reason: reason('ingredient_origin_unresolved', '고기 등의 원료가 기록되어 있지만 선택한 제외 범위에 해당하는 종·유래는 미확인입니다. 이번 탐색에서는 보류합니다.', 'An ingredient such as meat is documented, but its species or origin has not been matched to this exclusion. It is withheld from exploration.', { optionId, ...unresolved }),
  };
  if (!evaluation) return {
    result: 'UNKNOWN', reason: reason('missing_evidence', '이 조건을 충족하는지는 미확인입니다. 기록에 없다는 이유로 재료가 없다고 판단하지 않습니다.', 'This requirement is unverified. An unlisted ingredient is not proof of absence.', { optionId }),
  };
  const profile = asArray(data.profiles).find(item => item.id === evaluation.profileId);
  if (!profileMatchesPolicy(profile, optionId)) return potentialConflict ? {
    result: 'UNKNOWN', avoidInExploration: true,
    reason: reason('unconfigured_research_conflict_avoided', '연구에 재료 충돌이 기록되어 있지만 현재 선택 범위와의 일치는 미확인입니다. 개인의 부적합 판정을 하지 않고 이번 탐색에서 보류합니다.', 'A research ingredient conflict is recorded, but its match to the selected scope is unverified. It is withheld from exploration without declaring personal unsuitability.', { optionId, ...potentialConflict }),
  } : {
    result: 'UNKNOWN', reason: reason('profile_scope_mismatch', '기록된 연구 조건과 현재 선택 범위가 일치하는지 확인되지 않았습니다.', 'The research profile has not been matched to this selected scope.', { optionId, profileId: evaluation.profileId }),
  };
  const ingredientIds = unique(asArray(evaluation.ingredientIds));
  const ingredients = ingredientIds.map(id => asArray(food.ingredients).find(item => item.id === id));
  const evidenceUrls = wikipediaUrls(evaluation.evidenceUrls);
  const hasVerifiedCore = ingredients.length > 0 && ingredients.every(item => item && SUPPORTED_INGREDIENTS.has(item.status) && item.presence === 'core' && !ambiguous(item));
  if (evaluation.result === 'FALSE' && hasVerifiedCore && evidenceUrls.length > 0) return {
    result: 'FALSE',
    reason: reason('ingredient_conflict', '출처에 명시된 이 음식 구성의 기본 재료가 선택한 제외 범위와 겹칩니다.', 'A documented core ingredient in this composition conflicts with the selected exclusion.', { optionId, profileId: profile.id, ingredientIds, evidenceUrls }),
  };
  // Source-level TRUE is deliberately not a full-condition/venue clearance.
  return {
    result: 'UNKNOWN',
    avoidInExploration: evaluation.result === 'FALSE',
    reason: reason(evaluation.result === 'FALSE' ? 'unresolved_conflict_avoided' : 'incomplete_assessment', evaluation.result === 'FALSE' ? '연구에 재료 충돌이 기록되어 있지만 구성·대안 확인이 부족합니다. 이번 탐색에서는 제외합니다.' : '선택 재료·대안 또는 전체 구성의 확인이 부족하여 적합 여부를 확정하지 않습니다.', evaluation.result === 'FALSE' ? 'A research ingredient conflict is recorded, but composition or alternatives remain unresolved. It is withheld from this exploration.' : 'Optional ingredients, alternatives or incomplete composition prevent a suitability decision.', { optionId, profileId: profile.id, ingredientIds: ingredientIds.filter(id => asArray(food.ingredients).some(item => item.id === id)), evidenceUrls }),
  };
}

function assessOption(food, optionId, data) {
  const assessment = assessOptionBeforeIngredientGuard(food, optionId, data);
  // Preserve food-specific review and existing exclusions. An ingredient
  // identity rule adds a possible-conflict hold; it never promotes to FALSE.
  if (assessment.result === 'FALSE' || assessment.avoidInExploration) return assessment;
  return assessIngredientGuard(food, optionId, data) || assessIngredientDetailOption(food, optionId, data) || assessment;
}

/** No inferred absence, synonym expansion, group inheritance or clinical advice. */
export function evaluateFood(food, state, data) {
  const requirements = [];
  const reasons = [];
  let excludedFromExploration = false;
  const discoverable = DISCOVERABLE_IDENTITIES.has(food.identityStatus);
  if (!discoverable) reasons.push(reason('identity_hold', '음식의 이름·구성 확인이 보류되어 룰렛에서 제외했습니다.', 'The identity or composition review is unresolved, so this food is withheld from roulette.'));
  if (state.invalidSelectionCount > 0) {
    const r = reason('stale_selection', '저장된 일부 조건을 확인할 수 없습니다. 필터를 다시 선택하거나 초기화해 주세요.', 'Some stored requirements are unrecognized. Reselect or reset the filters.');
    requirements.push({ result: 'UNKNOWN', reason: r }); reasons.push(r);
  }
  for (const optionId of unique(asArray(state.selectedOptions))) {
    const assessment = assessOption(food, optionId, data);
    if (assessment.avoidInExploration) excludedFromExploration = true;
    requirements.push({ optionId, ...assessment }); reasons.push(assessment.reason);
  }
  for (const termId of unique(asArray(state.excludedTerms))) {
    const term = asArray(data.terms).find(item => item.id === termId);
    const matches = asArray(food.ingredients).filter(item => item.termId === termId && SUPPORTED_INGREDIENTS.has(item.status));
    const certain = matches.filter(item => item.presence === 'core' && !ambiguous(item) && wikipediaUrls(item.sourceUrls).length > 0);
    const detailAssessment = !matches.length ? assessIngredientDetailTerm(food, termId, data) : null;
    let assessment;
    if (!term) assessment = { result: 'UNKNOWN', reason: reason('unrecognized_term', '선택한 재료 용어를 확인할 수 없습니다.', 'The selected ingredient term is unrecognized.', { termId }) };
    else if (certain.length) assessment = {
      result: 'FALSE', reason: reason('exact_ingredient_conflict', '선택한 바로 그 재료가 이 구성의 기본 재료로 기록되어 있습니다.', 'This exact selected ingredient term is documented as a core ingredient in this composition.', { termId, ingredientIds: certain.map(item => item.id), evidenceUrls: wikipediaUrls(certain.flatMap(item => asArray(item.sourceUrls))) }),
    };
    else if (matches.length) {
      excludedFromExploration = true;
      assessment = { result: 'UNKNOWN', reason: reason('possible_ingredient_avoided', '선택 재료·흔한 재료·변형·대안으로 기록되어 있습니다. 모든 조리법에 포함된다는 뜻은 아니지만 이번 탐색에서 제외합니다.', 'This term appears as optional, typical, variant or alternative. It is withheld from this exploration without claiming that every recipe contains it.', { termId, ingredientIds: matches.map(item => item.id), evidenceUrls: wikipediaUrls(matches.flatMap(item => asArray(item.sourceUrls))) }) };
    } else if (detailAssessment) {
      assessment = detailAssessment; excludedFromExploration = true;
    } else assessment = { result: 'UNKNOWN', reason: reason('ingredient_absence_unverified', '이 재료가 없다는 근거는 아직 없습니다. 같은 뜻·상위 분류·복합 재료로 자동 확장하지 않습니다.', 'Absence of this ingredient is unverified. Synonyms, broader groups and compound ingredients are not automatically expanded.', { termId }) };
    requirements.push({ termId, ...assessment }); reasons.push(assessment.reason);
  }
  let status = 'unfiltered';
  if (!discoverable) status = 'unknown';
  else if (requirements.some(item => item.result === 'FALSE')) status = 'fail';
  else if (requirements.length) status = requirements.every(item => item.result === 'TRUE') ? 'pass' : 'unknown';
  return { status, reasons, requirements, discoverable, excludedFromExploration, hasFilters: active(state), scope: 'documented_composition_only', venueSuitability: 'UNKNOWN' };
}

/** Arrays contain food objects; evaluationById contains their separate verdicts. */
export const getAvailableCountries = food => asArray(food.availableCountries || food.countries);

export function getPool(data, state) {
  const normalized = sanitizeState(state, data);
  const search = normalized.search.toLocaleLowerCase();
  const countryFoods = asArray(data.foods).filter(food => getAvailableCountries(food).includes(normalized.country));
  const all = countryFoods.filter(food =>
    getAvailableCountries(food).includes(normalized.country) &&
    (normalized.foodScope === 'all' || asArray(food.everydayCountries).includes(normalized.country)) &&
    (normalized.category === 'all' || asArray(food.categories).includes(normalized.category)) &&
    (!search || [food.nameKo, food.nameEn, ...asArray(food.localNames).map(item => typeof item === 'string' ? item : item.text)].filter(Boolean).join(' ').toLocaleLowerCase().includes(search)));
  const eligible = [], unknown = [], excluded = [];
  const evaluationById = Object.create(null);
  for (const food of all) {
    const evaluation = evaluateFood(food, normalized, data);
    evaluationById[food.id] = evaluation;
    if (!evaluation.discoverable || evaluation.status === 'fail' || evaluation.excludedFromExploration) excluded.push(food);
    else if (evaluation.status === 'unknown') unknown.push(food);
    else eligible.push(food);
  }
  const visible = normalized.mode === 'explore' ? [...eligible, ...unknown] : [...eligible];
  return { all, countryFoods, eligible, unknown, excluded, visible, evaluationById, mode: normalized.mode, foodScope: normalized.foodScope,
    hasFilters: active(normalized), counts: { all: all.length, eligible: eligible.length, unknown: unknown.length, excluded: excluded.length, visible: visible.length } };
}

function randomIndex(length, random) {
  const value = Number(random());
  const bounded = Number.isFinite(value) ? Math.max(0, Math.min(1 - Number.EPSILON, value)) : 0;
  return Math.floor(bounded * length);
}

/** The UI and draw share the exact pool, including the immediate-repeat rule. */
export function getDrawCandidates(pool, { lastId = null } = {}) {
  const foods = asArray(Array.isArray(pool) ? pool : pool?.visible);
  return foods.length > 1 ? foods.filter(food => food.id !== lastId) : [...foods];
}

/** Select a family uniformly, then a member. Variants do not multiply its odds. */
export function pickFood(pool, { lastId = null, random = Math.random } = {}) {
  const foods = getDrawCandidates(pool, { lastId });
  if (!foods.length) return null;
  const families = new Map();
  for (const food of foods) {
    const key = food.drawFamilyId || food.familyId || food.id;
    if (!families.has(key)) families.set(key, []);
    families.get(key).push(food);
  }
  const groups = [...families.values()];
  const members = groups[randomIndex(groups.length, random)];
  return members[randomIndex(members.length, random)];
}

/** Destination is a browsing choice, not a GPS location. Maps uses the query and optional city. */
export function buildMapsUrl(food, { language = 'en', city = '' } = {}) {
  const recordedQuery = text(typeof food.mapQuery === 'string' ? food.mapQuery : food.mapQuery?.term || food.mapQuery?.text, 300);
  const hasNonLatinLetters = [...recordedQuery].some(character => /\p{L}/u.test(character) && !/\p{Script=Latin}/u.test(character));
  const query = text(food.mapQueryEnglish, 300) || (hasNonLatinLetters ? text(food.nameEn, 300) : recordedQuery) || text(food.nameEn, 300) || recordedQuery;
  // A local alias may omit a corrected or regional qualifier even if there is no
  // parent relationship. Always retain the scoped English query alongside it.
  const local = asArray(food.localNames).find(item => typeof item === 'object' && text(item.text, 300));
  const localText = local ? text(local.text, 300) : '';
  const localQuery = language === 'local' && local ? [localText, localText.toLocaleLowerCase() === query.toLocaleLowerCase() ? '' : query].filter(Boolean).join(' ') : query;
  const location = text(city, 100);
  const url = new URL('https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set('query', [localQuery, location].filter(Boolean).join(' '));
  return url.href;
}
