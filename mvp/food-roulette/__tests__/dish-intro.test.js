import assert from 'node:assert/strict';
import test from 'node:test';
import { dishIntroduction } from '../src/dish-intro.js';

test('Kong-guksu introduces the dish in both languages without promising a dietary match', () => {
  const food = { id: 'WP_D005' };
  assert.match(dishIntroduction(food, 'ko'), /콩.*차가운 국물/);
  assert.match(dishIntroduction(food, 'en'), /chilled broth/);
});

test('an unfamiliar dish uses its own active ingredients and excludes optional or ambiguous alternatives', () => {
  const food = {categories: ['soup'], ingredientDetails: {assertions: [
    {nameKo: '양파', nameEn: 'onion', presence: 'core'},
    {nameKo: '닭고기', presence: 'core', displayActive: false},
    {nameKo: '소고기', presence: 'optional'},
    {nameKo: '버섯', presence: 'typical', choiceGroupId: 'alt'},
  ]}};
  assert.match(dishIntroduction(food, 'ko'), /양파/);
  assert.doesNotMatch(dishIntroduction(food, 'ko'), /닭고기|소고기|버섯/);
  assert.match(dishIntroduction(food, 'en'), /soup/);
  assert.equal(dishIntroduction({}, 'ko'), '');
});

test('a recipe-specific ingredient is presented as one possible version', () => {
  const food = {categories: ['soup'], ingredients: [{nameKo: '버섯', nameEn: 'mushrooms', presence: 'variant_only'}]};
  assert.match(dishIntroduction(food, 'ko'), /버섯을 넣어 만들기도 해요/);
  assert.match(dishIntroduction(food, 'en'), /Some versions.*mushrooms/);
});

test('a saved dish keeps its own dining context after the visitor changes country', () => {
  const food = {availableCountries: ['JP'], everydayCountries: ['JP'], diningReviews: {JP: {include: true}}};
  assert.match(dishIntroduction(food, 'ko', undefined, 'KR'), /일본에서/);
  assert.match(dishIntroduction(food, 'en', undefined, 'KR'), /Japan/);
});
