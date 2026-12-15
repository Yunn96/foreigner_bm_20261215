import { RESTRICTIONS, DISHES } from './options.js';
import { normalizeState } from './state.js';
import { objectParticle } from './korean.js';

const INTRO = {
  ko: '안녕하세요. 저는 아래 재료가 들어간 음식을 먹을 수 없어요.',
  en: "Hello. I can't eat food that contains the ingredients below.",
};
const HIDDEN = {
  ko: '양념, 소스, 육수에 들어간 것도 먹을 수 없어요.',
  en: 'This includes anything in seasonings, sauces, and broth.',
};
const GROUP = {
  ko: '같이 온 일행은 일반 메뉴를 먹어요. 제 음식만 이렇게 부탁드려요.',
  en: 'My friends will eat the regular menu. Only my food needs this.',
};
const ASK_ANY = {
  ko: '이 재료 없이 먹을 수 있는 메뉴가 있을까요?',
  en: 'Is there anything on the menu I can eat without these ingredients?',
};
const CLOSING = {
  ko: '어려우면 편하게 말씀해 주세요. 감사합니다!',
  en: "If it's difficult, please just let me know. Thank you!",
};

function askFor(dishId) {
  const dish = DISHES.find((d) => d.id === dishId);
  if (!dish?.ko) return ASK_ANY;
  return {
    ko: `${dish.ko}${objectParticle(dish.ko)} 이 재료 없이 만들어 주실 수 있나요?`,
    en: `Could you make ${dish.en} without these ingredients?`,
  };
}

// 카드 내용. 각 줄은 { ko, en }. 조건이 없으면 { ready: false }.
export function buildCard(state) {
  const { restrictions, dish, group } = normalizeState(state);
  if (restrictions.length === 0) return { ready: false };
  return {
    ready: true,
    intro: INTRO,
    items: RESTRICTIONS.filter((r) => restrictions.includes(r.id)).map(({ ko, en }) => ({ ko, en })),
    hidden: HIDDEN,
    group: group ? GROUP : null,
    ask: askFor(dish),
    closing: CLOSING,
  };
}

// 복사용 한국어 텍스트. 영어 대역과 화면의 주의 문구는 넣지 않는다.
export function cardToText(card) {
  if (!card.ready) return '';
  return [
    card.intro.ko,
    ...card.items.map((item) => `• ${item.ko}`),
    card.hidden.ko,
    card.group?.ko,
    card.ask.ko,
    card.closing.ko,
  ]
    .filter(Boolean)
    .join('\n');
}
