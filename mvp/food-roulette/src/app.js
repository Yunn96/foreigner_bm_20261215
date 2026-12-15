import { loadCatalog } from './runtime-catalog.js';
import { recommendationKey, setCards, cleanCards } from './recommendations.js';
import {newCondition,conditionContext} from './condition-review.js';
import {guidance} from './condition-guidance.js';
import {reviewControl,reviewNote,measureMarkup} from './condition-controls.js';
import {RELIGION, religionContext, holdText} from './religion.js';
import { foodShareUrl, sendFoodLink, shareBase } from './food-share.js';
import { documentedForms } from './recipe-suitability.js';
import { STORAGE_KEY, DEFAULT_STATE, readState, saveState, sanitizeState, getPool, evaluateFood, getDrawCandidates, pickFood, buildMapsUrl, getAvailableCountries } from './engine.js';
import { getOptionPolicy, MEAL_PATTERN_RULES, mealRuleFor } from './policy.js';
import { createShuffleFrames } from './shuffle.js';
import { getMealReview, getDisplayName } from './catalog.js';
import { sourceLinkItems } from './sources.js';
import { ingredientDetailTermIds, ingredientSourceItems } from './ingredient-details.js';
import { ingredientDetailMarkup } from './ingredient-detail-view.js';

let foodArtById = new Map();
function foodArt(food, fallback = '') {
  const art = foodArtById.get(food.id);
  return art ? `<span class="food-art-asset" data-art-state="loading"><span class="food-art-fallback"><span aria-hidden="true">✧</span><small>${state.language === 'ko' ? '이미지 준비 중' : 'Image loading'}</small></span><img class="food-illustration" src=".${esc(art.url)}" width="${art.width}" height="${art.height}" alt="" loading="lazy" decoding="async"></span>` : fallback;
}

function foodThumbnail(food, eager = false) {
  const art = foodArtById.get(food.id);
  if (!art) return `<span class="food-thumb" aria-hidden="true">${foodGlyph(food)}</span>`;
  const thumbnail = "." + art.url.replace(/\/([^/]+)$/, "/thumbs/$1");
  return `<span class="food-thumb" aria-hidden="true"><img src="${esc(thumbnail)}" data-original=".${esc(art.url)}" width="144" height="144" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async"><span hidden>${foodGlyph(food)}</span></span>`;
}

