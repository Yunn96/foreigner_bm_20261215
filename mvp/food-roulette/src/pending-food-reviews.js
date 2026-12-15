// Operational holds authorized on 2026-11-22. These are review gaps, not
// ingredient-conflict findings. The immutable stage-43 ledger stays separate.
export const PENDING_REVIEW_VERSION = 'r43-six-closeout-2026-11-22';
export const PENDING_FOOD_REVIEWS = Object.freeze({
  WP_D785: Object.freeze({
    nameEn: 'Malakhto',
    issueKo: '같은 음식명의 콩 요리와 치즈 요리 설명 사이의 관계가 미확인입니다.',
    issueEn: 'The relationship between the bean and cheese descriptions under this name remains unresolved.',
  }),
  WP_D1237: Object.freeze({
    nameEn: 'Lu Dudey',
    issueKo: 'red pkhali의 의미와 비슷한 이름의 조리형 사이의 관계가 미확인입니다.',
    issueEn: 'The meaning of red pkhali and the relationship between similarly named preparations remain unresolved.',
  }),
  WP_D1248: Object.freeze({
    nameEn: 'Barout del batata',
    issueKo: '양고기와 감자 외에 양념과 조리유의 구체적인 배합이 미확인입니다.',
    issueEn: 'The seasoning and cooking fat remain undocumented beyond lamb and potatoes.',
  }),
  WP_D1251: Object.freeze({
    nameEn: 'Dampokhtak',
    issueKo: '쌀·콩 조리형과 상충하는 고기 재료표 사이의 관계가 미확인입니다.',
    issueEn: 'The relationship between the rice-and-bean preparations and a conflicting meat ingredient list remains unresolved.',
  }),
  WP_D1288: Object.freeze({
    nameEn: 'Emo dokonu',
    issueKo: '쌀 음식이라는 설명 외에 정확한 이름 대응과 상세 배합이 미확인입니다.',
    issueEn: 'The precise name correspondence and detailed recipe remain unresolved beyond a rice-food description.',
  }),
  WP7_AS_130: Object.freeze({
    nameEn: 'Zow shungo',
    issueKo: '남은 채소의 이전 조리 성분과 재가열할 때 쓰는 지방이 미확인입니다.',
    issueEn: 'The earlier preparation of the leftover vegetables and the fat used for reheating remain unresolved.',
  }),
});

export function getPendingFoodReview(foodId) {
  return Object.hasOwn(PENDING_FOOD_REVIEWS, foodId) ? PENDING_FOOD_REVIEWS[foodId] : null;
}
