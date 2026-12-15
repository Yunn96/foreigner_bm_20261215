import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCard, cardToText } from './card.js';

const card = (state) => buildCard({ restrictions: [], dish: 'any', group: false, ...state });

test('no restriction means no card (spec 3-2)', () => {
  assert.equal(card({}).ready, false);
  assert.equal(card({ restrictions: ['beef'] }).ready, false);
});

test('item lines follow the fixed order, not the selection order (spec 3-1)', () => {
  const items = card({ restrictions: ['pungent', 'egg', 'meat'] }).items.map((i) => i.ko);
  assert.equal(items.length, 3);
  assert.ok(items[0].startsWith('고기:'), items[0]);
  assert.ok(items[1].startsWith('달걀:'), items[1]);
  assert.ok(items[2].startsWith('오신채:'), items[2]);
});

test('item lines name hidden ingredients (spec 3-3)', () => {
  const [meat, seafood, pungent] = card({ restrictions: ['meat', 'seafood', 'pungent'] }).items;
  assert.match(meat.ko, /고기 육수/);
  for (const word of ['멸치 육수', '젓갈', '액젓', '어묵']) assert.match(seafood.ko, new RegExp(word));
  for (const word of ['마늘', '양파', '부추', '달래']) assert.match(pungent.ko, new RegExp(word));
});

test('every item has an English gloss', () => {
  const items = card({ restrictions: ['meat', 'seafood', 'egg', 'dairy', 'pungent'] }).items;
  for (const item of items) assert.ok(item.en.length > 0);
});

test('a card always says sauces and broth count too (spec 3-4)', () => {
  assert.equal(card({ restrictions: ['dairy'] }).hidden.ko, '양념, 소스, 육수에 들어간 것도 먹을 수 없어요.');
});

test('a chosen dish becomes the request, with the right particle (spec 3-5)', () => {
  assert.equal(
    card({ restrictions: ['meat'], dish: 'bibimbap' }).ask.ko,
    '비빔밥을 이 재료 없이 만들어 주실 수 있나요?',
  );
  assert.equal(
    card({ restrictions: ['meat'], dish: 'sundubu' }).ask.ko,
    '순두부찌개를 이 재료 없이 만들어 주실 수 있나요?',
  );
  assert.match(card({ restrictions: ['meat'], dish: 'bibimbap' }).ask.en, /bibimbap/i);
});

test('no dish, or an unknown dish, asks what can be eaten (spec 3-5)', () => {
  const expected = '이 재료 없이 먹을 수 있는 메뉴가 있을까요?';
  assert.equal(card({ restrictions: ['meat'], dish: 'any' }).ask.ko, expected);
  assert.equal(card({ restrictions: ['meat'], dish: 'pizza' }).ask.ko, expected);
});

test('the group sentence appears only when group is on (spec 3-6)', () => {
  assert.equal(
    card({ restrictions: ['meat'], group: true }).group.ko,
    '같이 온 일행은 일반 메뉴를 먹어요. 제 음식만 이렇게 부탁드려요.',
  );
  assert.equal(card({ restrictions: ['meat'], group: false }).group, null);
});

test('cardToText gives the Korean card in reading order', () => {
  const text = cardToText(card({ restrictions: ['egg'], dish: 'gimbap', group: true }));
  assert.equal(
    text,
    [
      '안녕하세요. 저는 아래 재료가 들어간 음식을 먹을 수 없어요.',
      '• 달걀: 계란 프라이, 계란말이, 계란 지단',
      '양념, 소스, 육수에 들어간 것도 먹을 수 없어요.',
      '같이 온 일행은 일반 메뉴를 먹어요. 제 음식만 이렇게 부탁드려요.',
      '김밥을 이 재료 없이 만들어 주실 수 있나요?',
      '어려우면 편하게 말씀해 주세요. 감사합니다!',
    ].join('\n'),
  );
});

test('cardToText has no English and no disclaimer (spec 3-10)', () => {
  const text = cardToText(card({ restrictions: ['meat', 'seafood', 'egg', 'dairy', 'pungent'] }));
  assert.doesNotMatch(text, /[A-Za-z]/);
});

test('cardToText of an empty card is an empty string', () => {
  assert.equal(cardToText(card({})), '');
});
