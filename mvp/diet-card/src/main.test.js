import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mount } from './main.js';

// 브라우저 경계(document, window)만 가짜로 둔다. 상태·카드·HTML은 실제 모듈을 쓴다.
function setup({ search = '', clipboard } = {}) {
  const el = () => {
    const handlers = {};
    return { innerHTML: '', handlers, addEventListener: (type, fn) => { handlers[type] = fn; } };
  };
  const form = el();
  const card = el();
  const docHandlers = {};
  const classes = new Set();
  const urls = [];
  let entries = [];

  const doc = {
    getElementById: (id) => ({ 'diet-form': form, card })[id] ?? null,
    addEventListener: (type, fn) => { docHandlers[type] = fn; },
    body: { classList: { add: (c) => classes.add(c), remove: (c) => classes.delete(c) } },
  };
  const win = {
    location: { search, pathname: '/diet-card/' },
    history: { replaceState: (_state, _title, url) => urls.push(url) },
    navigator: { clipboard },
    FormData: class {
      constructor(target) { assert.equal(target, form); }
      [Symbol.iterator]() { return entries[Symbol.iterator](); }
    },
  };
  mount({ doc, win });

  const button = (dataset) => ({ dataset, textContent: '' });
  const click = (target) => docHandlers.click({ target: { closest: () => target } });
  const change = (next) => { entries = next; form.handlers.change(); };
  return { form, card, urls, classes, button, click, change };
}

test('renders the form and card from the URL on load', () => {
  const { form, card, urls } = setup({ search: '?r=egg&d=gimbap' });
  assert.match(form.innerHTML, /value="egg"[^>]*checked/);
  assert.match(card.innerHTML, /김밥을 이 재료 없이/);
  assert.equal(urls.at(-1), '?r=egg&d=gimbap');
});

test('cleans invalid values out of the URL on load', () => {
  const { urls } = setup({ search: '?r=beef,meat&d=pizza' });
  assert.equal(urls.at(-1), '?r=meat');
});

test('shows the empty message when nothing is chosen', () => {
  const { card, urls } = setup();
  assert.match(card.innerHTML, /Choose at least one/);
  assert.equal(urls.at(-1), '/diet-card/');
});

test('a form change updates the card and the URL', () => {
  const { card, urls, change } = setup();
  change([['r', 'meat'], ['d', 'any']]);
  assert.match(card.innerHTML, /고기: 소고기/);
  assert.equal(urls.at(-1), '?r=meat');
});

test('a preset click updates the checkboxes, card and URL', async () => {
  const { form, urls, click, button } = setup({ search: '?r=pungent' });
  await click(button({ action: 'preset', preset: 'vegan' }));
  for (const id of ['meat', 'seafood', 'egg', 'dairy', 'pungent']) {
    assert.match(form.innerHTML, new RegExp(`value="${id}"[^>]*checked`), id);
  }
  assert.equal(urls.at(-1), '?r=meat,seafood,egg,dairy,pungent');
});

test('copy puts the Korean card text on the clipboard', async () => {
  const copied = [];
  const { click, button } = setup({
    search: '?r=meat',
    clipboard: { writeText: async (text) => { copied.push(text); } },
  });
  const copyButton = button({ action: 'copy' });
  await click(copyButton);
  assert.equal(copied.length, 1);
  assert.ok(copied[0].startsWith('안녕하세요.'));
  assert.match(copied[0], /• 고기: 소고기/);
  assert.equal(copyButton.textContent, 'Copied!');
});

test('copy reports failure when the clipboard is missing or refuses', async () => {
  for (const clipboard of [undefined, { writeText: async () => { throw new Error('denied'); } }]) {
    const { click, button } = setup({ search: '?r=meat', clipboard });
    const copyButton = button({ action: 'copy' });
    await click(copyButton);
    assert.match(copyButton.textContent, /Copy failed/);
  }
});

test('staff mode turns on and off with the body class', async () => {
  const { classes, click, button } = setup({ search: '?r=meat' });
  await click(button({ action: 'staff' }));
  assert.ok(classes.has('staff-mode'));
  await click(button({ action: 'exit-staff' }));
  assert.ok(!classes.has('staff-mode'));
});

test('clicks outside an action do nothing', async () => {
  const { card, click } = setup({ search: '?r=meat' });
  const before = card.innerHTML;
  await click(null);
  assert.equal(card.innerHTML, before);
});
