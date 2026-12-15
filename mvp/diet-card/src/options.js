// 카드에 쓰는 조건·메뉴·답 데이터. 배열 순서가 화면과 카드의 순서다.
// ko 문구는 숨은 재료(육수·젓갈·양념 속 재료)까지 적는다. 알레르기·할랄은 범위 밖이다(specs/diet-card.md 2절).

export const RESTRICTIONS = [
  {
    id: 'meat',
    label: 'No meat',
    hint: 'Beef, pork, chicken, ham, meat broth',
    ko: '고기: 소고기, 돼지고기, 닭고기, 햄·소시지, 고기 육수',
    en: 'Meat: beef, pork, chicken, ham/sausage, meat broth',
  },
  {
    id: 'seafood',
    label: 'No fish or seafood',
    hint: 'Also anchovy broth, salted seafood, fish sauce, fish cake',
    ko: '해산물: 생선, 새우, 오징어, 조개, 어묵·맛살, 멸치 육수, 젓갈, 액젓',
    en: 'Seafood: fish, shrimp, squid, clams, fish cake/imitation crab, anchovy broth, salted seafood (jeotgal), fish sauce',
  },
  {
    id: 'egg',
    label: 'No eggs',
    hint: 'Fried egg, rolled omelette, egg garnish',
    ko: '달걀: 계란 프라이, 계란말이, 계란 지단',
    en: 'Eggs: fried egg, rolled omelette, egg garnish',
  },
  {
    id: 'dairy',
    label: 'No dairy',
    hint: 'Milk, butter, cheese',
    ko: '유제품: 우유, 버터, 치즈',
    en: 'Dairy: milk, butter, cheese',
  },
  {
    id: 'pungent',
    label: 'No five pungent vegetables (五辛)',
    hint: 'Garlic, green onion, onion, garlic chives, wild chives',
    ko: '오신채: 마늘, 파(대파·쪽파), 양파, 부추, 달래',
    en: 'Five pungent vegetables: garlic, green onion/scallion, onion, garlic chives, wild chives',
  },
];

export const PRESETS = [
  { id: 'vegan', label: 'Vegan', restrictions: ['meat', 'seafood', 'egg', 'dairy'] },
  { id: 'vegetarian', label: 'Vegetarian (eggs & dairy OK)', restrictions: ['meat', 'seafood'] },
];

export const DEFAULT_DISH = 'any';

export const DISHES = [
  { id: 'any', label: 'Not sure — ask what I can eat', ko: null, en: null },
  { id: 'bibimbap', label: 'Bibimbap (mixed rice bowl)', ko: '비빔밥', en: 'bibimbap' },
  { id: 'gimbap', label: 'Gimbap (seaweed rice roll)', ko: '김밥', en: 'gimbap' },
  { id: 'sundubu', label: 'Sundubu-jjigae (soft tofu stew)', ko: '순두부찌개', en: 'sundubu-jjigae' },
  { id: 'doenjang', label: 'Doenjang-jjigae (soybean paste stew)', ko: '된장찌개', en: 'doenjang-jjigae' },
  { id: 'kalguksu', label: 'Kalguksu (noodle soup)', ko: '칼국수', en: 'kalguksu' },
  { id: 'naengmyeon', label: 'Naengmyeon (cold noodles)', ko: '냉면', en: 'naengmyeon' },
  { id: 'japchae', label: 'Japchae (glass noodles)', ko: '잡채', en: 'japchae' },
  { id: 'tteokbokki', label: 'Tteokbokki (spicy rice cakes)', ko: '떡볶이', en: 'tteokbokki' },
];

export const STAFF_PROMPT = {
  ko: '직원분께: 아래에서 답을 가리켜 주세요.',
  en: 'For staff: please point to an answer below.',
};

export const STAFF_REPLIES = [
  { id: 'yes', ko: '네, 가능해요.', en: 'Yes, we can do that.' },
  { id: 'partial', ko: '일부 재료는 뺄 수 없어요.', en: "Some ingredients can't be removed." },
  { id: 'other', ko: '다른 메뉴는 가능해요.', en: 'A different dish is possible.' },
  { id: 'no', ko: '죄송하지만 어려워요.', en: "Sorry, we can't." },
];
