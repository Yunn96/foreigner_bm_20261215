// Each observation belongs to one published preparation. Read the linked recipe and
// specified version before adding a finding. A missing observation stays unknown.
export const lpChoices = {
  L005: [['곡류와 콩류 제외', 'Exclude grains and legumes', 'noGrainsOrLegumes']],
  L006: [['양고기·물·소금만 허용', 'Only mutton, salt and water', 'muttonSalt'],
         ['식물성 재료 제외, 소금·물 허용', 'No plant ingredients, salt and water allowed', 'noPlantIngredients']],
  L007: [['가게에서 모든 재료를 가열하지 않은 배합', 'No ingredients heated at the preparation kitchen', 'uncookedKitchen']],
  L009: [['지정 시간 내 단백질 하한', 'Protein minimum during my meal window', 'measure:protein:timedMin']],
  L011: [['열량 하한과 상한', 'Energy range', 'measure:energy:range']],
  L013: [['물만 허용하는 금식 구간', 'My water-only fasting interval', 'fastingWindow']],
  L015: [['껍질 제거·삶기·으깨기 허용, 정제곡·첨가유 제외', 'Permit peeling, boiling and mashing without refined grains or added oil', 'peeledBoiled'],
         ['훈연 재료 제외', 'Exclude smoked ingredients', 'noSmokedIngredients']],
  L016: [['쓰는 곡류는 모두 통곡', 'Any grains used must be whole grains', 'wholeGrains']],
  L017: [['첨가유·첨가당 제외, 소금 허용', 'Exclude added oils and sweeteners, allow salt', 'noAddedOilOrSugar']],
  L018: [['커피·직접 넣은 술·유제품 제외', 'Exclude coffee, directly added alcohol and dairy', 'noCoffeeAlcoholDairy']],
  L020: [['씻어내는 설탕도 포함해 조리 중 첨가 감미료 제외', 'Avoid all added sweeteners including sugar used before rinsing', 'noProcessSweeteners']],
  L021: [['가게에서 무가열로 준비, 동물성 제외, 기성 식초·식물유 허용', 'No kitchen heating or animal ingredients; prepared vinegar and plant oils allowed', 'uncookedKitchenPlant']],
  P005: [['술 자체를 넣지 않음, 식초는 허용', 'No directly added alcoholic drinks; vinegar allowed', 'noAddedCookingAlcohol']],
  P006: [['커피·차나무 차·코코아·첨가 카페인 제외', 'Exclude coffee, tea leaves, cocoa and added caffeine', 'noCoffeeTeaCocoaCaffeine']],
  P009: [['매운 고추·고춧가루 제외, 순한 피망 허용', 'No hot chilli peppers or chilli powder; mild bell peppers allowed', 'noHotChilli']],
  P010: [['고수 잎 제외, 씨와 파슬리는 허용', 'Exclude cilantro leaves; coriander seeds and parsley allowed', 'noCilantroLeaves']],
  P011: [['씹히는 큰 건더기 없이 갈아 내고 토핑 생략', 'Blend smooth and omit chunky toppings', 'smoothNoTopping']],
  P012: [['육류·어패류의 살·육수·몸 지방 제외, 달걀·유제품 허용', 'Exclude land and aquatic animal flesh, stock and body fat; eggs and dairy allowed', 'noAnimalFleshStockFat']],
  P014: [['첨가 벤조산나트륨 제외', 'Exclude added sodium benzoate', 'noAddedSodiumBenzoate']],
  P015: [['개인 목록에서 민트와 윈터그린 향료 제외', 'My ingredient list excludes mint and wintergreen flavouring', 'noMintWintergreen']],
  P016: [['카사바 뿌리 제외', 'Exclude cassava root', 'noCassava'],
         ['감자·고구마·카사바 제외, 양파 허용', 'Exclude potato, sweet potato and cassava; onion allowed', 'noPotatoSweetPotatoCassava']],
  P018: [['소뼈·골수·그 육수 제외', 'Exclude cattle bones, marrow and their stock', 'noBovineBonesOrStock'],
         ['돼지·소 유래 고기·뼈·육수 제외, 양고기 허용', 'Exclude pig and cattle meat, bones and stock; mutton allowed', 'noPigOrCattle']]
};
const records = {
  R48_9a7d7af550699780: ['Ingredients and preparation, especially the parboiled garnish, MSG, sugar soak and final cilantro', [],
    ['uncookedKitchen','noAddedMSG','noHotChilli','noChilli','noCilantroLeaves','noCoriander','noProcessSweeteners','noAddedSugar']],
  R48_646a5bddc80dc94c: ['İmam Bayıldı, ingredients and preparation (olive oil, sugar, parsley, onion and garlic)',
    ['noCilantroLeaves','noCoriander'], ['meatSalt','muttonSalt','noPlantIngredients','noAddedOilOrSugar','noAddedSugar']],
  R48_da0a9c30e7ca54e8: ['KFCT 15064, PDF p. 50, pumpkin is boiled in water with salt and coconut milk',
    ['noCoffeeTeaCocoaCaffeine'], ['uncookedKitchen','uncookedKitchenPlant']],
  R48_2a55bd50e07ced3f: ['KFCT 15037, PDF p. 82, white rice, green grams, onion and freshly squeezed coconut milk',
    ['noProcessSweeteners','noPotatoSweetPotatoCassava'], ['paleo','noGrainsOrLegumes','wholeGrains']],
  R48_b4ca68bfd2154d59: ['KFCT 15116, PDF p. 94, rice with cow milk and cow cream',
    ['noAnimalFleshStockFat'], ['noCoffeeAlcoholDairy']],
  R48_b4d1a09105164c7d: ['KFCT, PDF p. 110, sweet potatoes, shelled lablab beans, salt and water',
    ['peeledBoiled','noAddedSodiumBenzoate','noMintWintergreen'], []],
  R48_b0da6e23c7584d98: ['KFCT, PDF p. 112, smoked green bananas', [], ['noSmokedIngredients','fruitWater']],
  R48_4a916650a69c22f3: ['KFCT, PDF p. 114, cassava and pigeon peas boiled with salt and water',
    ['noAddedOilOrSugar','noCoffeeAlcoholDairy'], ['noCassava','noPotatoSweetPotatoCassava']],
  R48_ab153ae9c5df7f7f: ['Chanasan Makh, traditional mutton boiled in salted water without modern optional sides',
    ['noGrainsOrLegumes','noPigOrCattle','muttonSalt','noPlantIngredients'], []],
  R48_f496aab749050308: ['Gazpacho, recipe card and blending steps (green bell pepper, apple cider vinegar choice, no optional garnish)',
    ['uncookedKitchen','uncookedKitchenPlant','noHotChilli','smoothNoTopping','noAddedCookingAlcohol'], ['juiceOnly']],
  KR49_d5a407a63b4171f1: ['Seolleongtang, ox marrow bones, brisket and stock', [],
    ['noAnimalFleshStockFat','noBovineBonesOrStock','noPigOrCattle']],
  KR49_aec43a76e2464dd1: ['Gamjatang, pork spine or neck bones simmered for stock', [], ['noPigOrCattle']],
  G50_83772c9031234df3: ['Moules-frites, white-wine preparation, ingredients and mussels step 3', [], ['noAddedCookingAlcohol','noAlcoholCooking']]
};
// SHA-256 passage hashes bind a decision to the original archived edition and variant.
const editions = {
  "R48_9a7d7af550699780": "7fb5990843d0dee15cfe49ad4754aa20b038a6ea4b2fd147fcd2e34a4fc223ca",
  "R48_646a5bddc80dc94c": "ebf99c30fea1d78d5beb47b96b18cf4df7cd8306b9de80e7afb66995b5bac770",
  "R48_da0a9c30e7ca54e8": "b5ea3a115ddc52226d4dc8e1541a72921069510a154895698db1c67a5d8a41b2",
  "R48_2a55bd50e07ced3f": "373aadfaafa546df0745f9bc6035bab2be816f3569ad146eb68410156e267278",
  "R48_b4ca68bfd2154d59": "7652ad99bcf685d45868fa7295e531bc7b5a8db6dcfe0121170194deb50de76e",
  "R48_b4d1a09105164c7d": "780311aa3d5d7fccc99b37d6fb0508037f90fc5a82822c317c95dac046223081",
  "R48_b0da6e23c7584d98": "44057721e0098d95a322c13d72c3ebb1df97089218e202da8eb4585b358066e4",
  "R48_4a916650a69c22f3": "f88d14913f9101cfbc2de265f93868e58c39cae5cd40c3d2ea1f8ef561a6b4bf",
  "R48_ab153ae9c5df7f7f": "f3323cbfbd98a5af785893cde4b61aaef02b27663e14c342a8ac6d4b4d084aab",
  "R48_f496aab749050308": "76e41579279d1e7b595097a7645fc447e48664836c797ef658358de2e4c3d01f",
  "KR49_d5a407a63b4171f1": "e9a65f0c644320eb1c1e37bbf08a2cbcad09f9ebcda195619d20b99054dd122f",
  "KR49_aec43a76e2464dd1": "4b814de2747f3fc7e117a7978145518de9bf1907eb5b1e57d398af545f635e8d",
  "G50_83772c9031234df3": "e637f147463428dc70ebb2eb2e6fe14e13ea948069f068bb4b622c0e06d667ec"
};
export function lpObservation(recipe, check) {
  const record = records[recipe.id];
  if (!record || recipe.passageHash !== editions[recipe.id]) return null;
  const [locator, matchingChecks, conflictingChecks] = record;
  const verdict = matchingChecks.includes(check) ? 'match' : conflictingChecks.includes(check) ? 'conflict' : null;
  return verdict ? {verdict, locator, url:recipe.url, recipeId:recipe.id} : null;
}
