import { dishStories } from './dish-stories.js';

// Prefer a specific dish form to broad tags like "main" and "grain".
const forms = [
  ['porridge', '죽', 'porridge'], ['dumpling dumplings', '만두 요리', 'dumpling dish'],
  ['sandwich', '샌드위치', 'sandwich'], ['hotpot', '전골', 'hot pot'],
  ['soup', '국물 요리', 'soup'], ['stew', '스튜', 'stew'], ['curry', '커리', 'curry'],
  ['pancake', '부침 요리', 'pancake'], ['flatbread', '납작빵', 'flatbread'],
  ['pasta', '파스타', 'pasta dish'], ['noodle noodles', '면 요리', 'noodle dish'],
  ['skewer skewers', '꼬치 요리', 'skewer'], ['stir_fry stir_fried', '볶음 요리', 'stir-fry'],
  ['grilled', '구이', 'grilled dish'], ['salad', '샐러드', 'salad'],
  ['meatballs', '고기 완자', 'meatball dish'], ['pie', '파이', 'pie'], ['cake', '케이크', 'cake'],
  ['pudding', '푸딩', 'pudding'], ['bread', '빵', 'bread'], ['pastry', '페이스트리', 'pastry'],
  ['dip', '찍어 먹는 소스', 'dip'], ['dessert', '후식', 'dessert'], ['rice', '밥 요리', 'rice dish'],
  ['seafood', '해산물 요리', 'seafood dish'], ['snack', '간식', 'snack'],
].map(([tags, ko, en]) => ({ tags: tags.split(' '), ko, en }));

function endsInConsonant(text) {
  return /[가-힣]$/.test(text) && (text.charCodeAt(text.length - 1) - 0xac00) % 28 !== 0;
}

function ingredientNames(food, language, terms, presences, limit) {
  const rows = food.ingredientDetails?.assertions ?? food.ingredients ?? [];
  const names = new Set();
  for (const presence of presences) {
    for (const row of rows) {
      if (row.presence !== presence || row.displayActive === false || row.choiceGroupId || row.unresolvedAlternatives) continue;
      const term = terms?.get(row.termId);
      const label = language === 'ko'
        ? [row.nameKo, row.displayNameKo, term?.nameKo].find(value => /[가-힣]/.test(value || ''))
        : row.nameEn || term?.nameEn;
      if (!label || label.length > 48 || (language === 'ko' && !/[가-힣]/.test(label))) continue;
      if (/미상|미지정|미명시|미확인|불명|중 선택|여부|또는|unspecified|unknown|\bor\b|\//i.test(label)) continue;
      if (/^(물|소금|기름|water|salt|oil)$/i.test(label)) continue;
      names.add(label);
      if (names.size === limit) return [...names];
    }
  }
  return [...names];
}

// A number of entries have only a broad category but give a preparation in the
// translated food name. Use it for the dish form, never for dietary screening.
const namedForms = [
  [/샌드위치|sandwich/i, '샌드위치', 'sandwich'],
  [/납작빵|flatbread/i, '납작빵', 'flatbread'],
  [/수프|국물 요리|국수탕|\bsoup\b/i, '국물 요리', 'soup'],
  [/만두|dumplings?/i, '만두 요리', 'dumpling dish'],
  [/스튜|\bstew\b/i, '스튜', 'stew'],
  [/커리|카레|\bcurry\b/i, '커리', 'curry'],
  [/국수|우동|noodles?|\budon\b/i, '면 요리', 'noodle dish'],
  [/꼬치|skewers?/i, '꼬치 요리', 'skewer dish'],
  [/죽$|\bporridge\b/i, '죽', 'porridge'],
  [/고기밥|볶음밥|덮밥|\brice dish\b/i, '밥 요리', 'rice dish'],
  [/볶음|stir.fry/i, '볶음 요리', 'stir-fry'],
  [/찜$|steamed dish/i, '찜 요리', 'steamed dish'],
  [/샐러드|\bsalad\b/i, '샐러드', 'salad'],
  [/파이$|\bpie\b/i, '파이', 'pie'],
  [/조림|braised dish/i, '조림 요리', 'braised dish'],
  [/구이$|roast meat/i, '구이', 'grilled or roasted dish'],
];

function glossKo(food) {
  const label = food.nameKo || '';
  const gloss = label.split(/\s+·\s+/)[1] || label.match(/\(([^()]*)\)$/)?.[1];
  if (!gloss || gloss.length > 65 || /미확인|불명|미상|조리형|배합|기록|미정/.test(gloss)) return '';
  return /(?:찜|국수|볶음|스튜|커리|죽|국|빵|구이|만두|전골|수프|요리|샐러드|밥|조림|수육|고기|미트볼|소시지|파이|튀김|케이크|수프|면|샌드위치|생선|스테이크)$/.test(gloss.trim()) ? gloss.trim() : '';
}

export function dishIntroduction(food, language, terms, countryCode) {
  const story = dishStories[food.id];
  if (story) return story[language === 'ko' ? 0 : 1];

  const tag = forms.find(item => item.tags.some(tag => food.categories?.includes(tag)));
  const named = namedForms.find(([pattern]) => pattern.test(food.nameKo || '') || pattern.test(food.nameEn || ''));
  const kindKo = named?.[1] || tag?.ko;
  const kindEn = named?.[2] || tag?.en;
  const ingredients = ingredientNames(food, language, terms, ['core', 'typical'], 2);
  const variant = ingredients.length ? '' : ingredientNames(food, language, terms, ['variant_only'], 1)[0];
  const contextCountry = food.availableCountries?.includes(countryCode) ? countryCode : food.everydayCountries?.[0];
  const review = food.diningReviews?.[contextCountry] || food.mealReviews?.[contextCountry];
  if (language === 'ko') {
    const gloss = glossKo(food);
    const [first, second] = ingredients;
    const list = second ? first + (endsInConsonant(first) ? '과 ' : '와 ') + second : first;
    const noun = gloss || kindKo;
    const identity = noun ? noun + (endsInConsonant(noun) ? '이에요.' : '예요.') : '';
    if (gloss) return identity;
    if (list) return list + (endsInConsonant(list) ? '을' : '를') + ' 넣어 만드는 ' + (identity || '요리예요.');
    if (variant) return (identity ? identity + ' ' : '') + variant + (endsInConsonant(variant) ? '을' : '를') + ' 넣어 만들기도 해요.';
    if (identity) return identity;
    if (review?.include) return new Intl.DisplayNames('ko', { type: 'region' }).of(contextCountry) + '에서 점심이나 저녁 한 끼로 즐기는 메뉴예요.';
    return '';
  }
  if (ingredients.length) return 'Some cooks make this ' + (kindEn || 'dish') + ' with ' + ingredients.join(' and ') + '.';
  if (variant) return 'Some versions of this ' + (kindEn || 'dish') + ' include ' + variant + '.';
  if (kindEn) return (['bread', 'porridge'].includes(kindEn) ? 'It’s a kind of ' : 'It’s a ') + kindEn + '.';
  if (review?.include) return 'People in ' + new Intl.DisplayNames('en', { type: 'region' }).of(contextCountry) + ' enjoy this for lunch or dinner.';
  return '';
}
