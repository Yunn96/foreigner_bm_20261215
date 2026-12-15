import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, renderForm, renderCard, DISCLAIMER } from './view.js';
import { buildCard } from './card.js';

const count = (html, needle) => html.split(needle).length - 1;
// 속성 순서와 무관하게 해당 input 태그 하나를 꺼낸다.
const inputTag = (html, name, value) =>
  html.match(new RegExp(`<input[^>]*name="${name}"[^>]*value="${value}"[^>]*>`))?.[0] ?? '';

test('escapeHtml escapes the five HTML-sensitive characters', () => {
  assert.equal(escapeHtml(`&<>"'`), '&amp;&lt;&gt;&quot;&#39;');
  assert.equal(escapeHtml('비빔밥'), '비빔밥');
});

test('renderForm has one checkbox per restriction and marks the selected ones', () => {
  const html = renderForm({ restrictions: ['egg', 'pungent'], dish: 'any', group: false });
  assert.equal(count(html, 'name="r"'), 5);
  assert.match(inputTag(html, 'r', 'egg'), /checked/);
  assert.match(inputTag(html, 'r', 'pungent'), /checked/);
  assert.doesNotMatch(inputTag(html, 'r', 'meat'), /checked/);
});

test('renderForm checks exactly the chosen dish', () => {
  const html = renderForm({ restrictions: [], dish: 'gimbap', group: false });
  assert.match(inputTag(html, 'd', 'gimbap'), /checked/);
  assert.doesNotMatch(inputTag(html, 'd', 'any'), /checked/);
});

test('renderForm reflects the group toggle', () => {
  const on = renderForm({ restrictions: [], dish: 'any', group: true });
  const off = renderForm({ restrictions: [], dish: 'any', group: false });
  assert.match(inputTag(on, 'g', '1'), /checked/);
  assert.doesNotMatch(inputTag(off, 'g', '1'), /checked/);
});

test('renderForm offers the Vegan and Vegetarian quick picks', () => {
  const html = renderForm({ restrictions: [], dish: 'any', group: false });
  assert.match(html, /data-action="preset"[^>]*data-preset="vegan"/);
  assert.match(html, /data-action="preset"[^>]*data-preset="vegetarian"/);
});

test('renderCard asks to choose when there is no card yet (spec 3-2)', () => {
  const html = renderCard(buildCard({ restrictions: [], dish: 'any', group: false }));
  assert.match(html, /Choose at least one/);
  assert.doesNotMatch(html, /data-action="copy"/);
});

test('renderCard shows Korean, English, staff answers and actions', () => {
  const html = renderCard(buildCard({ restrictions: ['meat'], dish: 'bibimbap', group: true }));
  assert.match(html, /고기: 소고기/);
  assert.match(html, /비빔밥을 이 재료 없이/);
  assert.match(html, /같이 온 일행은/);
  assert.match(html, /bibimbap/i);
  for (const ko of ['직원분께', '네, 가능해요.', '일부 재료는 뺄 수 없어요.', '다른 메뉴는 가능해요.', '죄송하지만 어려워요.']) {
    assert.match(html, new RegExp(ko));
  }
  for (const action of ['copy', 'staff', 'exit-staff']) {
    assert.match(html, new RegExp(`data-action="${action}"`));
  }
});

test('renderCard shows the disclaimer on screen (spec 3-10)', () => {
  assert.match(DISCLAIMER, /Not for allergies/);
  const html = renderCard(buildCard({ restrictions: ['meat'], dish: 'any', group: false }));
  assert.ok(html.includes(DISCLAIMER));
});

test('renderCard escapes card text', () => {
  const line = { ko: '<b>x</b>', en: '"y"' };
  const html = renderCard({ ready: true, intro: line, items: [line], hidden: line, group: null, ask: line, closing: line });
  assert.doesNotMatch(html, /<b>x<\/b>/);
  assert.match(html, /&lt;b&gt;x&lt;\/b&gt;/);
});
