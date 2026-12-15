import { test } from 'node:test';
import assert from 'node:assert/strict';
import { objectParticle } from './korean.js';

// 명세 3-5: 받침이 있으면 '을', 없으면 '를', 한글 음절로 끝나지 않으면 '을(를)'.
const cases = [
  ['비빔밥', '을'],
  ['냉면', '을'],
  ['순두부찌개', '를'],
  ['떡볶이', '를'],
  ['가', '를'], // 한글 음절 첫 글자(U+AC00), 받침 없음
  ['각', '을'], // 받침 ㄱ
  ['힣', '을'], // 한글 음절 마지막 글자(U+D7A3), 받침 ㅎ
  [String.fromCharCode(0xabff), '을(를)'], // 음절 범위 바로 앞
  [String.fromCharCode(0xd7a4), '을(를)'], // 음절 범위 바로 뒤
  ['ㄱ', '을(를)'], // 자모만 있는 글자
  ['BBQ', '을(를)'],
  ['김밥2', '을(를)'],
  ['', '을(를)'],
];

for (const [word, expected] of cases) {
  test(`objectParticle(${JSON.stringify(word)}) is ${expected}`, () => {
    assert.equal(objectParticle(word), expected);
  });
}