const $ = id => document.getElementById(id);
$('filter-toggle')?.addEventListener('click', event => {
  const button = event.currentTarget;
  button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
});
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const number = value => Number(value).toLocaleString();
const COMMON = ['E001','E002','E005','P001','P002','P003','P008']; // night: allium-free quick chip
const words = {
  ko: {
    navSpin:'오늘의 한 입',navExplore:'음식 탐색',navSaved:'저장한 음식',eyebrow:'작은 우연, 맛있는 여행',hero1:'어디로 떠나든,',hero2:'다음 한 입은 새롭게.',heroCopy:'나라를 고르고 취향을 더해요. 전체 후보에서 오늘의 한 입을 뽑아보세요.',loading:'여행의 메뉴를 펼치고 있어요…',loadError:'음식 목록을 불러오지 못했어요.',loadErrorCopy:'연결을 확인하고 다시 시도해 주세요.',retry:'다시 불러오기',tripSettings:'내 여행의 메뉴',destination:'어느 나라에서 먹을까요?',preferences:'식이조건을 더해요',optional:'선택',allOptions:'식이조건 119개 모두 보기',ingredientsAvoid:'피하고 싶은 재료',addIngredient:'재료 직접 고르기',resetFilters:'조건 초기화',filterFootnote:'현지의 전통 음식부터 즐겨 먹는 외국 음식까지 찾아요. 식당별 조리법과 재료는 달라질 수 있어요.',wheelTitle:'오늘은 어떤 맛을 만날까요?',spin:'오늘의 메뉴 뽑기',spinAgain:'한 번 더 뽑기',spinning:'새로운 맛을 찾는 중…',spinUnknown:'재료 확인 후보 추첨',recent:'방금 만난 음식들',clear:'지우기',exploreEyebrow:'마음 가는 메뉴를 직접 고르고 싶다면',foodSearch:'음식 이름 검색',showMore:'음식 더 보기',savedTitle:'다음에 먹어볼 음식',localOnly:'이 브라우저에 저장돼요',dataTitle:'궁금한 음식부터, 확인은 꼼꼼하게.',footer:'Travel far. Eat curious.',attribution:'자료 요약·번역·구조화 / 음식별 원문 링크 제공',chooseCountry:'어느 나라로 떠나볼까요?',countrySearch:'나라 이름 검색',chooseOptions:'내 식이조건 고르기',optionsNotice:'한 조리법이 선택한 조건을 모두 충족하면 기본 추첨에 들어가요. ‘개별 확인 필요’ 조건은 직접 확인해 주세요.',optionSearch:'비건, 알레르기, 종교, 저염식…',done:'선택 완료',termsNotice:'고른 재료명과 정확히 연결된 기록만 제외해요. 비슷한 이름·다른 언어·소스 속 성분까지 자동으로 묶지 않으며, 알레르기 판정을 대신하지 않아요.',termSearch:'소고기, 달걀, garlic…',foodDetail:'한 입 더 알아보기',all:'전체',recipeSupport:'원문 조리법 판정',partial:'일부 제외 가능',manual:'개별 확인 필요',unknown:'재료 확인 필요',unfiltered:'일반 음식 탐색',pass:'원문 조리법 기준 적합',fail:'선택 조건으로 제외',possible:'재료 충돌·가능성으로 보류',goMaps:'Google 지도에서 찾기',save:'저장하기',unsave:'저장 취소',savedToast:'다음에 먹어볼 음식에 저장했어요.',unsavedToast:'저장 목록에서 뺐어요.',storageError:'브라우저에 저장할 수 없어 이번 방문에서만 유지돼요.',savedLimit:'저장 목록은 200개까지 담을 수 있어요.',noResultTitle:'다음 한 입이 기다려요',noResultCopy:'추첨하면 음식과 재료, 지도 검색이 여기에 나타나요.',noEligibleTitle:'조건 충족을 확정한 음식이 아직 없어요',noEligibleCopy:'기록된 재료는 일부예요. 알려진 충돌은 제외하지만, 나머지도 조건에 맞는다고 확정할 수 없어요.',exploreUnknown:'미확인 후보도 살펴보기',exploreActive:'재료 확인 후보를 탐색하고 있어요',exploreActiveCopy:'조건 충족 음식이 아니에요. 재료·소스·조리법을 식당에 직접 확인한 뒤 선택해 주세요.',strict:'확정된 후보만 보기',noUnknown:'남은 확인 후보가 없어요. 조건을 직접 조정해 주세요.',emptySearch:'검색 결과가 없어요. 다른 이름으로 찾아보세요.',emptySaved:'마음에 드는 음식의 ♡를 눌러 나만의 여행 메뉴를 모아보세요.',mapLanguage:'검색할 음식 이름',englishName:'영문 이름',localName:'현지 이름',mapCity:'찾을 도시·지역',mapCityPlaceholder:'예: 서울 명동 (선택)',mapNote:'지역을 비워두면 Google 지도 설정을 사용해요. 검색 결과의 실제 재료·식이조건 적합 여부는 식당에 확인해 주세요.',ingredients:'기록된 재료',core:'기본 구성',typical:'흔한 구성',optionalIngredient:'선택 가능',variant:'변형·대안',unknownPresence:'포함 방식 미확인',sourceDetails:'판정 근거와 원문 보기',sourceTitle:'음식 원문',uncertaintyTitle:'아직 확인할 내용',uncertaintyEn:'일부 재료만 기록되어 있어요. 정확한 분량·복합 소스 성분·교차접촉·식당 인증은 확인되지 않았어요.',noIngredients:'아직 표시할 수 있는 재료 기록이 없어요.',selected:'선택됨',remove:'제거',selectionCount:'개 선택',foodsUnit:'개 음식',emptyWheel:'조건을 확인해 주세요',strictNote:'미확인 음식을 조건 충족 음식으로 추첨하지 않아요.',defaultNote:'새로운 음식을 발견하는 룰렛이에요. 식당의 재료는 따로 확인해 주세요.',unknownSpinNote:'미확인 후보 추첨 · 식이조건 적합 판정이 아니에요',browseBlocked:'선택 조건을 충족한다고 확인된 음식이 없어요. ‘오늘의 한 입’에서 ‘미확인 후보도 살펴보기’를 선택하면 재료를 직접 확인할 후보를 볼 수 있어요.',stale:'저장된 일부 조건을 읽을 수 없어요. 조건을 초기화하고 다시 선택해 주세요.',termsScope:'현재 나라의 음식에 기록된 재료부터 보여드려요. 검색하면 전체 재료에서 찾아요.',translationPending:'원문 표기 · 번역 검토 중',relatedScope:'이 자료는 음식에 표시된 지역과 조리형을 다뤄요. 식당마다 재료가 달라질 수 있어요.',savedContext:'저장한 음식도 현재 선택한 식이조건을 기준으로 표시해요.',removedByFilters:'선택 조건을 바꾸면 기존 추첨 결과는 지워져요.',browseCountry:'의 맛을 더 만나보세요',similar:'같은 음식의 변형이 많아 확률이 쏠리지 않도록 음식 계열을 먼저 고른 뒤 한 가지를 뽑아요. 카드가 지나가는 순서는 추첨 연출이며, 직전 음식은 다른 후보가 있을 때 한 번 쉬어요.',noCountries:'찾는 나라가 없어요.',noOptions:'찾는 조건이 없어요.',noTerms:'찾는 재료가 없어요.',queryLabel:'지도 검색어',filtersSummary:'조건 충족 확인',excludedSummary:'제외',unknownSummary:'미확인',availableSummary:'탐색할 음식',unsupportedSummary:'개 조건은 자동 판정 미지원',shortVegetarian:'채식',shortPescatarian:'페스코',shortNoPork:'돼지고기 제외',shortNoBeef:'소고기 제외',shortNoSeafood:'해산물 제외',more:'더 보기',fewer:'접기',candidateTitle:'전체 후보 목록',expandCandidates:'목록 펼치기',collapseCandidates:'목록 접기',candidateHelp:'전체 목록을 스크롤하거나 펼쳐서 볼 수 있어요. 음식명을 누르면 재료와 근거가 열려요.',drawMethod:'추첨 방식',shuffleReady:'오늘의 한 입은?',shuffleReadyCopy:'목록의 모든 후보가 추첨에 참여해요.',lastDraw:'직전 추첨 · 이번엔 쉬어요',allCandidates:'모든 후보를 함께 섞고 있어요',picked:'오늘의 메뉴를 찾았어요'
  },
  en: {
    navSpin:'Your next bite',navExplore:'Explore foods',navSaved:'Saved foods',eyebrow:'A little chance. A delicious journey.',hero1:'Wherever you go,',hero2:'try a new kind of bite.',heroCopy:'Pick a country, add your preferences, and discover your next bite from the full menu.',loading:'Unfolding a world of flavours…',loadError:'We couldn’t load the food collection.',loadErrorCopy:'Check your connection and try again.',retry:'Try again',tripSettings:'Make it your trip',destination:'Where will you eat?',preferences:'Add dietary preferences',optional:'Optional',allOptions:'Browse all 119 dietary options',ingredientsAvoid:'Ingredients to avoid',addIngredient:'Choose ingredients',resetFilters:'Reset preferences',filterFootnote:'Explore local cuisine and international dishes enjoyed there. Recipes and ingredients vary between restaurants.',wheelTitle:'What will your next bite be?',spin:'Find my next bite',spinAgain:'Shuffle again',spinning:'Finding your next bite…',spinUnknown:'Shuffle unverified candidates',recent:'Your recent discoveries',clear:'Clear',exploreEyebrow:'THERE’S MORE ON THE MENU',foodSearch:'Search food names',showMore:'Show more foods',savedTitle:'A taste for another day',localOnly:'Saved in this browser',dataTitle:'Stay curious. Check the ingredients.',footer:'Travel far. Eat curious.',attribution:'Adapted summaries, translations & structured data. Original links with each food.',chooseCountry:'Where shall we go?',countrySearch:'Search countries',chooseOptions:'Choose your dietary preferences',optionsNotice:'A recipe enters the default draw when it meets all selected requirements. Options marked “Check individually” need a separate check.',optionSearch:'Vegan, allergies, religion, low sodium…',done:'Done',termsNotice:'Only records linked to the exact selected term are excluded. Similar names, other languages and ingredients within sauces are not automatically matched. This is not an allergy assessment.',termSearch:'Beef, egg, garlic…',foodDetail:'A closer look at your next bite',all:'All',recipeSupport:'Documented recipes',partial:'Partial exclusions',manual:'Check individually',unknown:'Ingredients need checking',unfiltered:'General food discovery',pass:'Documented recipe match',fail:'Excluded by your preferences',possible:'Held: possible ingredient conflict',goMaps:'Find on Google Maps',save:'Save food',unsave:'Unsave food',savedToast:'Saved for another delicious day.',unsavedToast:'Removed from saved foods.',storageError:'Your browser cannot save this. Changes last for this visit only.',savedLimit:'You can save up to 200 foods.',noResultTitle:'Your next bite is waiting',noResultCopy:'Shuffle to discover a food, its recorded ingredients, and a way to find it nearby.',noEligibleTitle:'No fully verified matches yet',noEligibleCopy:'Only part of each recipe is documented. Known conflicts are excluded, but remaining foods are not confirmed to meet your requirements.',exploreUnknown:'Explore unverified candidates',exploreActive:'You’re exploring unverified foods',exploreActiveCopy:'These are not confirmed matches. Check ingredients, sauces and preparation with the restaurant before choosing.',strict:'Show verified candidates only',noUnknown:'No candidates remain. Adjust your preferences yourself.',emptySearch:'No foods found. Try another name.',emptySaved:'Tap ♡ on a food to keep a little travel menu for later.',mapLanguage:'Food name for search',englishName:'English name',localName:'Local name',mapCity:'City or neighbourhood',mapCityPlaceholder:'e.g. Seoul Myeongdong (optional)',mapNote:'Leave the area blank to use Google Maps settings. Check actual ingredients and dietary suitability with the restaurant.',ingredients:'Recorded ingredients',core:'Core composition',typical:'Typical',optionalIngredient:'Optional',variant:'Variant / alternative',unknownPresence:'Presence unspecified',sourceDetails:'See evidence & original sources',sourceTitle:'Food sources',uncertaintyTitle:'Still to verify',uncertaintyEn:'Only partial ingredients are documented. Exact amounts, compound sauces, cross-contact and venue certifications remain unverified.',noIngredients:'No reviewed ingredient records are available yet.',selected:'Selected',remove:'Remove',selectionCount:'selected',foodsUnit:'foods',emptyWheel:'Review your preferences',strictNote:'Unverified foods are never drawn as confirmed dietary matches.',defaultNote:'A draw for food discovery. Check the restaurant’s actual ingredients.',unknownSpinNote:'Unverified discovery · dietary suitability is not established',browseBlocked:'No foods are confirmed to meet all selected requirements. Choose “Explore unverified candidates” on Your next bite to browse foods whose ingredients need checking.',stale:'Some saved preferences could not be recognized. Reset and select them again.',termsScope:'Ingredients recorded in this country appear first. Search to find terms across the full collection.',translationPending:'Original term · translation under review',relatedScope:'These sources describe the region and preparation shown here. Restaurant recipes can vary.',savedContext:'Saved foods are also assessed against your current dietary preferences.',removedByFilters:'Changing preferences clears the previous spin result.',browseCountry:' — a little more to discover',similar:'We choose a food family first, then one variety, so extra variants do not multiply a family’s odds. The card sequence illustrates the draw. The previous food sits out once when alternatives exist.',noCountries:'No matching countries.',noOptions:'No matching preferences.',noTerms:'No matching ingredients.',queryLabel:'Map search',filtersSummary:'Verified matches',excludedSummary:'Excluded',unknownSummary:'Unverified',availableSummary:'Foods to discover',unsupportedSummary:'options lack automatic assessment',shortVegetarian:'Vegetarian',shortPescatarian:'Pescatarian',shortNoPork:'No pork',shortNoBeef:'No beef',shortNoSeafood:'No seafood',more:'Show more',fewer:'Show less',candidateTitle:'The full candidate list',expandCandidates:'Expand list',collapseCandidates:'Collapse list',candidateHelp:'Scroll or expand to see the full list. Select a food to see its ingredients and sources.',drawMethod:'How the draw works',shuffleReady:'Your next delicious bite?',shuffleReadyCopy:'Every candidate in the list takes part.',lastDraw:'Previous pick · sitting out',allCandidates:'Shuffling the full candidate pool',picked:'Your next bite is here'
  }
};
let data, state, pool, foodById, optionById, termById;
let dialogCard = null, loadGeneration = 0;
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
Object.assign(words.ko, {goMaps:'Google 지도에서 식당 찾기', allScope:'전체 음식', mealEvidence:'현지에서 어떻게 먹나요? · 출처 보기'}); // night: Night Dining labels
Object.assign(words.en, {goMaps:'Find restaurants on Google Maps', allScope:'All foods', mealEvidence:'How it’s eaten locally · Sources'}); // night: Night Dining labels
const t = key => words[state?.language || 'ko'][key] ?? key;
const name = item => getDisplayName(item, state?.country, state?.language || 'ko');
const country = () => data.countries.find(item => item.code === state.country);
const policyText = optionId => (newCondition(optionId) && guidance[optionId][state.language]) || RELIGION[optionId]?.[state.language] || getOptionPolicy(optionId)[state.language === 'en' ? 'selectionScopeEn' : 'selectionScopeKo'];
const hasFilters = () => state.selectedOptions.length || state.excludedTerms.length || state.invalidSelectionCount;
const shortOption = option => {
  const key = {E002:'shortVegetarian',E005:'shortPescatarian',P001:'shortNoPork',P002:'shortNoBeef',P003:'shortNoSeafood'}[option.id];
  return key ? t(key) : name(option);
};
function persist() { if (!saveState(storage, state)) toast(t('storageError')); }
function toast(message) { clearTimeout(toastTimer); $('toast').textContent = message; $('toast').hidden = false; toastTimer = setTimeout(() => $('toast').hidden = true, 4000); }
function translate() {
  document.documentElement.lang = state.language;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-placeholder]').forEach(el => el.placeholder = t(el.dataset.placeholder));
  $('language-label').textContent = state.language === 'ko' ? 'KO / EN' : 'EN / KO';
  $('language-toggle').setAttribute('aria-label', state.language === 'ko' ? 'Switch to English' : '한국어로 전환');
  document.dispatchEvent(new CustomEvent('bitetrip:language', {detail: {language: state.language}}));
}
function empty(message) { return `<p class="empty-state">${esc(message)}</p>`; }
function badge(evaluation) {
  if (evaluation.personalReview && !evaluation.venue) {
    const ko=state.language==='ko';
    if(evaluation.personalInputBasis==='measured_broth_only')return '<span class="status-badge">'+(ko?'직접 잰 국물량 기준 일치':'Measured broth within your allowance')+'</span>';
    if(evaluation.personalDiscovery)return '<span class="status-badge">'+(ko?'개인 기준으로 메뉴 탐색':'Discovery under your meal rule')+'</span>';
    if(evaluation.recipe)return '<span class="status-badge status-pass">'+(ko?'선택한 조리 기준 일치':'Documented recipe match')+'</span>';
    if(evaluation.status==='unknown')return '<span class="status-badge status-unknown">'+(ko?'개인 조건·현장 근거 확인 대기':'Awaiting personal or service evidence')+'</span>';
  }
  if (evaluation.observanceHold && evaluation.status==='unknown') {
    return '<span class="status-badge status-unknown">'+(state.language==='ko'?'근거·설정 확인 대기':'Awaiting evidence or settings')+'</span>';
  }
  if (evaluation.venue || evaluation.timingOnly) {
    const label = evaluation.venue ? ['지점·메뉴 인증서 확인','Venue and menu documented'] : ['메뉴 탐색','Menu discovery'];
    return '<span class="status-badge">'+esc(label[state.language==='ko'?0:1])+'</span>';
  }
  if (evaluation.status !== 'fail' && evaluation.reasons.some(reason => reason.type === 'pending_composition_review')) {
    const label = state.language === 'ko'
      ? (evaluation.hasFilters ? '구성 미확인 · 추첨 보류' : '구성 검토 중')
      : (evaluation.hasFilters ? 'Composition unresolved · draw withheld' : 'Composition review pending');
    return `<span class="status-badge status-unknown">${esc(label)}</span>`;
  }
  if (evaluation.status === 'fail' && evaluation.reasons.some(reason => reason.type === 'pending_composition_review')) {
    return `<span class="status-badge status-fail">${esc(t('fail'))}</span>`;
  }
  const status = evaluation.excludedFromExploration ? 'possible' : evaluation.status;
  return `<span class="status-badge status-${esc(evaluation.status)}">${esc(t(status))}</span>`;
}
function changeFilters(update) {
  sessionValue('result', null);
  spinToken++; spinning = false; selectedFood = null; boardExpanded = false;
  state = sanitizeState({...state,...update,mode:'strict'}, data);
  browseLimit = 12; persist(); render();
  if ($('candidate-scroll')) $('candidate-scroll').scrollTop = 0;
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
  const rc = religionContext(state), ko = state.language==='ko';
  const onlyTime = rc.timing.length && rc.timing.length===state.selectedOptions.length && !state.excludedTerms.length;
  const personal=state.selectedOptions.filter(newCondition);
  const allDiscovery=personal.length && pool.eligible.length && pool.eligible.every(f=>pool.evaluationById[f.id].personalDiscovery);
  const measured=personal.includes('M007') && state.conditionSettings?.M007?.check==='observedAjiacoBrothBudget';
  const summary = measured ? (ko?'입력한 국물량 기준의 후보':'Candidates for your measured broth') : personal.length ? (allDiscovery?(ko?'개인 기준으로 탐색할 메뉴':'Personal discovery candidates'):(ko?'입력 기준에 일치하는 조리법':'Matching written recipes')) : onlyTime ? (ko?'메뉴 탐색 후보':'Menu discovery candidates') :
    rc.certs.length ? (ko?'인증 지점·메뉴 일치':'Certified venue and menu matches') :
    t(hasFilters() ? 'filtersSummary' : 'availableSummary');
  let html = `<div class="summary-count"><span>${esc(summary)}</span><strong>${number(c.eligible)}<small>${esc(t('foodsUnit'))}</small></strong></div>`;
  if (hasFilters()) {
    html += `<div class="summary-breakdown"><span>${esc(rc.items.length || personal.length ? (ko?'제외·보류':'Excluded or withheld') : t('excludedSummary'))} <b>${c.excluded}</b></span><span>${esc(t('unknownSummary'))} <b>${c.unknown}</b></span></div>`;
    const unsupported = state.selectedOptions.filter(id => !RELIGION[id] && !newCondition(id) && !getOptionPolicy(id).screeningSupported).length;
    if (unsupported) html += `<p class="support-note">${unsupported}${state.language === 'ko' ? '' : ' '}${esc(state.language === 'en' && unsupported === 1 ? 'option lacks automatic assessment' : t('unsupportedSummary'))}</p>`;
    if (state.invalidSelectionCount) html += `<p class="notice notice-warning">${esc(t('stale'))}</p>`;
    if (state.mode === 'strict') {
      if (!c.eligible) html += `<div class="notice notice-warning"><strong>${esc(t('noEligibleTitle'))}</strong><p>${esc(personal.length ? reviewNote(state,pool,state.language) : rc.items.length ? holdText[rc.hold || 'recipe'][ko?0:1] : t('noEligibleCopy'))}</p></div>`;
      if (c.unknown && !state.invalidSelectionCount) html += `<button id="explore-unknown" class="button button-secondary explore-unknown">${esc(t('exploreUnknown'))} <span aria-hidden="true">↗</span></button>`;
      else if (!c.eligible && !state.invalidSelectionCount) html += `<p class="support-note">${esc(t('noUnknown'))}</p>`;
    } else {
      html += `<div class="notice notice-warning"><strong>${esc(t('exploreActive'))}</strong><p>${esc(c.eligible ? (state.language === 'ko' ? '조건이 확인된 조리법과 미확인 음식을 함께 표시해요.' : 'Both confirmed recipes and unverified foods are shown.') : t('exploreActiveCopy'))}</p></div><button id="strict-mode" class="text-button">${esc(t('strict'))}</button>`;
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
  $('selected-options').innerHTML = state.selectedOptions.filter(id => !COMMON.includes(id)).map(id => `<button class="selected-chip" data-option="${id}" aria-label="${esc(t('remove')+' '+name(optionById.get(id)))}">${esc(name(optionById.get(id)))}${state.mealRules[id] ? ' · '+esc(name(optionById.get(state.mealRules[id]))) : ''} <span aria-hidden="true">×</span></button>`).join('');
  $('selected-terms').innerHTML = state.excludedTerms.map(id => `<button class="selected-chip" data-term="${id}" aria-label="${esc(t('remove')+' '+name(termById.get(id)))}">${esc(name(termById.get(id)))} <span aria-hidden="true">×</span></button>`).join('');
  renderSummary();
}
function drawCandidates() { return getDrawCandidates(pool,{lastId:state.history[0]}); }
function recipeLabel(recipe) {
  return recipe ? (state.language === 'ko' ? recipe.labelKo : recipe.labelEn) : '';
}
function recipeMapUrl(food, city = state.mapCity) {
  const assessment = pool?.evaluationById[food.id] || evaluateFood(food,state,data);
  const recipe = assessment.recipe;
  const base = buildMapsUrl(food,{language:state.mapLanguage,city,country:state.country});
  const venue = assessment.venue;
  if (venue) {
    const map = new URL(base); map.searchParams.set('query',venue.venue+' '+venue.address); return map.href;
  }
  if (!recipe?.mapNames) return base;
  const map = new URL(base);
  const term = state.mapLanguage === 'local' ? recipe.mapNames.local : recipe.mapNames.en;
  map.searchParams.set('query',[term,city.trim()].filter(Boolean).join(' '));
  return map.href;
}
function showShuffleFood(food, settled = false) {
  const index = pool.visible.findIndex(item => item.id === food.id);
  $('shuffle-name').textContent = name(food);
  $('shuffle-subtitle').textContent = recipeLabel(pool.evaluationById[food.id]?.recipe) || (state.language === 'ko' ? getDisplayName(food,state.country,'en') : (food.localNames[0]?.text || name(country())));
  const hasArt = foodArtById.has(food.id);
  $('shuffle-glyph').classList.remove('has-preview');
  $('shuffle-glyph').innerHTML = settled && hasArt ? foodArt(food) : foodThumbnail(food, true);
  $('shuffle-glyph').classList.toggle('has-food-art', hasArt);
  $('shuffle-position').textContent = `#${String(index + 1).padStart(2,'0')}`;
  $('shuffle-stage').classList.toggle('is-settled',settled);
  document.querySelectorAll('.candidate-item.is-active').forEach(el => el.classList.remove('is-active'));
  const item = document.querySelector(`[data-candidate="${food.id}"]`);
  item?.classList.add('is-active');
}
function emptyPoolMessage() {
  if (!hasFilters()) return t('noMeals');
  return t(state.mode === 'strict' && pool.unknown.length > 0 && !state.invalidSelectionCount ? 'browseBlocked' : 'noUnknown');
}
function renderCandidateBoard() {
  const candidates = drawCandidates(), ids = new Set(candidates.map(food => food.id));
  $('candidate-summary').textContent = state.language === 'ko'
    ? `조건 반영 ${pool.visible.length}개 모두 표시 · 다음 추첨 ${candidates.length}개`
    : `All ${pool.visible.length} filtered foods shown · ${candidates.length} in the next draw`;
  const skipped = pool.visible.find(food => !ids.has(food.id));
  $('candidate-repeat').hidden = !skipped;
  $('candidate-repeat').textContent = skipped ? (state.language === 'ko' ? `직전 음식 ‘${name(skipped)}’은 연속 추첨을 피하려고 이번 한 번만 제외해요.` : `The previous pick, ${name(skipped)}, sits out this draw to avoid an immediate repeat.`) : '';
  $('candidate-list').innerHTML = pool.visible.map((food,index) => `<li class="candidate-item ${ids.has(food.id) ? '' : 'is-resting'} ${selectedFood?.id === food.id ? 'is-active' : ''}" data-candidate="${esc(food.id)}" data-in-draw="${ids.has(food.id)}"><button data-food="${esc(food.id)}"><span class="sr-only">${String(index+1).padStart(2,'0')}</span>${foodThumbnail(food)}<span class="candidate-name">${esc(name(food))}${pool.evaluationById[food.id]?.recipe ? `<small>${esc(recipeLabel(pool.evaluationById[food.id].recipe))}</small>` : ''}${!ids.has(food.id) ? `<small>${esc(t('lastDraw'))}</small>` : ''}</span><span aria-hidden="true" class="candidate-arrow">↗</span></button></li>`).join('') || `<li class="candidate-empty">${esc(emptyPoolMessage())}</li>`;
  $('candidate-scroll').classList.toggle('is-expanded',boardExpanded);
  $('expand-candidates').hidden = !pool.visible.length;
  $('expand-candidates').textContent = t(boardExpanded ? 'collapseCandidates' : 'expandCandidates');
  $('expand-candidates').setAttribute('aria-expanded',String(boardExpanded));
}
function personalEvidence(evaluation) {
  const details=evaluation?.personalDetails;
  const entries=Array.isArray(details)?details:details?[details]:[];
  return entries.filter(entry=>entry && typeof entry[state.language]==='string' && /^https:\/\//i.test(entry.source || ''));
}
function personalEvidenceMarkup(details,foodLabel='') {
  const label=state.language==='ko'?'조리 원문':'Preparation source';
  return details.map(item=>'<li>'+(foodLabel?'<strong>'+esc(foodLabel)+'</strong> · ':'')+
    esc(item[state.language])+' <a href="'+esc(item.source)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a></li>').join('');
}
function renderDraw() {
  const candidates = drawCandidates();
  $('pool-count').textContent = `${pool.visible.length} ${t('foodsUnit')}`;
  $('scope-count').textContent = data.mealScopeAvailable
    ? (state.language === 'ko' ? `${name(country())} 전체 ${country().count}개 · 현지 한 끼 ${country().everydayCount}개 · 현재 후보 ${pool.visible.length}개` : `${name(country())}: ${country().count} total · ${country().everydayCount} local meals · ${pool.visible.length} current candidates`)
    : `${name(country())} · ${pool.all.length} ${t('foodsUnit')}`;
  $('pool-count').classList.toggle('is-unknown',!!hasFilters() && state.mode === 'explore');
  $('spin-button').disabled = spinning || !candidates.length;
  const mixed = hasFilters() && state.mode === 'explore' && pool.counts.eligible > 0;
  $('spin-label').textContent = mixed && !spinning
    ? (state.language === 'ko' ? '미확인 포함 추첨' : 'Shuffle including unverified foods')
    : t(spinning ? 'spinning' : hasFilters() && state.mode === 'explore' ? 'spinUnknown' : selectedFood ? 'spinAgain' : 'spin');
  $('draw-caption').textContent = candidates.length ? (state.language === 'ko' ? `${candidates.length}개의 음식에서 오늘의 한 입을 뽑아요` : `Discover your next bite from all ${candidates.length} candidates`) : t(hasFilters() ? 'emptyWheel' : 'noMealsTitle');
  const filtered = hasFilters();
  const exploring = filtered && state.mode === 'explore';
  const canExplore = filtered && !exploring && !state.invalidSelectionCount && pool.unknown.length > 0;
  const ko = state.language === 'ko';
  let note = t(exploring ? 'unknownSpinNote' : filtered ? 'strictNote' : 'defaultNote');
  if (exploring && pool.counts.eligible) note = ko ? '확인된 조리법과 미확인 음식이 함께 추첨돼요. 결과에서 확인 상태를 볼 수 있어요.' : 'This draw includes documented recipes and unverified foods. Check the status on your result.';
  if (filtered && !exploring && candidates.length) {
    note = ko ? `원문 조리법 기준으로 선택한 조건에 맞는 음식 ${candidates.length}개를 뽑을 수 있어요.` : `${candidates.length} candidates match your selections in their documented recipes.`;
  }
  if (!candidates.length) {
    if (state.invalidSelectionCount) note = t('stale');
    else if (!pool.all.length) note = t('noMeals');
    else if (filtered) {
      note = ko
        ? `조건 충족 확인 0개 · 제외·보류 ${pool.excluded.length}개 · 미확인 ${pool.unknown.length}개. ${canExplore ? '미확인 음식은 재료를 직접 확인할 후보로만 뽑을 수 있어요.' : '추첨할 후보가 없어 조건을 조정해야 해요.'}`
        : `0 confirmed · ${pool.excluded.length} excluded or withheld · ${pool.unknown.length} unverified. ${canExplore ? 'Explore unverified foods only if you plan to check the ingredients.' : 'Adjust your filters to find candidates.'}`;
    }
  }
  const missing = state.selectedOptions.filter(id => Object.hasOwn(MEAL_PATTERN_RULES,id) && !mealRuleFor(id,state.mealRules));
  if (missing.length) {
    const labels = missing.map(id => name(optionById.get(id))).join(', ');
    note = ko ? `${labels}의 ‘이번 한 끼 기준’을 고르면 후보를 확인할 수 있어요.` : `Choose a meal rule for ${labels} to see matching recipes.`;
  }
  $('configure-meal-rule').hidden = !missing.length;
  $('configure-meal-rule').textContent = ko ? '한 끼 기준 고르기' : 'Choose meal rule';
  const rc = religionContext(state);
  if (rc.items.length) {
    const parts = rc.items.map(item=>name(optionById.get(item.id))).join(' · ');
    const msg = rc.hold || (!candidates.length ? 'recipe' : null);
    const temporal = rc.timing.map(item=>holdText[item.rule==='plan'?'plan':'clock'][ko?0:1]);
    note = parts+' — '+ (msg ? holdText[msg][ko?0:1] :
      (rc.certs.length ? (ko?'인증 주소·메뉴 일치 ':'Certified venue menu matches ') :
        rc.timing.length===rc.items.length && state.selectedOptions.length===rc.items.length && !state.excludedTerms.length ?
        (ko?'메뉴 탐색 ':'Menu discovery ') : (ko?'원문 배합 일치 ':'Documented recipe matches ')) + candidates.length) +
        (!msg && temporal.length ? ' · '+[...new Set(temporal)].join(' ') : '');
    if (!pool.all.length && !rc.hold) note=t('noMeals')+' '+note;
    $('configure-meal-rule').hidden=false;
    $('configure-meal-rule').textContent=ko?'선택 기준 보기':'Review selected rules';
  }
  const personalIds=state.selectedOptions.filter(newCondition);
  if(personalIds.length){
    const requested=personalIds.map(id=>name(optionById.get(id))).join(' · ');
    const detail=reviewNote(state,pool,state.language);
    note=(rc.hold?holdText[rc.hold][ko?0:1]+' ':'')+requested+' — '+detail;
    $('configure-meal-rule').hidden=false;
    $('configure-meal-rule').textContent=ko?'선택 기준과 재료 근거 보기':'Review meal rules and ingredient evidence';
  }
  $('spin-note').textContent = note;
  let sourceList=$('selected-condition-sources');
  if(personalIds.length && !sourceList){
    sourceList=document.createElement('details');
    sourceList.id='selected-condition-sources';
    sourceList.className='source-details';
    $('spin-note').insertAdjacentElement('afterend',sourceList);
  }
  if(sourceList){
    sourceList.hidden=!personalIds.length;
    const facts=personalIds.length ? pool.all.map(f=>personalEvidenceMarkup(personalEvidence(pool.evaluationById[f.id]),name(f))).filter(Boolean) : [];
    const title=facts.length ? (ko?'선택 조건의 출처와 음식별 확인 사항':'Rule sources and findings for these foods') : (ko?'선택 조건의 출처':'Sources for your selections');
    sourceList.innerHTML=personalIds.length?'<summary>'+esc(title)+'</summary><div class="source-links">'+
      personalIds.map(id=>'<a href="'+esc(guidance[id].source)+'" target="_blank" rel="noopener noreferrer">'+esc(name(optionById.get(id)))+' ↗</a>').join('')+'</div>'+
      (facts.length?'<ul data-condition-findings>'+facts.join('')+'</ul>':''):'';
  }
  $('draw-filter-controls').hidden = !canExplore && !exploring;
  $('draw-explore-unknown').hidden = !canExplore;
  $('draw-explore-unknown').textContent = ko ? `미확인 후보 ${pool.unknown.length}개 살펴보기` : `Explore unverified foods (${pool.unknown.length})`;
  $('draw-strict-mode').hidden = !exploring;
  $('shuffle-country').textContent = `${country().flag} ${name(country())}`;
  $('shuffle-stage').classList.toggle('is-shuffling',spinning);
  $('shuffle-stage').classList.toggle('is-settled',!!selectedFood && !spinning);
  renderCandidateBoard();
  if (!spinning) {
    if (selectedFood) showShuffleFood(selectedFood,true);
    else {
      $('shuffle-name').textContent = candidates.length ? name(candidates[0]) : t(hasFilters() ? 'emptyWheel' : 'noMealsTitle');
      $('shuffle-subtitle').textContent = candidates.length ? (ko ? '후보 미리보기' : 'Candidate preview') : t(hasFilters() ? 'strictNote' : 'noMeals');
      $('shuffle-glyph').innerHTML = candidates.length ? foodArt(candidates[0], foodThumbnail(candidates[0], true)) : '<span class="empty-plate" aria-hidden="true"></span>';
      $('shuffle-glyph').classList.toggle('has-preview', candidates.length > 0);
      $('shuffle-glyph').classList.remove('has-food-art');
      $('shuffle-position').textContent = candidates.length ? `${candidates.length} ${t('foodsUnit')}` : '0';
    }
    $('shuffle-progress').style.width = selectedFood ? '100%' : '0%';
  }
  emitView(); // night
}
function emitView() { // night: read-only snapshot for the Night Dining layer (night-ui.js)
  if (!data || !state || !pool || !$('roulette')) return; // night
  const c = country(), candidates = drawCandidates(), filtered = !!hasFilters(), exploring = filtered && state.mode === 'explore'; // night
  const evaluation = selectedFood ? (pool.evaluationById[selectedFood.id] || evaluateFood(selectedFood,state,data)) : null; // night
  document.dispatchEvent(new CustomEvent('bitetrip:view', {detail: { // night
    language: state.language, spinning, history: state.history.length, foodScope: state.foodScope, mode: state.mode, filtered, exploring, // night
    canExplore: filtered && !exploring && !state.invalidSelectionCount && pool.unknown.length > 0, // night
    country: {code: c.code, name: name(c), flag: c.flag, total: c.count, everyday: data.mealScopeAvailable ? c.everydayCount : undefined}, // night
    counts: {all: pool.all.length, visible: pool.visible.length, eligible: pool.eligible.length, unknown: pool.unknown.length, excluded: pool.excluded.length, draw: candidates.length}, // night
    selections: [...state.selectedOptions.filter(id => optionById.has(id)).map(id => ({kind: 'option', id, label: shortOption(optionById.get(id))})), // night
      ...state.excludedTerms.filter(id => termById.has(id)).map(id => ({kind: 'term', id, label: name(termById.get(id))}))], // night
    spin: {disabled: $('spin-button').disabled, label: $('spin-label').textContent, note: $('spin-note').textContent, // night
      configure: $('configure-meal-rule').hidden ? '' : $('configure-meal-rule').textContent}, // night
    result: selectedFood && evaluation ? {id: selectedFood.id, name: name(selectedFood), status: evaluation.status, recipe: !!evaluation.recipe} : null, // night
  }})); // night
} // night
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
function sourceLinks(urls, mealUsage = false, catalog = data) {
  const items = mealUsage
    ? sourceLinkItems(urls, { mealUsage, sources: catalog.mealSources, approvedHosts: catalog.mealScopeMeta?.approvedMealUsageHosts })
    : ingredientSourceItems(urls, catalog);
  return items.map(({ url, label, culinaryFieldwork }) => {
    const kind = culinaryFieldwork ? (state.language === 'ko' ? '현장 요리책 · ' : 'Field cookbook · ') : '';
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(kind + label)} ↗</a>`;
  }).join('');
}
function mealMarkup(food, countryCode = state.country, catalog = data) {
  if (!catalog.mealScopeAvailable) return '';
  const reviews = { ...food.mealReviews, ...food.diningReviews };
  const entries = reviews[countryCode] ? [[countryCode, reviews[countryCode]]] : Object.entries(reviews);
  if (!entries.length) return '';
  return `<details class="meal-evidence"><summary>${esc(t('mealEvidence'))}</summary>${entries.map(([code, review]) => {
    const evidence = review.usageEvidence || [];
    const extraEvidence = evidence.filter(e => !review.reasonKo?.includes(e.paraphraseKo));
    const label = name(catalog.countries.find(c => c.code === code));
    const reasonKey = review.include ? 'everydayScopeCopy' : ({snack_dessert_breakfast:'mealSnackRole', side_or_component:'mealSideRole', regional_specialty:'mealSpecialRole'}[review.tier] || 'mealUnverified');
    const explanation = state.language === 'ko' ? review.reasonKo : (review.reasonEn || t(reasonKey));
    const locality = review.region || review.countryLocality;
    const evidenceLabel = review.include ? (evidence.some(e => e.evidenceType === 'contextual_common') ? 'mealContextual' : 'mealVerified') : 'outsideMealScope';
    return `<strong>${esc(label)} · ${esc(t(evidenceLabel))}</strong>${locality ? `<p>${esc(t('mealLocality'))}: ${esc(locality)}</p>` : ''}<p>${esc(explanation)}</p>${state.language === 'ko' && extraEvidence.length ? `<ul>${extraEvidence.map(e => `<li>${esc(e.paraphraseKo)}</li>`).join('')}</ul>` : ''}<div class="source-links">${sourceLinks(evidence.map(e => e.url), true, catalog)}</div>`;
  }).join('')}</details>`;
}
function recipeMarkup(recipe) {
  const ko = state.language === 'ko';
  const label = ko ? recipe.labelKo : recipe.labelEn;
  const method = ko ? recipe.methodKo : recipe.methodEn;
  return `<section class="result-assessment"><strong>${esc(label)}</strong><p>${esc(method)}</p><p>${esc(recipe.parts.map(p => p.name).join(' · '))}</p><a href="${esc(recipe.url)}" target="_blank" rel="noopener noreferrer">${esc(recipe.publisher)} · ${esc(recipe.locator)} ↗</a>${(recipe.componentSources || []).map(source => ` <a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)} ↗</a>`).join('')}<p>${ko ? '식당에서 같은 조리법을 사용하는지 확인해 주세요.' : 'Check that the restaurant uses this preparation.'}</p></section>`;
}
function venueMarkup(v) {
  const ko=state.language==='ko';
  return `<section class="result-assessment"><strong>${esc(v.venue)} · ${esc(v.menu)}</strong><p>${esc(v.address)}</p><p>${esc(v.issuer)} · ${esc(v.reference)} · ${v.checkedOn ? esc((ko?'공식 명부 확인일 ':'Directory checked ')+v.checkedOn) : esc(v.through)+(ko?'까지':' (valid through local date)')}</p><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${ko?'지점 인증서':'Venue certificate'}</a> · <a href="${esc(v.menuUrl)}" target="_blank" rel="noopener noreferrer">${ko?'해당 메뉴':'Menu'}</a> · <a href="${esc(v.directory)}" target="_blank" rel="noopener noreferrer">${ko?'인증기관':'Certifier'}</a></section>`;
}
const shareWords = {
  ko: {send:'친구에게 공유', copied:'링크를 복사했어요. 친구에게 붙여넣어 보내세요.', manual:'아래 링크를 복사해 친구에게 보내세요.', link:'음식 공유 링크', from:'친구가 공유한 음식', browse:'음식 탐색으로', missing:'공유한 음식을 찾을 수 없어요', missingRecipe:'공유된 조리법은 현재 확인할 수 없어요.', check:'재료와 조리법 확인 필요'},
  en: {send:'Share with a friend', copied:'Link copied. Paste it in a message to a friend.', manual:'Copy the link below and send it to a friend.', link:'Food share link', from:'A food shared with you', browse:'Explore foods', missing:'This shared food is unavailable', missingRecipe:'The shared recipe is currently unavailable.', check:'Ingredients and preparation need checking'},
};

// In the iOS app there is no page address a friend could open; share the map search unless a public web address is configured.
const shareBaseUrl = () => shareBase(window.location.href, document.querySelector('meta[name="bitetrip-share-base"]')?.content || '');
// The typed city stays private: a shared map search carries the dish name only.
function shareControl(food, country, recipe, needsCheck, mapLanguage = state.mapLanguage, mapUrl = recipeMapUrl(food, '')) {
  const copy = shareWords[state.language];
  const title = [getDisplayName(food, country, state.language), recipeLabel(recipe)].filter(Boolean).join(' · ');
  const base = shareBaseUrl();
  const url = base ? foodShareUrl(base, food.id, country, recipe?.id, needsCheck, mapLanguage) : mapUrl;
  return `<div class="food-share"><button type="button" class="button button-secondary" data-share-url="${esc(url)}" data-share-kind="${base ? 'page' : 'map'}" data-share-title="${esc(title)}">${esc(copy.send)}</button><span class="share-feedback" role="status"></span><input type="url" aria-label="${esc(copy.link)}" readonly hidden></div>`;
}

async function shareFood(button) {
  const {shareTitle, shareUrl} = button.dataset;
  const feedback = button.parentElement.querySelector('.share-feedback');
  const field = button.parentElement.querySelector('input');
  const copy = shareWords[state.language];
  field.hidden = true;
  feedback.textContent = '';
  const result = await sendFoodLink({title: 'BiteTrip · '+shareTitle, text: shareTitle, url: shareUrl});
  if (result === 'copied') feedback.textContent = copy.copied;
  if (result === 'manual') {
    feedback.textContent = copy.manual;
    field.value = shareUrl;
    field.hidden = false;
    field.focus();
    field.select();
  }
}

function currentCard(food, assessment) {
  const countries = getAvailableCountries(food);
  const card = {id:food.id, country:countries.includes(state.country) ? state.country : countries[0]};
  if (assessment.recipe) card.recipe = assessment.recipe.id;
  if (assessment.status === 'unknown') card.check = true;
  if (state.mapLanguage === 'local') card.mapLanguage = 'local';
  card.query = new URL(recipeMapUrl(food)).searchParams.get('query');
  return card;
}
function isSaved(card) {
  const key = recommendationKey(card);
  return state.savedCards.some(entry => recommendationKey(entry) === key);
}
function saveButton(food, card, label) {
  const saved = isSaved(card);
  return `<button type="button" class="save-button ${saved ? 'is-saved' : ''}" data-save="${esc(food.id)}" data-card="${esc(JSON.stringify(card))}" aria-pressed="${saved}" aria-label="${esc(t(saved ? 'unsave' : 'save')+' '+label)}">${saved ? '♥' : '♡'}</button>`;
}
function ingredientGroups(food) {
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
  return ingredientHtml;
}
function detailMarkup(food, location = 'result') {
  const evaluation = evaluateFood(food, state, data);
  const nightStory = food.intro[state.language === 'ko' ? 0 : 1];
  const personalNotes=personalEvidenceMarkup(personalEvidence(evaluation));
  const pendingReviewReason = evaluation.reasons.find(reason => reason.type === 'pending_composition_review');
  const native = (food.localNames || []).map(n => n.text).filter(Boolean).join(' · ');
  const subtitle = [...new Set([state.language === 'ko' ? getDisplayName(food, state.country, 'en') : native, ...(state.language === 'ko' && native !== getDisplayName(food, state.country, 'ko') ? [native] : [])].filter(Boolean))].join(' · ');
  const reasons = evaluation.reasons.map(reason => {
    const subject = reason.optionId ? name(optionById.get(reason.optionId)) : reason.termId ? name(termById.get(reason.termId)) : '';
    const ingredients = (reason.ingredientIds || []).map(id => [...food.ingredients, ...(food.ingredientDetails?.assertions || [])].find(item => item.id === id)).filter(Boolean).map(name);
    return `<li><strong>${esc(subject)}</strong>${subject ? ' — ' : ''}${esc(reason[state.language === 'ko' ? 'messageKo' : 'messageEn'])}${ingredients.length ? `<span class="evidence-ingredients">${esc(ingredients.join(' · '))}</span>` : ''}${reason.evidenceUrls?.length ? `<span class="source-links">${ingredientSourceItems(reason.evidenceUrls, data).map(item => `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.label)} ↗</a>`).join('')}</span>` : ''}</li>`;
  }).join('');
  const mapsUrl = recipeMapUrl(food);
  const query = new URL(mapsUrl).searchParams.get('query');
  const cuisines = food.countries.map(code => (data.culinaryCountries || data.countries).find(country => country.code === code));
  return `<div class="result-heading"><div><p class="result-eyebrow">${esc(t('culinaryContext'))} · ${esc(cuisines.map(country => country?.flag || '').join(' '))} ${esc(cuisines.map(country => name(country)).join(' · '))}</p><h${location === 'dialog' ? '2 id="food-dialog-heading"' : '3'} class="result-title">${esc(name(food))}</h${location === 'dialog' ? '2' : '3'}><p class="result-subtitle">${esc(subtitle)}</p></div>${saveButton(food,location === 'dialog' && dialogCard && !dialogCard.country ? dialogCard : currentCard(food,evaluation),name(food))}</div>
    ${location === 'dialog' && dialogCard && !dialogCard.country ? '<p class="map-note">'+(state.language === 'ko' ? '음식 이름만 저장된 이전 기록이에요. 아래 정보는 현재 식이조건을 기준으로 보여드려요.' : 'This older entry saved the food name only. Its details reflect your current preferences.')+'</p>' : ''}
    ${shareControl(food, getAvailableCountries(food).includes(state.country) ? state.country : getAvailableCountries(food)[0], evaluation.recipe, evaluation.status === 'unknown')}
    ${nightStory ? `<p class="dish-intro">${esc(nightStory)}</p>` : ''}
    ${food.diningReviews?.[state.country] && !food.countries.includes(state.country) ? `<p class="dining-context">${state.language === 'ko' ? esc(name(country())) + esc(t('diningContext')) : esc(t('diningContext')) + ' ' + esc(name(country()))}</p>` : ''}
    ${foodArtById.has(food.id) ? `<figure class="food-art-preview"><div>${foodArt(food)}</div><figcaption>${state.language === 'ko' ? '대표 조리 모습 · 재료는 음식 설명에서 확인해요' : 'Representative preparation · see the ingredient details'}</figcaption></figure>` : ''}
    ${badge(evaluation)}
    ${evaluation.personalReview ? '<p class="result-assessment" data-personal-scope>'+esc(evaluation.reviewMessage[state.language==='ko'?0:1])+'</p>'+measureMarkup(state,evaluation,esc) : ''}
    ${personalNotes ? '<ul class="result-assessment" data-condition-findings>'+personalNotes+'</ul>' : ''}
    ${evaluation.venue ? venueMarkup(evaluation.venue) : ''}
    ${evaluation.timingOnly ? '<p class="result-assessment">'+esc(holdText[religionContext(state).timing.some(x=>x.rule==='plan')?'plan':'clock'][state.language==='ko'?0:1])+'</p>' : ''}
    ${evaluation.recipe ? recipeMarkup(evaluation.recipe) : ''}
    ${pendingReviewReason ? `<p class="result-assessment">${esc(pendingReviewReason[state.language === 'ko' ? 'messageKo' : 'messageEn'])}</p>` : ''}
    ${food.dietaryReview && !evaluation.recipe ? `<p class="result-assessment">${state.language === 'ko' ? '아래에 기록된 조리 형태를 기준으로 판정해요. 같은 이름이라도 재료가 달라질 수 있어요.' : 'Assessment applies to the composition recorded below. Other recipes with the same name may use different ingredients.'}</p>` : ''}
    ${hasFilters() && !evaluation.recipe && !evaluation.venue && !evaluation.timingOnly && !evaluation.personalReview && !pendingReviewReason ? `<p class="result-assessment">${esc(evaluation.observanceHold && evaluation.status==='unknown' ? holdText[evaluation.observanceHold][state.language==='ko'?0:1] : t(evaluation.status === 'fail' || evaluation.excludedFromExploration ? 'fail' : 'exploreActiveCopy'))}</p>` : ''}
    ${mealMarkup(food)}
    ${evaluation.recipe ? `<details class="source-details"><summary>${state.language === 'ko' ? '이 음식의 다른 조리형에 기록된 재료' : 'Ingredients documented across other preparations'}</summary>` : ''}
    <h4 class="ingredients-heading">${esc(t('ingredients'))}</h4>${ingredientGroups(food)}${ingredientDetailMarkup(food, data, state.language)}${evaluation.recipe ? '</details>' : ''}
    <div class="map-settings"><label>${esc(t('mapLanguage'))}<select data-map-language><option value="en" ${state.mapLanguage === 'en' ? 'selected' : ''}>${esc(t('englishName'))}</option><option value="local" ${state.mapLanguage === 'local' ? 'selected' : ''} ${food.localNames.length ? '' : 'disabled'}>${esc(t('localName'))}</option></select></label><label>${esc(t('mapCity'))}<input data-map-city maxlength="100" value="${esc(state.mapCity)}" placeholder="${esc(t('mapCityPlaceholder'))}" autocomplete="off"></label></div>
    <a class="button button-primary map-link" data-maps="${esc(food.id)}" href="${esc(mapsUrl)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> ${esc(t('goMaps'))}</a><p class="map-query"><span>${esc(t('queryLabel'))}:</span> <b data-query="${esc(food.id)}">${esc(query)}</b></p><p class="map-note">${esc(t('mapNote'))}</p>
    <details class="source-details"><summary>${esc(t('sourceDetails'))}</summary><p>${esc(t('relatedScope'))}</p>${food.dietaryReview ? `<p>${esc(food.dietaryReview[state.language === 'ko' ? 'scopeNoteKo' : 'scopeNoteEn'])}</p>` : ''}${reasons ? `<ul class="reason-list">${reasons}</ul>` : ''}<strong>${esc(t('uncertaintyTitle'))}</strong>${state.language === 'ko' && food.uncertainties.length ? `<ul>${food.uncertainties.map(note => `<li>${esc(note)}</li>`).join('')}</ul>` : `<p>${esc(t('uncertaintyEn'))}</p>`}<strong>${esc(t('sourceTitle'))}</strong><div class="source-links">${sourceLinks(food.sourceUrls)}</div></details>`;
}
function renderResult() {
  $('result').classList.toggle('result-empty', !selectedFood);
  $('result').innerHTML = selectedFood ? detailMarkup(selectedFood) : `<span class="empty-result-mark" aria-hidden="true">✧</span><div><h3>${esc(t('noResultTitle'))}</h3><p>${esc(t('noResultCopy'))}</p></div>`;
  emitView(); // night
}
function foodCard(food, savedEntry, savedIndex) {
  const evaluation = evaluateFood(food,state,data);
  return `<article class="food-card"><div class="food-card-top">${foodThumbnail(food)}${saveButton(food,savedEntry || currentCard(food,evaluation),name(food))}</div><button class="food-open" data-food="${esc(food.id)}" ${savedEntry ? 'data-saved-index="'+savedIndex+'"' : ''}><h3 class="food-card-name">${esc(name(food))}</h3><p class="food-card-meta">${esc(state.language === 'ko' ? getDisplayName(food, state.country, 'en') : (food.localNames[0]?.text || ''))}</p></button>${badge(evaluation)}<p class="food-card-ingredients">${esc(food.intro[state.language === 'ko' ? 0 : 1])}</p>${evaluation.recipe ? '<p class="food-card-recipe">'+esc(recipeLabel(evaluation.recipe))+'</p>' : ''}<button class="card-detail-link" data-food="${esc(food.id)}" ${savedEntry ? 'data-saved-index="'+savedIndex+'"' : ''} aria-label="${esc(name(food)+' — '+t('foodDetail'))}">${esc(t('foodDetail'))}<span aria-hidden="true">↗</span></button></article>`;
}
const sharedParams = new URLSearchParams(window.location.search);

function renderSharedFood() {
  const card = $('shared-food');
  const copy = shareWords[state.language];
  const food = foodById.get(sharedParams.get('food'));
  const browse = `<a class="text-button" href="./explore.html">${esc(copy.browse)} →</a>`;
  $('browse-content').hidden = true;
  card.hidden = false;
  $('explore').setAttribute('aria-labelledby', 'shared-heading');
  if (!food) {
    card.innerHTML = `<h1 id="shared-heading" class="result-title">${esc(copy.missing)}</h1>${browse}`;
    document.title = copy.missing + ' · BiteTrip';
    return;
  }
  const entry = {id:food.id, country:sharedParams.get('country'), recipe:sharedParams.get('recipe'),
    check:sharedParams.get('check') === '1', mapLanguage:sharedParams.get('map') === 'local' ? 'local' : 'en'};
  document.title = getDisplayName(food, entry.country, state.language) + ' · BiteTrip';
  card.innerHTML = recommendationMarkup(food, entry, false) + browse;
}
function recommendationMarkup(food, entry, inDialog) {
  const copy = shareWords[state.language];
  const countries = getAvailableCountries(food);
  const country = countries.includes(entry.country) ? entry.country : countries[0];
  const place = data.countries.find(item => item.code === country);
  const label = getDisplayName(food, country, state.language);
  const recipe = documentedForms(data, food, country).find(form => form.id === entry.recipe);
  const mapLanguage = entry.mapLanguage || 'en';
  const url = new URL(buildMapsUrl(food, {language:mapLanguage,country}));
  const query = entry.query || recipe?.mapNames?.[mapLanguage];
  if (query) url.searchParams.set('query',query);
  const card = {...entry,country,query:url.searchParams.get('query')};
  const shareMap = new URL(buildMapsUrl(food, {language:mapLanguage,country}));
  if (recipe?.mapNames?.[mapLanguage]) shareMap.searchParams.set('query',recipe.mapNames[mapLanguage]);
  const titleId = inDialog ? 'food-dialog-heading' : 'shared-heading';
  const eyebrow = inDialog ? t('foodDetail') : copy.from;
  const native = (food.localNames || []).map(n=>n.text).filter(text=>text && text!==label).join(' · ');
  return `<p class="result-eyebrow">${esc(eyebrow)}${place ? ' · '+esc(name(place)) : ''}</p>
    <div class="result-heading"><div><h${inDialog ? '2' : '1'} id="${titleId}" class="result-title">${esc(label)}</h${inDialog ? '2' : '1'}><p class="result-subtitle">${esc(native)}</p></div>${saveButton(food,card,label)}</div>
    ${foodArtById.has(food.id) ? '<div class="shared-art">'+foodArt(food)+'</div>' : ''}
    <p class="dish-intro">${esc(food.intro[state.language==='ko' ? 0 : 1])}</p>
    ${entry.check ? '<p class="status-badge status-unknown">'+esc(copy.check)+'</p>' : ''}
    ${recipe ? recipeMarkup(recipe) : entry.recipe ? '<p role="status">'+esc(copy.missingRecipe)+'</p>' : ''}
    <a class="button button-primary map-link" data-snapshot-maps href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">${esc(t('goMaps'))} ↗</a>
    <p class="map-query">${esc(t('queryLabel'))} · ${esc(url.searchParams.get('query'))}</p>
    ${shareControl(food,country,recipe || (entry.recipe ? {id:entry.recipe} : null),entry.check,mapLanguage,shareMap.href)}
    <details class="source-details" data-card-evidence="${esc(food.id)}" data-country-code="${esc(country)}"><summary>${state.language === 'ko' ? '음식의 재료와 출처 보기' : 'View ingredients and sources'}</summary><div role="status"></div></details>`;
}

function renderBrowse() {
  $('explore-heading').textContent = name(country()) + t('browseCountry');
  const query = browseSearch.trim().toLocaleLowerCase();
  const foods = pool.visible.filter(food => [food.nameKo, food.nameEn, getDisplayName(food, state.country, 'ko'), getDisplayName(food, state.country, 'en'), ...food.localNames.map(n => n.text)].join(' ').toLocaleLowerCase().includes(query));
  $('browse-summary').textContent = state.language === 'ko' ? `${foods.length}개 음식 · ${hasFilters() ? (state.mode === 'strict' ? '선택한 조건에 맞는 조리법' : '미확인 음식 포함') : '새로운 맛을 찾아보세요'}` : `${foods.length} foods · ${hasFilters() ? (state.mode === 'strict' ? 'Recipes matching your selection' : 'Includes unverified foods') : 'Find something deliciously unfamiliar'}`;
  $('food-list').innerHTML = foods.slice(0,browseLimit).map(food=>foodCard(food)).join('') || empty(pool.visible.length ? t('emptySearch') : emptyPoolMessage());
  $('show-more').hidden = foods.length <= browseLimit;
}
function savedRow(card,index) {
  const food = foodById.get(card.id);
  if (!card.country) {
    // Old bookmarks kept a food ID only. They still open the full food detail.
    return foodCard(food,card,index);
  }
  const label = getDisplayName(food,card.country,state.language);
  const recipe = documentedForms(data,food,card.country).find(form=>form.id===card.recipe);
  return `<article class="food-card"><div class="food-card-top">${foodThumbnail(food)}${saveButton(food,card,label)}</div>
    <button class="food-open" data-food="${esc(card.id)}" data-saved-index="${index}"><h3 class="food-card-name">${esc(label)}</h3><p class="food-card-meta">${esc(card.country)} · ${esc(recipeLabel(recipe))}</p></button>
    <p class="food-card-ingredients">${esc(food.intro[state.language==='ko' ? 0 : 1])}</p>
    <button class="card-detail-link" data-food="${esc(card.id)}" data-saved-index="${index}">${esc(t('foodDetail'))} ↗</button></article>`;
}
function renderSaved() {
  $('saved-count').textContent = state.savedCards.length;
  if ($('saved-list')) $('saved-list').innerHTML = state.savedCards.length ? state.savedCards.map(savedRow).join('') : empty(t('emptySaved'));
}
function renderRecent() {
  $('clear-history').hidden = !state.historyCards.length;
  $('recent-empty').hidden = !!state.historyCards.length;
  $('recent-list').innerHTML = state.historyCards.map((card,index)=>{
    const food = foodById.get(card.id), label=getDisplayName(food,card.country||state.country,state.language);
    return `<button class="recent-card" data-food="${esc(card.id)}" data-history-index="${index}">${foodThumbnail(food)}<span>${esc(label)}</span><span aria-hidden="true">↗</span></button>`;
  }).join('');
}
let observanceTimer;
function scheduleObservanceCheck() {
  clearTimeout(observanceTimer);
  const ctx=religionContext(state);
  const personal=conditionContext(state,ctx.now);
  if (!ctx.items.length && !personal.length) return;
  const boundaries=[...personal.map(x=>x.boundary),...ctx.items.map(x=>x.boundary),...ctx.venues.map(v=>Date.parse(v.end))].filter(n=>n>ctx.now);
  if (!boundaries.length) return;
  observanceTimer=setTimeout(()=>{spinToken++; spinning=false; selectedFood=null; render(); if($('options-dialog')?.open)renderOptions();},Math.min(2147483647,Math.min(...boundaries)-ctx.now+10));
}
function render() {
  scheduleObservanceCheck();
  pool = $('roulette') || ($('explore') && !sharedParams.has('food')) ? getPool(data,state) : {evaluationById:{}};
  translate();
  renderSaved();
  if ($('roulette')) {
    renderFilters();
    renderDraw();
    renderResult();
    const count = state.selectedOptions.length + state.excludedTerms.length;
    $('filter-toggle').textContent = (state.language === 'ko' ? '식이조건 · 재료 · 메뉴 범위' : 'Diet, ingredients & menu scope') + (count ? ` (${count})` : '');
  } else if ($('explore')) {
    if (sharedParams.has('food')) renderSharedFood();
    else { renderBrowse(); renderCatalogNote(); }
  } else if ($('recent-section')) {
    renderRecent();
  }
  if ($('food-dialog').open && dialogFood) $('food-dialog-body').innerHTML = dialogCard?.country ? recommendationMarkup(dialogFood,dialogCard,true) : detailMarkup(dialogFood,'dialog');
}

function renderCatalogNote() {
  $('catalog-size').textContent = state.language === 'ko'
    ? `${data.countries.length}개국 · ${number(data.knownFoodIds.size)}가지 음식`
    : `${data.countries.length} countries · ${number(data.knownFoodIds.size)} foods`;
  $('data-description').textContent = state.language === 'ko' ? `${data.countries.length}개 나라, ${number(data.knownFoodIds.size)}개 음식을 탐색해요. 음식 이름과 지역은 Wikipedia, 기관의 현지 조사, 조리인·장소·식사 맥락이 기록된 전문 요리책에서 확인했어요. 재료 출처는 음식 상세에서 볼 수 있어요. 현지 한 끼 목록은 선별한 표본이에요. 식당의 실제 재료와 식이조건은 따로 확인해 주세요.` : `Explore ${number(data.knownFoodIds.size)} foods across ${data.countries.length} countries. Food names and regions draw on Wikipedia, institutional field studies and published culinary fieldwork that identifies the cooks, places and meals. Each food links to its ingredient sources. Local meals are a selected sample. Check each restaurant’s ingredients and dietary suitability.`;
  if (data.mealScopeMeta?.approvedMealUsageHosts?.length) $('data-description').textContent += state.language === 'ko'
    ? ' 현지 식사 이용은 관광청·공공기관·식문화 자료도 참고하며, 음식별 선별 근거에서 확인할 수 있어요.'
    : ' Local meal use also draws on tourism, public institutions and culinary publications, linked in each food’s selection evidence.';
}
function renderCountries() {
  const search = $('country-search').value.trim().toLocaleLowerCase();
  $('country-list').innerHTML = data.countries.filter(c => `${c.nameKo} ${c.nameEn} ${c.code}`.toLocaleLowerCase().includes(search)).map(c => `<button class="country-option ${c.code === state.country ? 'selected' : ''}" data-country="${c.code}" aria-pressed="${c.code === state.country}"><span class="country-flag" aria-hidden="true">${c.flag}</span><span><strong>${esc(name(c))}</strong><small>${data.mealScopeAvailable ? (state.language === 'ko' ? `한 끼 ${c.everydayCount} · 전체 ${c.count}` : `${c.everydayCount} meals · ${c.count} total`) : `${c.count} ${esc(t('foodsUnit'))}`}</small></span><span aria-hidden="true">${c.code === state.country ? '✓' : '↗'}</span></button>`).join('') || empty(t('noCountries'));
}
const patternScope = {
  E006:['평소 식단과 별도로, 이번 끼니에 허용할 동물성 재료를 골라요.','Choose the animal ingredients to allow for this meal.'],
  E007:['줄이려는 식품을 이번 끼니에서 제외할 때 사용해요. 주간 횟수나 섭취량은 계산하지 않아요.','Choose what to leave out of this meal. Weekly frequency and amounts are not tracked.'],
  E008:['식물성 주재료가 확인된 조리법에서 이번 끼니에 허용할 동물성 재료를 골라요.','Choose which animal ingredients to allow in a recipe with a documented plant base.'],
};
function ruleControl(option) {
  const ko = state.language === 'ko', id = option.id;
  const label = ko ? '이번 한 끼 기준' : 'Rule for this meal';
  const options = MEAL_PATTERN_RULES[id].map(rule => {
    const selected = mealRuleFor(id,state.mealRules) === rule;
    return `<option value="${rule}" ${selected ? 'selected' : ''}>${esc(name(optionById.get(rule)))}</option>`;
  }).join('');
  return `<label class="meal-rule-control"><span>${esc(label)}</span><select data-meal-rule="${id}" aria-label="${esc(name(option)+' · '+label)}"><option value="">${ko ? '기준 선택' : 'Choose a rule'}</option>${options}</select></label>`;
}
const countryOptionCounts = new Map();
function ethicsCount(option) {
  if (option.group !== 'E') return '';
  const rule = mealRuleFor(option.id,state.mealRules);
  if (Object.hasOwn(MEAL_PATTERN_RULES,option.id) && !rule) return '';
  const key = [state.country,state.foodScope,option.id,rule].join('|');
  if (!countryOptionCounts.has(key)) {
    const result=getPool(data,{...DEFAULT_STATE,country:state.country,foodScope:state.foodScope,
      selectedOptions:[option.id],mealRules:rule ? {[option.id]:rule} : {}});
    countryOptionCounts.set(key,result.eligible.length);
  }
  const count=countryOptionCounts.get(key);
  return state.language === 'ko' ? `이 조건만 적용하면 ${count}개` : `${count} with this rule alone`;
}
function observanceControl(option) {
  const id=option.id, def=RELIGION[id], ko=state.language==='ko', item=state.observances[id] || {};
  const opts=Object.entries(def.choices);
  const link=def.source ? `<a href="${esc(def.source)}" target="_blank" rel="noopener noreferrer">${ko?'기준 출처':'Source for this practice'} ↗</a>` : '';
  const select=opts.length ? `<label>${ko?'이번 식사 기준':'Practice for this meal'}<select data-observance="${id}" data-field="choice"><option value="">${ko?'기준 선택':'Choose a rule'}</option>${opts.map(([key,value])=>`<option value="${key}" ${item.choice===key?'selected':''}>${esc(value[state.language])}</option>`).join('')}</select></label>` : '';
  const time=def.choices[item.choice]?.timed ? `<div class="observance-times">
    ${[['start','여행지 시작','Local start'],['end','여행지 종료','Local end']].map(([key,k,e])=>`<label>${ko?k:e}<input type="datetime-local" value="${esc(item[key]||'')}" data-observance="${id}" data-field="${key}"></label>`).join('')}
    <label>${ko?'여행지 UTC 시차':'Destination UTC offset'}<input type="text" placeholder="+09:00" maxlength="6" value="${esc(item.offset||'')}" data-observance="${id}" data-field="offset"></label>
    <small>${ko?'두 시각에 같은 시차가 적용되는 구간을 입력해 주세요.':'Enter an interval for which the UTC offset stays the same.'}</small></div>` : '';
  return `<div class="observance-control">${select}${time}<span>${esc(name(country()))} · ${pool.eligible.length} ${ko?'현재 조건의 추첨 후보':'candidates for all current selections'}</span> ${link}</div>`;
}
function renderOptions() {
  const focusedOption = document.activeElement?.dataset.optionCheck;
  $('option-tabs').innerHTML = [{id:'all',nameKo:t('all'),nameEn:t('all')},...data.groups].map(g => `<button class="option-tab ${optionGroup === g.id ? 'selected' : ''}" data-group="${g.id}" aria-pressed="${optionGroup === g.id}">${esc(name(g))}</button>`).join('');
  const search = $('option-search').value.trim().toLocaleLowerCase();
  $('options-list').innerHTML = data.options.filter(option => (optionGroup === 'all' || option.group === optionGroup) && `${option.nameKo} ${option.nameEn}`.toLocaleLowerCase().includes(search)).map(option => {
    const active = state.selectedOptions.includes(option.id), policy = getOptionPolicy(option.id);
    const pattern = Object.hasOwn(MEAL_PATTERN_RULES,option.id);
    const scope = pattern ? patternScope[option.id][state.language === 'ko' ? 0 : 1] : policyText(option.id);
    const support = newCondition(option.id) ? (state.language==='ko'?'개인 기준·근거 확인':'Personal criteria and evidence') : RELIGION[option.id] ? (state.language==='ko'?'인증·재료·실천 기준':'Observance scope') : pattern ? (state.language === 'ko' ? '한 끼 기준 선택' : 'Choose a meal rule') : t(policy.documentedRecipeSuitabilitySupported ? 'recipeSupport' : 'manual');
    return `<label class="option-row ${active ? 'selected' : ''}"><input type="checkbox" data-option-check="${option.id}" ${active ? 'checked' : ''}><span class="option-content"><span class="option-label">${esc(name(option))}<span class="option-support ${policy.screeningSupported ? 'supported' : ''}">${esc(support)}</span></span><span class="option-description">${esc(state.language === 'ko' ? option.nameEn : '')}</span><span class="option-scope">${esc(scope)}</span>${option.group === 'E' ? `<span class="option-scope" data-ethics-count="${option.id}">${esc(ethicsCount(option))}</span>` : ''}</span></label>${active && newCondition(option.id) ? reviewControl({id:option.id,state,optionById,data,pool,esc,name}) : active && RELIGION[option.id] ? observanceControl(option) : active && pattern ? ruleControl(option) : ''}`;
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
function showFood(id,card) {
  const food = foodById.get(id); if (!food) return;
  dialogFood = food; dialogCard = card;
  $('food-dialog-body').innerHTML = card?.country ? recommendationMarkup(food,card,true) : detailMarkup(food,'dialog');
  openDialog('food-dialog');
}
function toggleSaved(button) {
  const card = JSON.parse(button.dataset.card);
  const map = button.closest('#result,#food-dialog-body')?.querySelector('[data-maps]');
  if (map && card.country) {
    card.query = new URL(map.href).searchParams.get('query');
    card.mapLanguage = state.mapLanguage;
  }
  const saved = isSaved(card), key = recommendationKey(card);
  if (!saved && state.savedCards.length >= 200) { toast(t('savedLimit')); return; }
  setCards(state,'saved',saved ? state.savedCards.filter(entry=>recommendationKey(entry)!==key) : [card,...state.savedCards]);
  const stored = saveState(storage,state);
  renderSaved();
  for (const heart of document.querySelectorAll('[data-save]')) {
    const item=JSON.parse(heart.dataset.card), active=isSaved(item);
    heart.textContent=active ? '♥' : '♡'; heart.classList.toggle('is-saved',active);
    heart.setAttribute('aria-pressed',String(active));
    heart.setAttribute('aria-label',t(active ? 'unsave' : 'save')+' '+getDisplayName(foodById.get(item.id),item.country||state.country,state.language));
  }
  toast(t(!stored ? 'storageError' : saved ? 'unsavedToast' : 'savedToast'));
}
function updateMapLinks() {
  document.querySelectorAll('[data-maps]').forEach(link => {
    const food = foodById.get(link.dataset.maps), url = recipeMapUrl(food);
    link.href = url;
    const share = link.closest('#result,#food-dialog-body')?.querySelector('[data-share-url]');
    if (share?.dataset.shareKind === 'map') share.dataset.shareUrl = recipeMapUrl(food, '');
    else if (share) {
      const shared = new URL(share.dataset.shareUrl);
      if (state.mapLanguage === 'local') shared.searchParams.set('map','local');
      else shared.searchParams.delete('map');
      share.dataset.shareUrl = shared.href;
    }
    document.querySelectorAll(`[data-query="${food.id}"]`).forEach(el => el.textContent = new URL(url).searchParams.get('query'));
  });
  document.querySelectorAll('[data-map-language]').forEach(el => el.value = state.mapLanguage);
  document.querySelectorAll('[data-map-city]').forEach(el => { if (el !== document.activeElement) el.value = state.mapCity; });
}
let pendingDraw = null;
function finishDraw() {
  if (!pendingDraw || !spinning || pendingDraw.token !== spinToken) return false;
  const {food} = pendingDraw;
  pendingDraw = null;
  spinning = false;
  if (!getPool(data,state).visible.some(candidate => candidate.id === food.id)) return false;
  selectedFood = food;
  const card = currentCard(food,pool.evaluationById[food.id] || evaluateFood(food,state,data));
  setCards(state,'history',[card,...state.historyCards.filter(item=>recommendationKey(item)!==recommendationKey(card))].slice(0,30));
  persist();
  sessionValue('result', {id: food.id, filters: filterSignature()});
  return true;
}

async function spin() {
  if (spinning) return;
  if (state.selectedOptions.some(id=>RELIGION[id] || newCondition(id))) {pool=getPool(data,state);renderDraw();}
  if (!pool.visible.length) return;
  const candidates = drawCandidates();
  const food = pickFood(pool,{lastId:state.history[0]}); if (!food) return;
  spinning = true; selectedFood = null; const token = ++spinToken;
  pendingDraw = {food, token};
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
  if (!finishDraw()) { render(); return; }
  renderDraw(); renderResult();
  const winningTile = document.querySelector(`[data-candidate="${food.id}"]`);
  if (winningTile && !boardExpanded) {
    const box = $('candidate-scroll');
    box.scrollTop += winningTile.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2 + winningTile.clientHeight / 2;
  }
  if (window.innerWidth < 760) ($('shuffle-stage') || $('result')).scrollIntoView({behavior: reduced ? 'auto' : 'smooth',block:'nearest'}); // night: keep the drawn dish in view
  emitView(); // night
}
// Only an immediate move between these documents continues the current meal.
const pageFiles = new Set(['', 'index.html', 'explore.html', 'saved.html', 'recent.html']);
function sessionValue(key, value) {
  const name = 'bitetrip:' + new URL('.', location.href).pathname + ':' + key;
  try {
    if (value === undefined) return JSON.parse(sessionStorage.getItem(name));
    if (value === null) sessionStorage.removeItem(name);
    else sessionStorage.setItem(name, JSON.stringify(value));
  } catch { /* Storage may be disabled. */ }
  return null;
}
function filterSignature() {
  return JSON.stringify([state.country, state.foodScope, state.mode, state.selectedOptions,
    state.excludedTerms, state.mealRules, state.observances, state.conditionSettings, state.invalidSelectionCount]);
}
// First visit: follow the device language (Korean → 한국어, anything else → English). A saved choice always wins.
function deviceLanguage(list = navigator.languages || [navigator.language]) {
  return [].concat(list).some(code => /^ko\b/i.test(code || '')) ? 'ko' : 'en';
}
function restorePage(continued) {
  state = readState(storage, data);
  const carried = sessionValue('departure');
  let persisted;
  try { persisted = storage?.getItem(STORAGE_KEY); } catch { /* Private browsing. */ }
  if (persisted == null) state.language = deviceLanguage();
  if (continued && carried && carried.persisted === persisted) {
    state = sanitizeState(carried.state, data);
  } else {
    state.mode = 'strict';
  }
  state.category = 'all';
  state.search = '';
  const previous = sessionValue('result');
  selectedFood = null;
  if (continued && $('roulette') && previous?.id === state.history[0] && previous?.filters === filterSignature()) {
    selectedFood = getPool(data,state).visible.find(food => food.id === previous.id) || null;
  }
  if ($('food-search')) {
    browseSearch = continued ? sessionValue('search') || '' : '';
    $('food-search').value = browseSearch;
  }
}
async function openCardEvidence(event) {
  const panel = event.target;
  if (!panel.matches?.('[data-card-evidence]') || !panel.open || panel.dataset.loaded) return;
  const body = panel.querySelector('div');
  panel.dataset.loaded = 'pending';
  body.textContent = t('loading');
  try {
    const id = panel.dataset.cardEvidence, country = panel.dataset.countryCode;
    const {data:catalog} = await loadCatalog(country,[id]);
    const food = catalog.foods[0];
    body.innerHTML = ingredientGroups(food) + ingredientDetailMarkup(food,catalog,state.language)
      + mealMarkup(food,country,catalog) + '<div class="source-links">'+sourceLinks(food.sourceUrls,false,catalog)+'</div>';
    panel.dataset.loaded = 'true';
  } catch {
    delete panel.dataset.loaded;
    body.textContent = t('loadErrorCopy');
  }
}
function bindEvents() {
  document.addEventListener('toggle',openCardEvidence,true);
  let destination = null;
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (!url.hash && new URL('.', url).href === new URL('.', location.href).href && pageFiles.has(url.pathname.split('/').pop())) {
      destination = url.pathname;
    }
  });
  window.addEventListener('pagehide', () => {
    if (!state) return;
    finishDraw();
    spinToken++;
    let persisted;
    try { persisted = storage?.getItem(STORAGE_KEY); } catch { /* Private browsing. */ }
    sessionValue('departure', {state, persisted, destination});
    destination = null;
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) load(true);
  });
  window.addEventListener('storage', event => {
    if (state && (event.key === STORAGE_KEY || event.key === null)) {
      spinToken++; spinning = false;
      load(true);
    }
  });
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden && data && state?.selectedOptions.some(id=>RELIGION[id])) {spinToken++;spinning=false;selectedFood=null;render();}
  });
  // Image events do not bubble. Capture them for both result and dialog renders.
  for (const type of ['load', 'error']) document.addEventListener(type, event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) return;
    if (image.closest('.food-thumb') && type === 'error') {
      if (image.dataset.original) {
        image.src = image.dataset.original;
        delete image.dataset.original;
      } else {
        image.hidden = true;
        image.nextElementSibling.hidden = false;
      }
      return;
    }
    if (!image.matches('.food-illustration')) return;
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
    if (!state) return;
    if (!data) {
      state.language = state.language === 'ko' ? 'en' : 'ko';
      persist(); translate(); renderSaved(); if ($('recent-list')) renderRecent(); return;
    }
    spinToken++; spinning = false; state.language = state.language === 'ko' ? 'en' : 'ko'; persist(); render();
    if ($('country-dialog')?.open) renderCountries();
    if ($('options-dialog')?.open) renderOptions();
    if ($('terms-dialog')?.open) renderTerms();
  });
  $('country-button')?.addEventListener('click',() => { $('country-search').value='';renderCountries();openDialog('country-dialog'); });
  $('all-options-button')?.addEventListener('click',() => { $('option-search').value='';optionGroup='all';renderOptions();openDialog('options-dialog'); });
  $('ingredients-button')?.addEventListener('click',() => { $('term-search').value='';renderTerms();openDialog('terms-dialog'); });
  $('country-search')?.addEventListener('input',renderCountries);
  $('configure-meal-rule')?.addEventListener('click',() => {
    const personal=conditionContext(state), blocked=personal.find(item=>item.hold);
    if(personal.length && !religionContext(state).hold){
      const id=(blocked||personal[0]).id;
      $('option-search').value='';optionGroup=id[0];renderOptions();openDialog('options-dialog');
      (document.querySelector(`[data-review="${id}"]`) || document.querySelector(`[data-option-check="${id}"]`))?.focus();
      return;
    }
    if (state.selectedOptions.some(id=>RELIGION[id])) {
      $('option-search').value=''; optionGroup='R';renderOptions();openDialog('options-dialog');
      const id=religionContext(state).items.find(item=>item.hold)?.id || state.selectedOptions.find(i=>RELIGION[i]);
      document.querySelector(`[data-observance="${id}"], [data-option-check="${id}"]`)?.focus();return;
    }
    $('option-search').value=''; optionGroup='E'; renderOptions(); openDialog('options-dialog');
    const id=state.selectedOptions.find(key => Object.hasOwn(MEAL_PATTERN_RULES,key) && !mealRuleFor(key,state.mealRules));
    if (id) document.querySelector(`[data-meal-rule="${id}"]`)?.focus();
  });
  $('option-search')?.addEventListener('input',renderOptions);
  $('term-search')?.addEventListener('input',renderTerms);
  $('food-search')?.addEventListener('input',event => { browseSearch=event.target.value;sessionValue('search',browseSearch);browseLimit=12;renderBrowse(); });
  $('reset-filters')?.addEventListener('click',resetFilters);
  $('spin-button')?.addEventListener('click',spin);
  $('expand-candidates')?.addEventListener('click',() => {boardExpanded=!boardExpanded;renderCandidateBoard();});
  $('show-more')?.addEventListener('click',() => {browseLimit+=12;renderBrowse();});
  $('clear-history')?.addEventListener('click',() => {setCards(state,'history',[]);persist();renderRecent();});
  document.addEventListener('click',event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.dataset.shareUrl) { shareFood(button); return; }
    if (button.hasAttribute('data-close')) {button.closest('dialog').close();return;}
    if (button.dataset.country) {
      const nextCountry = button.dataset.country;
      switchCountry(nextCountry); return;
    }
    if (button.dataset.option) {toggleOption(button.dataset.option);return;}
    if (button.dataset.term) {toggleTerm(button.dataset.term);return;}
    if (button.dataset.group) {optionGroup=button.dataset.group;renderOptions();return;}
    if (button.dataset.food) {showFood(button.dataset.food,state.savedCards[button.dataset.savedIndex] || state.historyCards[button.dataset.historyIndex]);return;}
    if (button.dataset.save) {toggleSaved(button);return;}
    if (['explore-unknown','draw-explore-unknown'].includes(button.id) && pool.unknown.length && !state.invalidSelectionCount) {
      state.mode='explore'; selectedFood=null; persist(); render();
      if (button.id === 'draw-explore-unknown') $('spin-button').focus();
      return;
    }
    if (['strict-mode','draw-strict-mode'].includes(button.id)) {
      changeFilters({mode:'strict'});
      if (button.id === 'draw-strict-mode') $('draw-explore-unknown').focus();
      return;
    }
  });
  document.addEventListener('change',event => {
    if (event.target.name === 'food-scope') changeFilters({foodScope:event.target.value});
    if (event.target.dataset.optionCheck) toggleOption(event.target.dataset.optionCheck);
    const {observance,review,field}=event.target.dataset;
    if(review && newCondition(review) && state.selectedOptions.includes(review) && ['check','portion','target','lower','start','end','offset','trigger','fatMinimum','proteinMinimum'].includes(field)){
      const prior=state.conditionSettings[review]||{};
      const settings=field==='check' ? {country:state.country,check:event.target.value,trigger:prior.trigger} :
        {...prior,country:state.country,[field]:event.target.value};
      changeFilters({conditionSettings:{...state.conditionSettings,[review]:settings}});
      if(field==='check'||field==='trigger'){
        renderOptions();
        document.querySelector(`[data-review="${review}"][data-field="${field}"]`)?.focus({preventScroll:true});
      }
      return;
    }
    if (RELIGION[observance] && state.selectedOptions.includes(observance) && ['choice','start','end','offset'].includes(field)) {
      const prior=state.observances[observance] || {};
      const item={...prior,country:state.country,[field]:event.target.value};
      changeFilters({observances:{...state.observances,[observance]:item}});
      if (field==='choice') {renderOptions();document.querySelector(`[data-observance="${observance}"][data-field="choice"]`)?.focus();}
      else {
        const panel=event.target.closest('.observance-control');
        const count=panel?.querySelector(':scope > span');
        if (count) count.textContent=name(country())+' · '+pool.eligible.length+' '+(state.language==='ko'?'현재 조건의 추첨 후보':'candidates for all current selections');
      }
      return;
    }
    const pattern = event.target.dataset.mealRule;
    if (pattern && state.selectedOptions.includes(pattern)) {
      changeFilters({mealRules:{...state.mealRules,[pattern]:event.target.value}});
      renderOptions();
      document.querySelector(`[data-meal-rule="${pattern}"]`)?.focus({preventScroll:true});
    }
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
function installCatalog(loaded) {
  data = loaded.data; foodArtById = loaded.art;
  foodById = new Map(data.foods.map(f=>[f.id,f]));
  optionById = new Map(data.options.map(o=>[o.id,o]));
  termById = new Map(data.terms.map(t=>[t.id,t]));
}
async function switchCountry(country) {
  const generation = ++loadGeneration;
  try {
    const loaded = await loadCatalog(country);
    if (generation !== loadGeneration || !$('country-dialog').open) return;
    installCatalog(loaded);
    changeFilters({country,mapCity:country === state.country ? state.mapCity : ''});
    $('country-dialog').close();
  } catch { if (generation === loadGeneration) toast(t('loadError')); }
}
function emptyShelf(raw) {
  data=null; pool=null; dialogCard=null; dialogFood=null;
  $('food-dialog').open && $('food-dialog').close();
  state={...DEFAULT_STATE,...raw,language:raw.language === 'en' ? 'en' : raw.language === 'ko' ? 'ko' : deviceLanguage()};
  for(const [kind,limit] of [['saved',200],['history',30]]) {
    const ids=Array.isArray(raw[kind]) ? raw[kind].filter(id=>typeof id==='string') : [];
    setCards(state,kind,cleanCards(raw[kind+'Cards'],ids,limit));
  }
  translate(); renderSaved(); if ($('recent-list')) renderRecent();
}
async function load(refresh = false) {
  const generation=++loadGeneration;
  $('app-content').hidden=true; $('loading').hidden=false; $('load-error').hidden=true;
  try {
    const navigation = performance.getEntriesByType('navigation')[0]?.type;
    const departure = sessionValue('departure');
    const continued = refresh===true || navigation === 'back_forward' || (navigation === 'navigate' && departure?.destination === location.pathname);
    let raw={}, stored=null;
    try { stored=storage?.getItem(STORAGE_KEY); raw=JSON.parse(stored)||{}; } catch { /* readState handles corrupt persisted selections. */ }
    if (continued && departure?.persisted === stored && departure?.state) raw=departure.state;
    const shelf=$('saved-list') ? 'saved' : $('recent-list') ? 'history' : null;
    const ids=shelf ? (Array.isArray(raw[shelf]) ? raw[shelf].filter(id=>typeof id==='string').slice(0,200) : [])
      : $('explore') && sharedParams.has('food') ? [sharedParams.get('food')] : null;
    if (shelf && !ids.length) emptyShelf(raw);
    else {
      const frozen=ids && (!shelf || cleanCards(raw[shelf+'Cards'],ids,200).every(entry=>entry.country));
      const loaded=await loadCatalog(raw.country,ids,frozen);
      if (generation !== loadGeneration) return;
      installCatalog(loaded);
      if (!continued) {sessionValue('result', null); sessionValue('search', null);}
      restorePage(continued);
      if (dialogFood) {
        dialogFood=foodById.get(dialogFood.id);
        if (!dialogFood && $('food-dialog').open) $('food-dialog').close();
      }
      render();
    }
    if (departure?.destination) sessionValue('departure', {...departure, destination:null});
    $('app-content').hidden=false; $('loading').hidden=true; $('app').setAttribute('aria-busy','false');
  } catch (error) {
    if (generation !== loadGeneration) return;
    $('loading').hidden=true; $('load-error').hidden=false; $('app').setAttribute('aria-busy','false');
    console.error('BiteTrip could not initialize:',error);
  }
}
bindEvents();$('retry').addEventListener('click',()=>load());load();
