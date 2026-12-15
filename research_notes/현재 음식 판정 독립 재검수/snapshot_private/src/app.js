import { DEFAULT_STATE, readState, saveState, sanitizeState, getPool, evaluateFood, getDrawCandidates, pickFood, buildMapsUrl, getAvailableCountries } from './engine.js';
import { getOptionPolicy } from './policy.js';
import { createShuffleFrames } from './shuffle.js';
import { applyMealScope, applyDiningScope, getMealReview } from './catalog.js';
import { applyDietaryCorrections } from './corrections.js';
import { applyIngredientGuards } from './ingredient-guards.js';
import { sourceLinkItems } from './sources.js';
import { applyIngredientDetails, ingredientDetailTermIds, ingredientSourceItems } from './ingredient-details.js';
import { ingredientDetailMarkup } from './ingredient-detail-view.js';
import { indexFoodArt } from './food-art.js';

let foodArtById = new Map();
function foodArt(food, fallback = '') {
  const art = foodArtById.get(food.id);
  return art ? `<span class="food-art-asset" data-art-state="loading"><span class="food-art-fallback"><span aria-hidden="true">✧</span><small>${state.language === 'ko' ? '이미지 준비 중' : 'Image loading'}</small></span><img class="food-illustration" src="${esc(art.url)}" width="${art.width}" height="${art.height}" alt="" loading="lazy" decoding="async"></span>` : fallback;
}

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const number = value => Number(value).toLocaleString();
const COMMON = ['E001','E002','E005','P001','P002','P003'];
const words = {
  ko: {
    navSpin:'오늘의 한 입',navExplore:'음식 탐색',navSaved:'저장한 음식',eyebrow:'작은 우연, 맛있는 여행',hero1:'어디로 떠나든,',hero2:'다음 한 입은 새롭게.',heroCopy:'나라를 고르고 취향을 더해요. 전체 후보에서 오늘의 한 입을 뽑아보세요.',loading:'여행의 메뉴를 펼치고 있어요…',loadError:'음식 목록을 불러오지 못했어요.',loadErrorCopy:'연결을 확인하고 다시 시도해 주세요.',retry:'다시 불러오기',tripSettings:'내 여행의 메뉴',destination:'어느 나라에서 먹을까요?',preferences:'식이조건을 더해요',optional:'선택',allOptions:'식이조건 119개 모두 보기',ingredientsAvoid:'피하고 싶은 재료',addIngredient:'재료 직접 고르기',resetFilters:'조건 초기화',filterFootnote:'현지의 전통 음식부터 즐겨 먹는 외국 음식까지 찾아요. 식당별 조리법과 재료는 달라질 수 있어요.',wheelTitle:'오늘은 어떤 맛을 만날까요?',spin:'오늘의 메뉴 뽑기',spinAgain:'한 번 더 뽑기',spinning:'새로운 맛을 찾는 중…',spinUnknown:'재료 확인 후보 추첨',recent:'방금 만난 음식들',clear:'지우기',exploreEyebrow:'마음 가는 메뉴를 직접 고르고 싶다면',foodSearch:'음식 이름 검색',showMore:'음식 더 보기',savedTitle:'다음에 먹어볼 음식',localOnly:'이 브라우저에 저장돼요',dataTitle:'궁금한 음식부터, 확인은 꼼꼼하게.',footer:'Travel far. Eat curious.',attribution:'자료 요약·번역·구조화 / 음식별 원문 링크 제공',chooseCountry:'어느 나라로 떠나볼까요?',countrySearch:'나라 이름 검색',chooseOptions:'내 식이조건 고르기',optionsNotice:'여러 조건을 함께 적용해요. ‘일부 제외 가능’은 확인된 충돌만 거르며, ‘개별 확인 필요’ 조건은 아직 자동 판정하지 못해요. 어느 조건도 적합을 보장하지 않아요.',optionSearch:'비건, 알레르기, 종교, 저염식…',done:'선택 완료',termsNotice:'고른 재료명과 정확히 연결된 기록만 제외해요. 비슷한 이름·다른 언어·소스 속 성분까지 자동으로 묶지 않으며, 알레르기 판정을 대신하지 않아요.',termSearch:'소고기, 달걀, garlic…',foodDetail:'한 입 더 알아보기',all:'전체',partial:'일부 제외 가능',manual:'개별 확인 필요',unknown:'재료 확인 필요',unfiltered:'일반 음식 탐색',pass:'구성 확인',fail:'선택 조건으로 제외',possible:'재료 충돌·가능성으로 보류',goMaps:'Google 지도에서 찾기',save:'저장하기',unsave:'저장 취소',savedToast:'다음에 먹어볼 음식에 저장했어요.',unsavedToast:'저장 목록에서 뺐어요.',storageError:'브라우저에 저장할 수 없어 이번 방문에서만 유지돼요.',savedLimit:'저장 목록은 200개까지 담을 수 있어요.',noResultTitle:'다음 한 입이 기다려요',noResultCopy:'추첨하면 음식과 재료, 지도 검색이 여기에 나타나요.',noEligibleTitle:'조건 충족을 확정한 음식이 아직 없어요',noEligibleCopy:'기록된 재료는 일부예요. 알려진 충돌은 제외하지만, 나머지도 조건에 맞는다고 확정할 수 없어요.',exploreUnknown:'미확인 후보도 살펴보기',exploreActive:'재료 확인 후보를 탐색하고 있어요',exploreActiveCopy:'조건 충족 음식이 아니에요. 재료·소스·조리법을 식당에 직접 확인한 뒤 선택해 주세요.',strict:'확정된 후보만 보기',noUnknown:'남은 확인 후보가 없어요. 조건을 직접 조정해 주세요.',emptySearch:'검색 결과가 없어요. 다른 이름으로 찾아보세요.',emptySaved:'마음에 드는 음식의 ♡를 눌러 나만의 여행 메뉴를 모아보세요.',mapLanguage:'검색할 음식 이름',englishName:'영문 이름',localName:'현지 이름',mapCity:'찾을 도시·지역',mapCityPlaceholder:'예: 서울 명동 (선택)',mapNote:'지역을 비워두면 Google 지도 설정을 사용해요. 검색 결과의 실제 재료·식이조건 적합 여부는 식당에 확인해 주세요.',ingredients:'기록된 재료',core:'기본 구성',typical:'흔한 구성',optionalIngredient:'선택 가능',variant:'변형·대안',unknownPresence:'포함 방식 미확인',sourceDetails:'판정 근거와 원문 보기',sourceTitle:'Wikipedia 원문',uncertaintyTitle:'아직 확인할 내용',uncertaintyEn:'일부 재료만 기록되어 있어요. 정확한 분량·복합 소스 성분·교차접촉·식당 인증은 확인되지 않았어요.',noIngredients:'아직 표시할 수 있는 재료 기록이 없어요.',selected:'선택됨',remove:'제거',selectionCount:'개 선택',foodsUnit:'개 음식',emptyWheel:'조건을 확인해 주세요',strictNote:'미확인 음식을 조건 충족 음식으로 추첨하지 않아요.',defaultNote:'새로운 음식을 발견하는 룰렛이에요. 식당의 재료는 따로 확인해 주세요.',unknownSpinNote:'미확인 후보 추첨 · 식이조건 적합 판정이 아니에요',browseBlocked:'선택 조건을 충족한다고 확인된 음식이 없어요. 위에서 ‘미확인 후보도 살펴보기’를 선택하면 재료를 직접 확인할 후보를 볼 수 있어요.',stale:'저장된 일부 조건을 읽을 수 없어요. 조건을 초기화하고 다시 선택해 주세요.',termsScope:'현재 나라의 음식에 기록된 재료부터 보여드려요. 검색하면 전체 재료에서 찾아요.',translationPending:'원문 표기 · 번역 검토 중',relatedScope:'Wikipedia에 기록된 특정 음식 구성입니다. 모든 조리법에 적용되지 않습니다.',savedContext:'저장한 음식도 현재 선택한 식이조건을 기준으로 표시해요.',removedByFilters:'선택 조건을 바꾸면 기존 추첨 결과는 지워져요.',browseCountry:'의 맛을 더 만나보세요',similar:'같은 음식의 변형이 많아 확률이 쏠리지 않도록 음식 계열을 먼저 고른 뒤 한 가지를 뽑아요. 카드가 지나가는 순서는 추첨 연출이며, 직전 음식은 다른 후보가 있을 때 한 번 쉬어요.',noCountries:'찾는 나라가 없어요.',noOptions:'찾는 조건이 없어요.',noTerms:'찾는 재료가 없어요.',queryLabel:'지도 검색어',filtersSummary:'조건 충족 확인',excludedSummary:'제외',unknownSummary:'미확인',availableSummary:'탐색할 음식',unsupportedSummary:'개 조건은 자동 판정 미지원',shortVegetarian:'채식',shortPescatarian:'페스코',shortNoPork:'돼지고기 제외',shortNoBeef:'소고기 제외',shortNoSeafood:'해산물 제외',more:'더 보기',fewer:'접기',candidateTitle:'전체 후보 목록',expandCandidates:'목록 펼치기',collapseCandidates:'목록 접기',candidateHelp:'전체 목록을 스크롤하거나 펼쳐서 볼 수 있어요. 음식명을 누르면 재료와 근거가 열려요.',drawMethod:'추첨 방식',shuffleReady:'오늘의 한 입은?',shuffleReadyCopy:'목록의 모든 후보가 추첨에 참여해요.',lastDraw:'직전 추첨 · 이번엔 쉬어요',allCandidates:'모든 후보를 함께 섞고 있어요',picked:'오늘의 메뉴를 찾았어요'
  },
  en: {
    navSpin:'Your next bite',navExplore:'Explore foods',navSaved:'Saved foods',eyebrow:'A little chance. A delicious journey.',hero1:'Wherever you go,',hero2:'try a new kind of bite.',heroCopy:'Pick a country, add your preferences, and discover your next bite from the full menu.',loading:'Unfolding a world of flavours…',loadError:'We couldn’t load the food collection.',loadErrorCopy:'Check your connection and try again.',retry:'Try again',tripSettings:'Make it your trip',destination:'Where will you eat?',preferences:'Add dietary preferences',optional:'Optional',allOptions:'Browse all 119 dietary options',ingredientsAvoid:'Ingredients to avoid',addIngredient:'Choose ingredients',resetFilters:'Reset preferences',filterFootnote:'Explore local cuisine and international dishes enjoyed there. Recipes and ingredients vary between restaurants.',wheelTitle:'What will your next bite be?',spin:'Find my next bite',spinAgain:'Shuffle again',spinning:'Finding your next bite…',spinUnknown:'Shuffle unverified candidates',recent:'Your recent discoveries',clear:'Clear',exploreEyebrow:'THERE’S MORE ON THE MENU',foodSearch:'Search food names',showMore:'Show more foods',savedTitle:'A taste for another day',localOnly:'Saved in this browser',dataTitle:'Stay curious. Check the ingredients.',footer:'Travel far. Eat curious.',attribution:'Adapted summaries, translations & structured data. Original links with each food.',chooseCountry:'Where shall we go?',countrySearch:'Search countries',chooseOptions:'Choose your dietary preferences',optionsNotice:'All selected requirements apply together. “Partial exclusions” removes documented conflicts only. “Check individually” has no automatic assessment yet. Neither guarantees suitability.',optionSearch:'Vegan, allergies, religion, low sodium…',done:'Done',termsNotice:'Only records linked to the exact selected term are excluded. Similar names, other languages and ingredients within sauces are not automatically matched. This is not an allergy assessment.',termSearch:'Beef, egg, garlic…',foodDetail:'A closer look at your next bite',all:'All',partial:'Partial exclusions',manual:'Check individually',unknown:'Ingredients need checking',unfiltered:'General food discovery',pass:'Composition checked',fail:'Excluded by your preferences',possible:'Held: possible ingredient conflict',goMaps:'Find on Google Maps',save:'Save food',unsave:'Unsave food',savedToast:'Saved for another delicious day.',unsavedToast:'Removed from saved foods.',storageError:'Your browser cannot save this. Changes last for this visit only.',savedLimit:'You can save up to 200 foods.',noResultTitle:'Your next bite is waiting',noResultCopy:'Shuffle to discover a food, its recorded ingredients, and a way to find it nearby.',noEligibleTitle:'No fully verified matches yet',noEligibleCopy:'Only part of each recipe is documented. Known conflicts are excluded, but remaining foods are not confirmed to meet your requirements.',exploreUnknown:'Explore unverified candidates',exploreActive:'You’re exploring unverified foods',exploreActiveCopy:'These are not confirmed matches. Check ingredients, sauces and preparation with the restaurant before choosing.',strict:'Show verified candidates only',noUnknown:'No candidates remain. Adjust your preferences yourself.',emptySearch:'No foods found. Try another name.',emptySaved:'Tap ♡ on a food to keep a little travel menu for later.',mapLanguage:'Food name for search',englishName:'English name',localName:'Local name',mapCity:'City or neighbourhood',mapCityPlaceholder:'e.g. Seoul Myeongdong (optional)',mapNote:'Leave the area blank to use Google Maps settings. Check actual ingredients and dietary suitability with the restaurant.',ingredients:'Recorded ingredients',core:'Core composition',typical:'Typical',optionalIngredient:'Optional',variant:'Variant / alternative',unknownPresence:'Presence unspecified',sourceDetails:'See evidence & original sources',sourceTitle:'Wikipedia sources',uncertaintyTitle:'Still to verify',uncertaintyEn:'Only partial ingredients are documented. Exact amounts, compound sauces, cross-contact and venue certifications remain unverified.',noIngredients:'No reviewed ingredient records are available yet.',selected:'Selected',remove:'Remove',selectionCount:'selected',foodsUnit:'foods',emptyWheel:'Review your preferences',strictNote:'Unverified foods are never drawn as confirmed dietary matches.',defaultNote:'A draw for food discovery. Check the restaurant’s actual ingredients.',unknownSpinNote:'Unverified discovery · dietary suitability is not established',browseBlocked:'No foods are confirmed to meet all selected requirements. Choose “Explore unverified candidates” above to browse foods whose ingredients need checking.',stale:'Some saved preferences could not be recognized. Reset and select them again.',termsScope:'Ingredients recorded in this country appear first. Search to find terms across the full collection.',translationPending:'Original term · translation under review',relatedScope:'A specific composition described on Wikipedia. It does not apply to every recipe.',savedContext:'Saved foods are also assessed against your current dietary preferences.',removedByFilters:'Changing preferences clears the previous spin result.',browseCountry:' — a little more to discover',similar:'We choose a food family first, then one variety, so extra variants do not multiply a family’s odds. The card sequence illustrates the draw. The previous food sits out once when alternatives exist.',noCountries:'No matching countries.',noOptions:'No matching preferences.',noTerms:'No matching ingredients.',queryLabel:'Map search',filtersSummary:'Verified matches',excludedSummary:'Excluded',unknownSummary:'Unverified',availableSummary:'Foods to discover',unsupportedSummary:'options lack automatic assessment',shortVegetarian:'Vegetarian',shortPescatarian:'Pescatarian',shortNoPork:'No pork',shortNoBeef:'No beef',shortNoSeafood:'No seafood',more:'Show more',fewer:'Show less',candidateTitle:'The full candidate list',expandCandidates:'Expand list',collapseCandidates:'Collapse list',candidateHelp:'Scroll or expand to see the full list. Select a food to see its ingredients and sources.',drawMethod:'How the draw works',shuffleReady:'Your next delicious bite?',shuffleReadyCopy:'Every candidate in the list takes part.',lastDraw:'Previous pick · sitting out',allCandidates:'Shuffling the full candidate pool',picked:'Your next bite is here'
  }
};
let data, state, pool, foodById, optionById, termById;
let boardExpanded = false;
let storage = null, selectedFood = null, dialogFood = null, browseSearch = '', browseLimit = 12, optionGroup = 'all', spinning = false, spinToken = 0, toastTimer;
try { storage = window.localStorage; } catch { /* Session-only UI remains usable. */ }
Object.assign(words.ko, {
  culinaryContext:'음식 문화 연결', diningContext:'에서도 먹는 메뉴', compositionMatch:'구성 연결 확인', foodScopeTitle:'어떤 메뉴를 찾아볼까요?', everydayScope:'현지인의 한 끼', allScope:'전체 수록 음식',
  everydayScopeCopy:'전통 음식과 현지에서 즐겨 먹는 외국 메뉴를 함께 모았어요. 일상 식사·인기 메뉴·지역 주요리의 근거를 확인했어요.',
  allScopeCopy:'전통식·간식·반찬과 일상성이 아직 확인되지 않은 음식까지 기존 자료를 함께 봐요.',
  scopeDifference:'한 끼와 전체의 차이',
  scopeDifferenceCopy:'전체는 이 나라와 연결된 수록 음식이에요. 한 끼는 그중 점심·저녁으로 선별한 메뉴이며, 현지에서 즐겨 먹는 외국 음식도 포함해요. 아래 수는 식이조건 적용 전이에요.',
  scopeNotRare:'한 끼에 없다고 드문 음식이라는 뜻은 아니에요. 음식의 역할과 확인한 자료 범위에 따라 숫자가 달라져요.',
  scopeMeals:'한 끼로 선별', scopeOtherRoles:'간식·반찬·특별식 등', scopePending:'식사 이용 미확인',
  mealEvidence:'이 메뉴를 담은 이유', mealUnverified:'이 나라에서 자주 먹는 한 끼인지 아직 확인하지 못했어요. 드문 음식이라는 뜻은 아니에요.',
  mealVerified:'현지 식사 근거 확인', mealContextual:'현지 이용 설명을 바탕으로 선별', mealLocality:'확인한 지역', outsideMealScope:'기본 한 끼 목록 밖의 음식',
  noMealsTitle:'현지 한 끼 근거를 더 모으고 있어요', noMeals:'이 범위에서 확인된 후보가 없어요. ‘전체 수록 음식’에서 다른 기록을 살펴볼 수 있어요.'
});
Object.assign(words.en, {
  culinaryContext:'Culinary context', diningContext:'Also eaten in', compositionMatch:'Composition match', foodScopeTitle:'What kind of menu?', everydayScope:'Local meals', allScope:'Full collection',
  everydayScopeCopy:'Local cuisine and international favourites, selected from evidence of everyday, popular and familiar regional meals.',
  allScopeCopy:'Also browse traditional foods, snacks, sides and dishes whose everyday use is still unverified.',
  scopeDifference:'Why are the counts different?',
  scopeDifferenceCopy:'Full collection includes our records linked to this country. Local meals selects lunch and dinner dishes, including international favourites eaten there. Counts are before dietary filters.',
  scopeNotRare:'Being outside Local meals does not mean a food is rare. Counts reflect food roles and the evidence reviewed so far.',
  scopeMeals:'Selected local meals', scopeOtherRoles:'Snacks, sides, special meals', scopePending:'Meal use not yet verified',
  mealEvidence:'Why this food is included', mealUnverified:'Everyday meal use in this country is not yet verified. This does not mean the food is rare.',
  mealSnackRole:'Recorded mainly as a snack, dessert or breakfast food, so it sits outside this lunch and dinner selection.',
  mealSideRole:'Recorded as a side dish or meal component, rather than a complete lunch or dinner choice on its own.',
  mealSpecialRole:'Kept in Full collection because the reviewed use is limited to a special meal context. This does not mean the food is rare.',
  mealVerified:'Local meal evidence', mealContextual:'Selected from local-use descriptions', mealLocality:'Documented locality', outsideMealScope:'Outside the default meal selection',
  noMealsTitle:'Local meal evidence is still limited', noMeals:'No local meals are documented in this scope yet. Choose “Full collection” to browse the other records.'
});
const t = key => words[state?.language || 'ko'][key] ?? key;
const name = item => item?.[state?.language === 'en' ? 'nameEn' : 'nameKo'] || item?.nameEn || item?.raw || '';
const country = () => data.countries.find(item => item.code === state.country);
const policyText = optionId => getOptionPolicy(optionId)[state.language === 'en' ? 'selectionScopeEn' : 'selectionScopeKo'];
const hasFilters = () => state.selectedOptions.length || state.excludedTerms.length || state.invalidSelectionCount;
const shortOption = option => {
  const key = {E002:'shortVegetarian',E005:'shortPescatarian',P001:'shortNoPork',P002:'shortNoBeef',P003:'shortNoSeafood'}[option.id];
  return key ? t(key) : name(option);
};
function persist() { if (!saveState(storage, state)) toast(t('storageError')); }
function toast(message) { clearTimeout(toastTimer); $('toast').textContent = message; $('toast').hidden = false; toastTimer = setTimeout(() => $('toast').hidden = true, 4000); }
function translate() {
  document.documentElement.lang = state.language;
  document.title = state.language === 'ko' ? 'BiteTrip — 여행의 다음 한 입' : 'BiteTrip — Your next delicious discovery';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-placeholder]').forEach(el => el.placeholder = t(el.dataset.placeholder));
  $('language-label').textContent = state.language === 'ko' ? 'KO / EN' : 'EN / KO';
  $('language-toggle').setAttribute('aria-label', state.language === 'ko' ? 'Switch to English' : '한국어로 전환');
}
function empty(message) { return `<p class="empty-state">${esc(message)}</p>`; }
function badge(evaluation) {
  const status = evaluation.excludedFromExploration ? 'possible' : evaluation.status;
  return `<span class="status-badge status-${esc(evaluation.status)}">${esc(t(status))}</span>`;
}
function changeFilters(update) {
  spinToken++; spinning = false; selectedFood = null; boardExpanded = false;
  state = sanitizeState({...state,...update,mode:'strict'}, data);
  browseLimit = 12; persist(); render();
  $('candidate-scroll').scrollTop = 0;
}
function toggleOption(id) {
  if (!optionById.has(id)) return;
  const refocus = document.activeElement?.dataset.option === id;
  changeFilters({selectedOptions: state.selectedOptions.includes(id) ? state.selectedOptions.filter(item => item !== id) : [...state.selectedOptions,id]});
  renderOptions();
  if (refocus) document.querySelector(`[data-option="${id}"]`)?.focus({preventScroll:true});
}
function toggleTerm(id) {
  if (!termById.has(id)) return;
  changeFilters({excludedTerms: state.excludedTerms.includes(id) ? state.excludedTerms.filter(item => item !== id) : [...state.excludedTerms,id]});
  renderTerms();
}
function resetFilters() { changeFilters({selectedOptions:[],excludedTerms:[],invalidSelectionCount:0,category:'all',search:''}); }
function renderSummary() {
  const c = pool.counts;
  let html = `<div class="summary-count"><span>${esc(t(hasFilters() ? 'filtersSummary' : 'availableSummary'))}</span><strong>${number(c.eligible)}<small>${esc(t('foodsUnit'))}</small></strong></div>`;
  if (hasFilters()) {
    html += `<div class="summary-breakdown"><span>${esc(t('excludedSummary'))} <b>${c.excluded}</b></span><span>${esc(t('unknownSummary'))} <b>${c.unknown}</b></span></div>`;
    const unsupported = state.selectedOptions.filter(id => !getOptionPolicy(id).screeningSupported).length;
    if (unsupported) html += `<p class="support-note">${unsupported}${state.language === 'ko' ? '' : ' '}${esc(state.language === 'en' && unsupported === 1 ? 'option lacks automatic assessment' : t('unsupportedSummary'))}</p>`;
    if (state.invalidSelectionCount) html += `<p class="notice notice-warning">${esc(t('stale'))}</p>`;
    if (state.mode === 'strict') {
      html += `<div class="notice notice-warning"><strong>${esc(t('noEligibleTitle'))}</strong><p>${esc(t('noEligibleCopy'))}</p></div>`;
      if (c.unknown && !state.invalidSelectionCount) html += `<button id="explore-unknown" class="button button-secondary explore-unknown">${esc(t('exploreUnknown'))} <span aria-hidden="true">↗</span></button>`;
      else if (!state.invalidSelectionCount) html += `<p class="support-note">${esc(t('noUnknown'))}</p>`;
    } else {
      html += `<div class="notice notice-warning"><strong>${esc(t('exploreActive'))}</strong><p>${esc(t('exploreActiveCopy'))}</p></div><button id="strict-mode" class="text-button">${esc(t('strict'))}</button>`;
    }
  }
  $('filter-summary').innerHTML = html;
  $('reset-filters').hidden = !hasFilters();
}
function renderFilters() {
  $('country-flag').textContent = country().flag;
  $('country-current').textContent = name(country());
  $('country-food-count').textContent = data.mealScopeAvailable
    ? (state.language === 'ko' ? `한 끼 ${country().everydayCount} · 전체 ${country().count}개` : `${country().everydayCount} meals · ${country().count} total`)
    : `${country().count} ${t('foodsUnit')}`;
  $('food-scope-control').hidden = !data.mealScopeAvailable;
  document.querySelectorAll('[name="food-scope"]').forEach(input => input.checked = input.value === state.foodScope);
  $('scope-description').textContent = t(state.foodScope === 'everyday' ? 'everydayScopeCopy' : 'allScopeCopy');
  $('country-review-note').hidden = !country().surveyReview;
  $('country-review-note').textContent = state.language === 'ko'
    ? '이 나라의 일상식·지역 식사·외국 음식·현지화 메뉴를 같은 기준으로 살폈어요. 확인한 자료 범위의 메뉴를 담았어요.'
    : 'Everyday, regional, adopted and localized meals were reviewed using the same criteria for this destination. The collection reflects the sources checked.';
  const countryFoods = data.foods.filter(food => getAvailableCountries(food).includes(state.country));
  const pendingMeals = countryFoods.filter(food => !getMealReview(food, state.country) || getMealReview(food, state.country).tier === 'usage_unverified').length;
  const mealCount = country().everydayCount || 0;
  $('scope-breakdown').innerHTML = [['scopeMeals', mealCount], ['scopeOtherRoles', countryFoods.length - mealCount - pendingMeals], ['scopePending', pendingMeals]]
    .map(([label, count]) => `<div><dt>${esc(t(label))}</dt><dd>${number(count)}</dd></div>`).join('');
  $('common-options').innerHTML = COMMON.map(id => {
    const option = optionById.get(id), active = state.selectedOptions.includes(id);
    return `<button class="chip ${active ? 'selected' : ''}" data-option="${id}" aria-pressed="${active}" title="${esc(name(option))}">${active ? '✓ ' : ''}${esc(shortOption(option))}</button>`;
  }).join('');
  $('selected-options').innerHTML = state.selectedOptions.filter(id => !COMMON.includes(id)).map(id => `<button class="selected-chip" data-option="${id}" aria-label="${esc(t('remove')+' '+name(optionById.get(id)))}">${esc(name(optionById.get(id)))} <span aria-hidden="true">×</span></button>`).join('');
  $('selected-terms').innerHTML = state.excludedTerms.map(id => `<button class="selected-chip" data-term="${id}" aria-label="${esc(t('remove')+' '+name(termById.get(id)))}">${esc(name(termById.get(id)))} <span aria-hidden="true">×</span></button>`).join('');
  renderSummary();
}
function drawCandidates() { return getDrawCandidates(pool,{lastId:state.history[0]}); }
function showShuffleFood(food, settled = false) {
  const index = pool.visible.findIndex(item => item.id === food.id);
  $('shuffle-name').textContent = name(food);
  $('shuffle-subtitle').textContent = state.language === 'ko' ? food.nameEn : (food.localNames[0]?.text || name(country()));
  const hasArt = settled && foodArtById.has(food.id);
  $('shuffle-glyph').innerHTML = hasArt ? foodArt(food) : foodGlyph(food);
  $('shuffle-glyph').classList.toggle('has-food-art', hasArt);
  $('shuffle-position').textContent = `#${String(index + 1).padStart(2,'0')}`;
  $('shuffle-stage').classList.toggle('is-settled',settled);
  document.querySelectorAll('.candidate-item.is-active').forEach(el => el.classList.remove('is-active'));
  const item = document.querySelector(`[data-candidate="${food.id}"]`);
  item?.classList.add('is-active');
}
function renderCandidateBoard() {
  const candidates = drawCandidates(), ids = new Set(candidates.map(food => food.id));
  $('candidate-summary').textContent = state.language === 'ko'
    ? `조건 반영 ${pool.visible.length}개 모두 표시 · 다음 추첨 ${candidates.length}개`
    : `All ${pool.visible.length} filtered foods shown · ${candidates.length} in the next draw`;
  const skipped = pool.visible.find(food => !ids.has(food.id));
  $('candidate-repeat').hidden = !skipped;
  $('candidate-repeat').textContent = skipped ? (state.language === 'ko' ? `직전 음식 ‘${name(skipped)}’은 연속 추첨을 피하려고 이번 한 번만 제외해요.` : `The previous pick, ${name(skipped)}, sits out this draw to avoid an immediate repeat.`) : '';
  $('candidate-list').innerHTML = pool.visible.map((food,index) => `<li class="candidate-item ${ids.has(food.id) ? '' : 'is-resting'} ${selectedFood?.id === food.id ? 'is-active' : ''}" data-candidate="${esc(food.id)}" data-in-draw="${ids.has(food.id)}"><button data-food="${esc(food.id)}"><span class="candidate-number">${String(index+1).padStart(2,'0')}</span><span class="candidate-name">${esc(name(food))}${!ids.has(food.id) ? `<small>${esc(t('lastDraw'))}</small>` : ''}</span><span aria-hidden="true" class="candidate-arrow">↗</span></button></li>`).join('') || `<li class="candidate-empty">${esc(t(hasFilters() ? state.mode === 'strict' ? 'browseBlocked' : 'noUnknown' : 'noMeals'))}</li>`;
  $('candidate-scroll').classList.toggle('is-expanded',boardExpanded);
  $('expand-candidates').hidden = !pool.visible.length;
  $('expand-candidates').textContent = t(boardExpanded ? 'collapseCandidates' : 'expandCandidates');
  $('expand-candidates').setAttribute('aria-expanded',String(boardExpanded));
}
function renderDraw() {
  const candidates = drawCandidates();
  $('clear-history').disabled = spinning;
  $('pool-count').textContent = `${pool.visible.length} ${t('foodsUnit')}`;
  $('scope-count').textContent = data.mealScopeAvailable
    ? (state.language === 'ko' ? `${name(country())} 전체 ${country().count}개 · 현지 한 끼 ${country().everydayCount}개 · 현재 후보 ${pool.visible.length}개` : `${name(country())}: ${country().count} total · ${country().everydayCount} local meals · ${pool.visible.length} current candidates`)
    : `${name(country())} · ${pool.all.length} ${t('foodsUnit')}`;
  $('pool-count').classList.toggle('is-unknown',!!hasFilters());
  $('spin-button').disabled = spinning || !candidates.length;
  $('spin-label').textContent = t(spinning ? 'spinning' : hasFilters() ? 'spinUnknown' : selectedFood ? 'spinAgain' : 'spin');
  $('draw-caption').textContent = candidates.length ? (state.language === 'ko' ? `${candidates.length}개의 음식에서 오늘의 한 입을 뽑아요` : `Discover your next bite from all ${candidates.length} candidates`) : t(hasFilters() ? 'emptyWheel' : 'noMealsTitle');
  $('spin-note').textContent = t(hasFilters() ? state.mode === 'explore' ? 'unknownSpinNote' : 'strictNote' : 'defaultNote');
  $('shuffle-country').textContent = `${country().flag} ${name(country())}`;
  $('shuffle-stage').classList.toggle('is-shuffling',spinning);
  $('shuffle-stage').classList.toggle('is-settled',!!selectedFood && !spinning);
  renderCandidateBoard();
  if (!spinning) {
    if (selectedFood) showShuffleFood(selectedFood,true);
    else {
      $('shuffle-name').textContent = candidates.length ? t('shuffleReady') : t(hasFilters() ? 'emptyWheel' : 'noMealsTitle');
      $('shuffle-subtitle').textContent = candidates.length ? t('shuffleReadyCopy') : t(hasFilters() ? 'strictNote' : 'noMeals');
      $('shuffle-glyph').textContent = candidates.length ? '✳' : '—';
      $('shuffle-glyph').classList.remove('has-food-art');
      $('shuffle-position').textContent = candidates.length ? `${candidates.length} ${t('foodsUnit')}` : '0';
    }
    $('shuffle-progress').style.width = selectedFood ? '100%' : '0%';
  }
}
function foodGlyph(food) {
  const c = food.categories || [];
  if (c.some(x => ['noodle','noodles','pasta'].includes(x))) return '🍜';
  if (c.some(x => ['dessert','cake','sweet','confection'].includes(x))) return '🍰';
  if (c.some(x => ['rice','porridge'].includes(x))) return '🍚';
  if (c.some(x => ['bread','pastry','flatbread','sandwich'].includes(x))) return '🥖';
  if (c.some(x => ['soup','stew','curry','hotpot'].includes(x))) return '🥣';
  if (c.some(x => ['vegetables','vegetable','salad'].includes(x))) return '🥗';
  if (c.some(x => ['fish','seafood'].includes(x))) return '🍽️';
  return '🍽️';
}
function sourceLinks(urls, mealUsage = false) {
  return sourceLinkItems(urls, { mealUsage, sources: data.mealSources, approvedHosts: data.mealScopeMeta?.approvedMealUsageHosts }).map(({ url, label }) => {
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
  }).join('');
}
function mealMarkup(food) {
  if (!data.mealScopeAvailable) return '';
  const reviews = { ...food.mealReviews, ...food.diningReviews };
  const entries = reviews[state.country] ? [[state.country, reviews[state.country]]] : Object.entries(reviews);
  if (!entries.length) return '';
  return `<details class="meal-evidence"><summary>${esc(t('mealEvidence'))}</summary>${entries.map(([code, review]) => {
    const evidence = review.usageEvidence || [];
    const extraEvidence = evidence.filter(e => !review.reasonKo?.includes(e.paraphraseKo));
    const label = name(data.countries.find(c => c.code === code));
    const reasonKey = review.include ? 'everydayScopeCopy' : ({snack_dessert_breakfast:'mealSnackRole', side_or_component:'mealSideRole', regional_specialty:'mealSpecialRole'}[review.tier] || 'mealUnverified');
    const explanation = state.language === 'ko' ? review.reasonKo : (review.reasonEn || t(reasonKey));
    const locality = review.region || review.countryLocality;
    const evidenceLabel = review.include ? (evidence.some(e => e.evidenceType === 'contextual_common') ? 'mealContextual' : 'mealVerified') : 'outsideMealScope';
    return `<strong>${esc(label)} · ${esc(t(evidenceLabel))}</strong>${locality ? `<p>${esc(t('mealLocality'))}: ${esc(locality)}</p>` : ''}<p>${esc(explanation)}</p>${state.language === 'ko' && extraEvidence.length ? `<ul>${extraEvidence.map(e => `<li>${esc(e.paraphraseKo)}</li>`).join('')}</ul>` : ''}<div class="source-links">${sourceLinks(evidence.map(e => e.url), true)}</div>`;
  }).join('')}</details>`;
}
function detailMarkup(food, location = 'result') {
  const evaluation = evaluateFood(food, state, data), saved = state.saved.includes(food.id);
  const native = (food.localNames || []).map(n => n.text).filter(Boolean).join(' · ');
  const subtitle = [...new Set([state.language === 'ko' ? food.nameEn : native, ...(state.language === 'ko' && native !== food.nameKo ? [native] : [])].filter(Boolean))].join(' · ');
  const reasons = evaluation.reasons.map(reason => {
    const subject = reason.optionId ? name(optionById.get(reason.optionId)) : reason.termId ? name(termById.get(reason.termId)) : '';
    const ingredients = (reason.ingredientIds || []).map(id => [...food.ingredients, ...(food.ingredientDetails?.assertions || [])].find(item => item.id === id)).filter(Boolean).map(name);
    return `<li><strong>${esc(subject)}</strong>${subject ? ' — ' : ''}${esc(reason[state.language === 'ko' ? 'messageKo' : 'messageEn'])}${ingredients.length ? `<span class="evidence-ingredients">${esc(ingredients.join(' · '))}</span>` : ''}${reason.evidenceUrls?.length ? `<span class="source-links">${ingredientSourceItems(reason.evidenceUrls, data).map(item => `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.label)} ↗</a>`).join('')}</span>` : ''}</li>`;
  }).join('');
  const displayIngredients = food.ingredientDetails ? food.ingredientDetails.assertions.filter(row => row.displayActive !== false) : food.ingredients;
  const presenceGroups = [
    ['core','core'],['typical','typical'],['optional','optionalIngredient'],['variant_only','variant']
  ];
  const knownPresence = new Set(presenceGroups.map(([key]) => key));
  let ingredientHtml = presenceGroups.map(([key,label]) => {
    const items = displayIngredients.filter(item => item.presence === key);
    return !items.length ? '' : `<div class="ingredient-group"><span class="ingredient-group-label">${esc(t(label))}</span><div class="ingredient-list">${items.map(item => `<span class="ingredient-pill" title="${esc(item.raw)}">${esc(name(item))}${(item.choiceGroupId || item.unresolvedAlternatives) ? ' ('+(state.language === 'ko' ? '대안·조합에 포함' : 'part of an alternative')+')' : ''}</span>`).join('')}</div></div>`;
  }).join('');
  const other = displayIngredients.filter(item => !knownPresence.has(item.presence));
  if (other.length) ingredientHtml += `<div class="ingredient-group"><span class="ingredient-group-label">${esc(t('unknownPresence'))}</span><div class="ingredient-list">${other.map(item => `<span class="ingredient-pill">${esc(name(item))}</span>`).join('')}</div></div>`;
  if (!displayIngredients.length) ingredientHtml = `<p>${esc(t('noIngredients'))}</p>`;
  const query = new URL(buildMapsUrl(food,{language:state.mapLanguage,city:state.mapCity})).searchParams.get('query');
  return `<div class="result-heading"><div><p class="result-eyebrow">${esc(t('culinaryContext'))} · ${esc(food.countries.map(code => data.countries.find(c => c.code === code)?.flag || '').join(' '))} ${esc(food.countries.map(code => name(data.countries.find(c => c.code === code))).join(' · '))}</p><h${location === 'dialog' ? '2 id="food-dialog-heading"' : '3'} class="result-title">${esc(name(food))}</h${location === 'dialog' ? '2' : '3'}><p class="result-subtitle">${esc(subtitle)}</p></div><button class="save-button ${saved ? 'is-saved' : ''}" data-save="${esc(food.id)}" aria-pressed="${saved}" aria-label="${esc(t(saved ? 'unsave' : 'save')+' '+name(food))}">${saved ? '♥' : '♡'}</button></div>
    ${food.diningReviews?.[state.country] && !food.countries.includes(state.country) ? `<p class="dining-context">${state.language === 'ko' ? esc(name(country())) + esc(t('diningContext')) : esc(t('diningContext')) + ' ' + esc(name(country()))}</p>` : ''}
    ${foodArtById.has(food.id) ? `<figure class="food-art-preview"><div>${foodArt(food)}</div><figcaption>${state.language === 'ko' ? '대표 조리 모습 · 재료는 음식 설명에서 확인해요' : 'Representative preparation · see the ingredient details'}</figcaption></figure>` : ''}
    ${badge(evaluation)}
    ${food.dietaryReview ? `<p class="result-assessment">${state.language === 'ko' ? '아래에 기록된 조리 형태를 기준으로 판정해요. 같은 이름이라도 재료가 달라질 수 있어요.' : 'Assessment applies to the composition recorded below. Other recipes with the same name may use different ingredients.'}</p>` : ''}
    ${hasFilters() ? `<p class="result-assessment">${esc(t(evaluation.status === 'fail' || evaluation.excludedFromExploration ? 'fail' : 'exploreActiveCopy'))}</p>` : ''}
    ${mealMarkup(food)}
    <h4 class="ingredients-heading">${esc(t('ingredients'))}</h4>${ingredientHtml}${ingredientDetailMarkup(food, data, state.language)}
    <div class="map-settings"><label>${esc(t('mapLanguage'))}<select data-map-language><option value="en" ${state.mapLanguage === 'en' ? 'selected' : ''}>${esc(t('englishName'))}</option><option value="local" ${state.mapLanguage === 'local' ? 'selected' : ''} ${food.localNames.length ? '' : 'disabled'}>${esc(t('localName'))}</option></select></label><label>${esc(t('mapCity'))}<input data-map-city maxlength="100" value="${esc(state.mapCity)}" placeholder="${esc(t('mapCityPlaceholder'))}" autocomplete="off"></label></div>
    <a class="button button-primary map-link" data-maps="${esc(food.id)}" href="${esc(buildMapsUrl(food,{language:state.mapLanguage,city:state.mapCity}))}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> ${esc(t('goMaps'))}</a><p class="map-query"><span>${esc(t('queryLabel'))}:</span> <b data-query="${esc(food.id)}">${esc(query)}</b></p><p class="map-note">${esc(t('mapNote'))}</p>
    <details class="source-details"><summary>${esc(t('sourceDetails'))}</summary><p>${esc(t('relatedScope'))}</p>${food.dietaryReview ? `<p>${esc(food.dietaryReview[state.language === 'ko' ? 'scopeNoteKo' : 'scopeNoteEn'])}</p>` : ''}${reasons ? `<ul class="reason-list">${reasons}</ul>` : ''}<strong>${esc(t('uncertaintyTitle'))}</strong>${state.language === 'ko' && food.uncertainties.length ? `<ul>${food.uncertainties.map(note => `<li>${esc(note)}</li>`).join('')}</ul>` : `<p>${esc(t('uncertaintyEn'))}</p>`}<strong>${esc(t('sourceTitle'))}</strong><div class="source-links">${sourceLinks(food.sourceUrls)}</div></details>`;
}
function renderResult() {
  $('result').classList.toggle('result-empty', !selectedFood);
  $('result').innerHTML = selectedFood ? detailMarkup(selectedFood) : `<span class="empty-result-mark" aria-hidden="true">✧</span><div><h3>${esc(t('noResultTitle'))}</h3><p>${esc(t('noResultCopy'))}</p></div>`;
}
function foodCard(food) {
  const evaluation = evaluateFood(food,state,data), saved = state.saved.includes(food.id);
  return `<article class="food-card"><div class="food-card-top"><span class="food-emoji" aria-hidden="true">${foodGlyph(food)}</span><button class="save-button ${saved ? 'is-saved' : ''}" data-save="${esc(food.id)}" aria-pressed="${saved}" aria-label="${esc(t(saved ? 'unsave' : 'save')+' '+name(food))}">${saved ? '♥' : '♡'}</button></div><button class="food-open" data-food="${esc(food.id)}"><h3 class="food-card-name">${esc(name(food))}</h3><p class="food-card-meta">${esc(state.language === 'ko' ? food.nameEn : (food.localNames[0]?.text || ''))}</p></button>${badge(evaluation)}<p class="food-card-ingredients">${esc(food.ingredients.slice(0,3).map(name).join(' · '))}</p><button class="card-detail-link" data-food="${esc(food.id)}" aria-label="${esc(name(food)+' — '+t('foodDetail'))}">${esc(t('foodDetail'))}<span aria-hidden="true">↗</span></button></article>`;
}
function renderBrowse() {
  $('explore-heading').textContent = name(country()) + t('browseCountry');
  const query = browseSearch.trim().toLocaleLowerCase();
  const foods = pool.visible.filter(food => [food.nameKo,food.nameEn,...food.localNames.map(n => n.text)].join(' ').toLocaleLowerCase().includes(query));
  $('browse-summary').textContent = state.language === 'ko' ? `${foods.length}개 음식 · ${hasFilters() ? '재료 확인이 필요한 탐색 후보' : '새로운 맛을 찾아보세요'}` : `${foods.length} foods · ${hasFilters() ? 'Unverified discovery candidates' : 'Find something deliciously unfamiliar'}`;
  $('food-list').innerHTML = foods.slice(0,browseLimit).map(foodCard).join('') || empty(pool.visible.length ? t('emptySearch') : hasFilters() && state.mode === 'strict' ? t('browseBlocked') : t('noMeals'));
  $('show-more').hidden = foods.length <= browseLimit;
}
function renderSaved() {
  $('saved-count').textContent = state.saved.length;
  $('saved-list').innerHTML = state.saved.length ? state.saved.map(id => foodCard(foodById.get(id))).join('') : empty(t('emptySaved'));
}
function renderRecent() {
  $('recent-section').hidden = !state.history.length;
  $('recent-list').innerHTML = state.history.slice(0,8).map(id => {const food = foodById.get(id);return `<button class="recent-card" data-food="${id}"><span aria-hidden="true">${foodGlyph(food)}</span><span>${esc(name(food))}</span><span aria-hidden="true">↗</span></button>`;}).join('');
}
function render() {
  pool = getPool(data,state); translate(); renderFilters(); renderDraw(); renderResult(); renderBrowse(); renderSaved(); renderRecent();
  $('country-stamp-count').textContent = `${data.countries.length} COUNTRIES`;
  $('country-stamp').setAttribute('aria-label',`${data.countries.length} countries`);
  $('data-description').textContent = state.language === 'ko' ? `${data.countries.length}개 나라, ${number(data.foods.length)}개 음식을 탐색해요. 음식 정보는 Wikipedia를 바탕으로 하며, 일부 재료는 공공기관의 조리 설명으로 보완했어요. 현지 한 끼 목록은 선별한 표본이에요. 식당의 실제 재료와 식이조건은 따로 확인해 주세요.` : `Explore ${number(data.foods.length)} foods across ${data.countries.length} countries. Food information is based on Wikipedia; some ingredients are supplemented by public institutions’ preparation descriptions. Local meals are a selected sample. Check each restaurant’s ingredients and dietary suitability.`;
  if (data.mealScopeMeta?.approvedMealUsageHosts?.length) $('data-description').textContent += state.language === 'ko'
    ? ' 현지 식사 이용은 관광청·공공기관·식문화 자료도 참고하며, 음식별 선별 근거에서 확인할 수 있어요.'
    : ' Local meal use also draws on tourism, public institutions and culinary publications, linked in each food’s selection evidence.';
  if ($('food-dialog').open && dialogFood) $('food-dialog-body').innerHTML = detailMarkup(dialogFood,'dialog');
}
function renderCountries() {
  const search = $('country-search').value.trim().toLocaleLowerCase();
  $('country-list').innerHTML = data.countries.filter(c => `${c.nameKo} ${c.nameEn} ${c.code}`.toLocaleLowerCase().includes(search)).map(c => `<button class="country-option ${c.code === state.country ? 'selected' : ''}" data-country="${c.code}" aria-pressed="${c.code === state.country}"><span class="country-flag" aria-hidden="true">${c.flag}</span><span><strong>${esc(name(c))}</strong><small>${data.mealScopeAvailable ? (state.language === 'ko' ? `한 끼 ${c.everydayCount} · 전체 ${c.count}` : `${c.everydayCount} meals · ${c.count} total`) : `${c.count} ${esc(t('foodsUnit'))}`}</small></span><span aria-hidden="true">${c.code === state.country ? '✓' : '↗'}</span></button>`).join('') || empty(t('noCountries'));
}
function renderOptions() {
  const focusedOption = document.activeElement?.dataset.optionCheck;
  $('option-tabs').innerHTML = [{id:'all',nameKo:t('all'),nameEn:t('all')},...data.groups].map(g => `<button class="option-tab ${optionGroup === g.id ? 'selected' : ''}" data-group="${g.id}" aria-pressed="${optionGroup === g.id}">${esc(name(g))}</button>`).join('');
  const search = $('option-search').value.trim().toLocaleLowerCase();
  $('options-list').innerHTML = data.options.filter(option => (optionGroup === 'all' || option.group === optionGroup) && `${option.nameKo} ${option.nameEn}`.toLocaleLowerCase().includes(search)).map(option => {
    const active = state.selectedOptions.includes(option.id), policy = getOptionPolicy(option.id);
    return `<label class="option-row ${active ? 'selected' : ''}"><input type="checkbox" data-option-check="${option.id}" ${active ? 'checked' : ''}><span class="option-content"><span class="option-label">${esc(name(option))}<span class="option-support ${policy.screeningSupported ? 'supported' : ''}">${esc(t(policy.screeningSupported ? 'partial' : 'manual'))}</span></span><span class="option-description">${esc(state.language === 'ko' ? option.nameEn : '')}</span><span class="option-scope">${esc(policyText(option.id))}</span></span></label>`;
  }).join('') || empty(t('noOptions'));
  if (focusedOption) document.querySelector(`[data-option-check="${focusedOption}"]`)?.focus({preventScroll:true});
  $('option-selection-count').textContent = `${state.selectedOptions.length}${state.language === 'ko' ? '' : ' '}${t('selectionCount')}`;
}
function renderTerms() {
  const focusedTerm = document.activeElement?.dataset.termCheck;
  const search = $('term-search').value.trim().toLocaleLowerCase();
  const countryTerms = new Set(data.foods.filter(f => getAvailableCountries(f).includes(state.country)).flatMap(ingredientDetailTermIds));
  const terms = data.terms.filter(term => search ? `${term.nameKo} ${term.nameEn} ${term.raw}`.toLocaleLowerCase().includes(search) : countryTerms.has(term.id) || state.excludedTerms.includes(term.id)).sort((a,b) => Number(state.excludedTerms.includes(b.id))-Number(state.excludedTerms.includes(a.id)) || name(a).localeCompare(name(b),state.language));
  $('terms-count').textContent = `${t('termsScope')} (${terms.length})`;
  $('terms-list').innerHTML = terms.slice(0,60).map(term => `<label class="term-row"><input type="checkbox" data-term-check="${term.id}" ${state.excludedTerms.includes(term.id) ? 'checked' : ''}><span><strong>${esc(name(term))}</strong><small>${esc(term.raw)} · ${esc(term.language)}${term.translationPending ? ' · '+esc(t('translationPending')) : ''}</small></span></label>`).join('') || empty(t('noTerms'));
  if (terms.length > 60) $('terms-list').insertAdjacentHTML('beforeend',`<p class="support-note">${state.language === 'ko' ? '처음 60개를 표시해요. 검색어를 입력하면 더 정확하게 찾을 수 있어요.' : 'Showing the first 60 terms. Type a more specific search to narrow the list.'}</p>`);
  if (focusedTerm) document.querySelector(`[data-term-check="${focusedTerm}"]`)?.focus({preventScroll:true});
  $('term-selection-count').textContent = `${state.excludedTerms.length}${state.language === 'ko' ? '' : ' '}${t('selectionCount')}`;
}
function openDialog(id) { $(id).showModal(); }
function showFood(id) {
  const food = foodById.get(id); if (!food) return;
  dialogFood = food; $('food-dialog-body').innerHTML = detailMarkup(food,'dialog'); openDialog('food-dialog');
}
function toggleSaved(id) {
  if (!foodById.has(id)) return;
  const saved = state.saved.includes(id);
  if (!saved && state.saved.length >= 200) { toast(t('savedLimit')); return; }
  state.saved = saved ? state.saved.filter(x => x !== id) : [id,...state.saved];
  const stored = saveState(storage,state);
  renderSaved(); renderBrowse();
  // Update buttons in place so keyboard focus, form input, and open disclosures survive.
  document.querySelectorAll('[data-save]').forEach(button => {
    const active = state.saved.includes(button.dataset.save), food = foodById.get(button.dataset.save);
    button.textContent = active ? '♥' : '♡'; button.classList.toggle('is-saved',active); button.setAttribute('aria-pressed',active); button.setAttribute('aria-label',t(active ? 'unsave' : 'save')+' '+name(food));
  });
  toast(t(!stored ? 'storageError' : saved ? 'unsavedToast' : 'savedToast'));
}
function updateMapLinks() {
  document.querySelectorAll('[data-maps]').forEach(link => {
    const food = foodById.get(link.dataset.maps), url = buildMapsUrl(food,{language:state.mapLanguage,city:state.mapCity});
    link.href = url;
    document.querySelectorAll(`[data-query="${food.id}"]`).forEach(el => el.textContent = new URL(url).searchParams.get('query'));
  });
  document.querySelectorAll('[data-map-language]').forEach(el => el.value = state.mapLanguage);
  document.querySelectorAll('[data-map-city]').forEach(el => { if (el !== document.activeElement) el.value = state.mapCity; });
}
async function spin() {
  if (spinning || !pool.visible.length) return;
  const candidates = drawCandidates();
  const food = pickFood(pool,{lastId:state.history[0]}); if (!food) return;
  spinning = true; selectedFood = null; const token = ++spinToken;
  renderDraw(); renderResult();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frames = reduced ? [food] : createShuffleFrames(candidates,food);
  for (let i = 0; i < frames.length; i++) {
    if (token !== spinToken) return;
    showShuffleFood(frames[i]);
    $('shuffle-progress').style.width = `${(i + 1) / frames.length * 100}%`;
    if (!reduced) {
      const tail = i - candidates.length;
      const delay = tail < 0 ? Math.min(75,1100 / candidates.length) : 75 + tail * tail * 7;
      await new Promise(resolve => setTimeout(resolve,delay));
    }
  }
  if (token !== spinToken) return;
  spinning = false; selectedFood = food;
  state.history = [food.id,...state.history.filter(id => id !== food.id)].slice(0,30); persist();
  renderDraw(); renderResult(); renderRecent();
  const winningTile = document.querySelector(`[data-candidate="${food.id}"]`);
  if (winningTile && !boardExpanded) {
    const box = $('candidate-scroll');
    box.scrollTop += winningTile.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2 + winningTile.clientHeight / 2;
  }
  if (window.innerWidth < 760) $('result').scrollIntoView({behavior: reduced ? 'auto' : 'smooth',block:'nearest'});
}
function bindEvents() {
  // Image events do not bubble. Capture them for both result and dialog renders.
  for (const type of ['load', 'error']) document.addEventListener(type, event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.matches('.food-illustration')) return;
    const asset = image.closest('.food-art-asset');
    if (!asset) return;
    asset.dataset.artState = type === 'load' ? 'loaded' : 'error';
    if (type === 'error') {
      asset.querySelector('small').textContent = state.language === 'ko' ? '이미지를 불러오지 못했어요' : 'Image unavailable';
      const caption = asset.closest('.food-art-preview')?.querySelector('figcaption');
      if (caption) caption.textContent = state.language === 'ko' ? '음식 이름과 재료 설명은 아래에서 확인할 수 있어요' : 'You can still check the food name and ingredients below';
    }
  }, true);
  $('language-toggle').addEventListener('click',() => {
    if (!data) return;
    spinToken++; spinning = false; state.language = state.language === 'ko' ? 'en' : 'ko'; persist(); render();
    renderCountries(); renderOptions(); renderTerms();
  });
  $('country-button').addEventListener('click',() => { $('country-search').value='';renderCountries();openDialog('country-dialog'); });
  $('all-options-button').addEventListener('click',() => { $('option-search').value='';optionGroup='all';renderOptions();openDialog('options-dialog'); });
  $('ingredients-button').addEventListener('click',() => { $('term-search').value='';renderTerms();openDialog('terms-dialog'); });
  $('country-search').addEventListener('input',renderCountries);
  $('option-search').addEventListener('input',renderOptions);
  $('term-search').addEventListener('input',renderTerms);
  $('food-search').addEventListener('input',event => { browseSearch=event.target.value;browseLimit=12;renderBrowse(); });
  $('reset-filters').addEventListener('click',resetFilters);
  $('spin-button').addEventListener('click',spin);
  $('expand-candidates').addEventListener('click',() => {boardExpanded=!boardExpanded;renderCandidateBoard();});
  $('show-more').addEventListener('click',() => {browseLimit+=12;renderBrowse();});
  $('clear-history').addEventListener('click',() => {state.history=[];persist();renderRecent();renderDraw();});
  document.addEventListener('click',event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.hasAttribute('data-close')) {button.closest('dialog').close();return;}
    if (button.dataset.country) {
      const nextCountry = button.dataset.country;
      changeFilters({country:nextCountry,mapCity:nextCountry === state.country ? state.mapCity : ''});
      $('country-dialog').close();return;
    }
    if (button.dataset.option) {toggleOption(button.dataset.option);return;}
    if (button.dataset.term) {toggleTerm(button.dataset.term);return;}
    if (button.dataset.group) {optionGroup=button.dataset.group;renderOptions();return;}
    if (button.dataset.food) {showFood(button.dataset.food);return;}
    if (button.dataset.save) {toggleSaved(button.dataset.save);return;}
    if (button.id === 'explore-unknown' && !state.invalidSelectionCount) {state.mode='explore';selectedFood=null;persist();render();return;}
    if (button.id === 'strict-mode') {changeFilters({mode:'strict'});return;}
  });
  document.addEventListener('change',event => {
    if (event.target.name === 'food-scope') changeFilters({foodScope:event.target.value});
    if (event.target.dataset.optionCheck) toggleOption(event.target.dataset.optionCheck);
    if (event.target.dataset.termCheck) toggleTerm(event.target.dataset.termCheck);
    if (event.target.hasAttribute('data-map-language')) {state.mapLanguage = event.target.value;persist();updateMapLinks();}
  });
  document.addEventListener('input',event => {
    if (event.target.hasAttribute('data-map-city')) {state.mapCity=event.target.value.slice(0,100);saveState(storage,state);updateMapLinks();}
  });
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click',event => {
    if (event.target === dialog) {const r=dialog.getBoundingClientRect();if (event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close();}
  }));
}
async function load() {
  $('loading').hidden=false;$('load-error').hidden=true;
  try {
    const detailsRequest = fetch('/public/data/ingredient-details.json').then(response => response.ok ? response.json() : null).catch(() => null);
    const artRequest = fetch('/public/data/food-art.json').then(response => response.ok ? response.json() : null).catch(() => null);
    const responses = await Promise.all([fetch('/public/data/catalog.json'), fetch('/public/data/meal-scope-country.json'), fetch('/public/data/dining-scope-census.json'), fetch('/public/data/dietary-corrections.json'), fetch('/public/data/ingredient-guards.json')]);
    if (responses.some(response => !response.ok)) throw Error('Data unavailable');
    const [baseline, mealReview, diningReview, dietaryCorrections, ingredientGuards] = await Promise.all(responses.map(response => response.json()));
    data = applyIngredientGuards(applyDietaryCorrections(applyDiningScope(applyMealScope(baseline, mealReview), diningReview), dietaryCorrections), ingredientGuards);
    data = applyIngredientDetails(data, await detailsRequest);
    foodArtById = indexFoodArt(await artRequest, data.foods);
    if (!Array.isArray(data.foods) || !data.foods.length || !Array.isArray(data.countries) || !data.countries.length) throw Error('Invalid collection');
    foodById = new Map(data.foods.map(f => [f.id,f])); optionById=new Map(data.options.map(o => [o.id,o])); termById=new Map(data.terms.map(i => [i.id,i]));
    state = readState(storage,data);
    // Consent to explore UNKNOWN must be made afresh for this visit.
    state.mode='strict';state.category='all';state.search='';
    render();$('app-content').hidden=false;$('loading').hidden=true;$('app').setAttribute('aria-busy','false');
  } catch (error) {
    $('loading').hidden=true;$('load-error').hidden=false;$('app').setAttribute('aria-busy','false');
    console.error('BiteTrip could not initialize:',error);
  }
}
bindEvents();$('retry').addEventListener('click',load);load();
