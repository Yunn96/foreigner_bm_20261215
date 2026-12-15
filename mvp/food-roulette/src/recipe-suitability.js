import {fitsCheck,metrics} from './condition-review.js';
// Positive results apply to one identified recipe. Absence from a food description
// or from the application's general ingredient list does not qualify.
import {getPendingFoodReview} from './pending-food-reviews.js';
import {REGIONAL_OPTIONS} from './regional-ingredient-reviews.js';

const flesh = ['E001','E002','E003','E004'];
const land = [...flesh,'E005'];
const restricted = Object.freeze({
  plant: [], mineral: [], microbe: [],
  egg: ['E001','E003'], dairy: ['E001','E004'], honey: ['E001'],
  allium: ['P008'], fish: [...flesh,'P003'], pork: [...land,'P001'],
  beef: [...land,'P002'], poultry: land, otherLand: land,
  unidentifiedMeat: [...land,'P001','P002','P003'],
  unknown: REGIONAL_OPTIONS,
});
const recipesForData = new WeakMap();
const seafoodByData = new WeakMap();
const text = value => typeof value === 'string' && value.trim().length > 0;
const unique = items => new Set(items).size === items.length;

function approvedRecipe(row, food) {
  if (!food || row.compositionId !== food.compositionId || !text(row.id)
      || !text(row.labelKo) || !text(row.labelEn) || !text(row.publisher) || !text(row.locator)
      || !text(row.methodKo) || !text(row.methodEn) || !/^[a-f0-9]{64}$/.test(row.passageHash)
      || !Array.isArray(row.countries) || !row.countries.length || !unique(row.countries)
      || !row.countries.every(c => (food.availableCountries || food.countries).includes(c))
      || !Array.isArray(row.parts) || !row.parts.length || !Array.isArray(row.hold)
      || !row.hold.every(option => REGIONAL_OPTIONS.includes(option))) return null;
  let url;
  try { url = new URL(row.url); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  if (row.componentSources && (!Array.isArray(row.componentSources) || !row.componentSources.every(source => {
    try {
      const item = new URL(source.url);
      return text(source.label) && item.protocol === 'https:' && !item.username && !item.password;
    } catch { return false; }
  }))) return null;
  if (row.mapNames && (!text(row.mapNames.local) || !text(row.mapNames.en))) return null;
  if (row.plantBase !== undefined && !row.parts.some(part => part.type === 'plant' && part.name === row.plantBase)) return null;
  const tags = ['kit','simple','plant','temple','dry','tea'];
  if (row.observanceTags && (!Array.isArray(row.observanceTags) || !unique(row.observanceTags)
      || !row.observanceTags.every(tag=>tags.includes(tag)))) return null;
  if(row.mealChecks && (!Array.isArray(row.mealChecks) || !unique(row.mealChecks) || !row.mealChecks.every(text)))return null;
  if(row.mealConflicts && (Array.isArray(row.mealConflicts) || typeof row.mealConflicts !== 'object' ||
    !Object.entries(row.mealConflicts).every(([key,value])=>text(key)&&text(value?.ko)&&text(value?.en)&&!row.mealChecks?.includes(key))))return null;
  if(row.nutrition){
    const n=row.nutrition;
    if(n.basis!=='100g-edible-prepared'||n.source!==row.url||!text(n.locator)||!n.per100
      || !Object.keys(n.per100).length
      || (['sodium','potassium','phosphorus'].some(k=>k in n.per100) && (!/^https:\/\//.test(n.mineralSource||'') || !text(n.mineralLocator)))
      || !Object.entries(n.per100).every(([key,value])=>Object.hasOwn(metrics,key)&&Number.isFinite(value)&&value>=0))return null;
  }
  const blocked = new Set(row.hold);
  for (const part of row.parts) {
    if (!text(part.name) || !Object.hasOwn(restricted,part.type)) return null;
    for (const id of restricted[part.type]) blocked.add(id);
  }
  return {...row, matches:REGIONAL_OPTIONS.filter(id => !blocked.has(id))};
}

export function applyRecipeSuitability(data, layer) {
  if (layer?.schemaVersion !== 1 || !Array.isArray(layer.recipes)) return data;
  const foods = new Map(data.foods.map(f => [f.id, f]));
  const grouped = new Map(), seen = new Set();
  for (const row of layer.recipes) {
    const recipe = approvedRecipe(row, foods.get(row.foodId));
    if (!recipe || seen.has(row.id)) throw Error('Invalid recipe assessment: '+row.id);
    seen.add(row.id);
    if (!grouped.has(row.foodId)) grouped.set(row.foodId, []);
    grouped.get(row.foodId).push(recipe);
  }
  const findings = layer.seafoodFindings ?? [];
  if (!Array.isArray(findings)) throw Error('Invalid seafood findings');
  const byFood = new Map();
  for (const row of findings) {
    const food = foods.get(row.foodId);
    const url = new URL(row.url);
    if (!food || row.compositionId !== food.compositionId || !['core','variant'].includes(row.scope)
        || ![row.ingredientKo,row.ingredientEn,row.preparation,row.locator].every(text)
        || !/^[a-f0-9]{64}$/.test(row.passageHash) || url.protocol !== 'https:' || url.username || url.password
        || !Array.isArray(row.countries) || !row.countries.length || !unique(row.countries)
        || !row.countries.every(c => (food.availableCountries || food.countries).includes(c))) {
      throw Error('Invalid seafood evidence: '+row.foodId);
    }
    if (!byFood.has(food.id)) byFood.set(food.id, []);
    byFood.get(food.id).push(row);
  }
  seafoodByData.set(data, byFood);
  recipesForData.set(data, grouped);
  return data;
}

export function documentedForms(data,food,country) {
  return (recipesForData.get(data)?.get(food.id)||[]).filter(r=>r.countries.includes(country));
}
export function matchDocumentedRecipe(data, food, state, requirements) {
  if ((!requirements.length && !state.recipeTags?.length && !state.reviewChecks?.length) || state.invalidSelectionCount || state.excludedTerms?.length
      || getPendingFoodReview(food.id) || requirements.some(r => !r.optionId || r.result === 'FALSE')) return null;
  return recipesForData.get(data)?.get(food.id)?.find(recipe =>
    recipe.countries.includes(state.country) &&
    (state.reviewChecks || []).every(item=>fitsCheck(recipe,item)) &&
    (state.recipeTags || []).every(tag => recipe.observanceTags?.includes(tag)
      && (!['simple','plant','temple','dry'].includes(tag) || recipe.matches.includes('E001'))
      && (!['simple','plant','temple'].includes(tag) || recipe.matches.includes('P008'))) &&
    (!state.selectedOptions?.includes('E008') || recipe.matches.includes('E001') || Boolean(recipe.plantBase)) &&
    requirements.every(r => recipe.matches.includes(r.optionId))) || null;
}

// A recipe containing shellfish or fish can coexist with a documented seafood-free version.
// Only a conflict intrinsic to the catalogue entry precludes every recipe match.
export function documentedSeafoodConflict(data, food, country) {
  const findings = seafoodByData.get(data)?.get(food.id)?.filter(row => row.countries.includes(country)) || [];
  const evidence = findings.find(row => row.scope === 'core') || findings[0];
  const recipe = !evidence && recipesForData.get(data)?.get(food.id)?.find(row =>
    row.countries.includes(country) && row.parts.some(part => part.type === 'fish'));
  if (!evidence && !recipe) return null;
  const core = evidence?.scope === 'core';
  const ko = evidence?.ingredientKo || '동물성 해산물';
  const en = evidence?.ingredientEn || 'fish or shellfish';
  return {result:core ? 'FALSE' : 'UNKNOWN', avoidInExploration:true, reason:{
    type:core ? 'seafood_core' : 'seafood_variant', optionId:'P003',
    messageKo:core ? `해산물 제외 조건과 충돌하는 주재료가 확인됐습니다 (${ko}).`
      : `조리법에서 해산물 재료를 확인했습니다 (${ko}). 해산물 없는 배합을 확인할 때까지 이 조건의 추첨에서 보류합니다.`,
    messageEn:core ? `This dish includes ${en} as a defining ingredient.`
      : `A documented preparation uses ${en}. The draw is withheld until a seafood-free version is confirmed.`,
    evidenceUrls:[evidence?.url || recipe.url],
  }};
}

// A conflict in one recipe withholds exploration but permits a separate, verified alternative.
export function documentedIngredientConflict(data, food, country, optionId) {
  if (!['E001','E002','E003','E004','E005','P008'].includes(optionId)) return null;
  const recipe = recipesForData.get(data)?.get(food.id)?.find(row =>
    row.countries.includes(country) && row.parts.some(part => part.type !== 'unknown' && restricted[part.type].includes(optionId)));
  if (!recipe) return null;
  const allium = optionId === 'P008';
  return {result:'UNKNOWN', avoidInExploration:true, reason:{
    type:allium ? 'allium_variant' : 'animal_ingredient_variant', optionId,
    messageKo:`조리법 ‘${recipe.labelKo}’에 ${allium ? '파류' : '선택한 조건에서 제외하는 동물성 재료'}가 들어갑니다. 조건을 충족하는 다른 배합을 확인할 때까지 추첨에서 보류합니다.`,
    messageEn:`The documented preparation “${recipe.labelEn}” contains ${allium ? 'alliums' : 'an animal ingredient excluded by this selection'}. The draw is withheld until a qualifying recipe is confirmed.`,
    evidenceUrls:[recipe.url],
  }};
}

export function documentedAlliumConflict(data, food, country) {
  return documentedIngredientConflict(data, food, country, 'P008');
}
