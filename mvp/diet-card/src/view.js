import { RESTRICTIONS, DISHES, PRESETS, STAFF_PROMPT, STAFF_REPLIES } from './options.js';

// 화면에만 보이고 복사 텍스트에는 들어가지 않는다(명세 3-10).
export const DISCLAIMER =
  'This card helps you ask. It cannot guarantee that your food is free of these ingredients, ' +
  'and ingredients already mixed into sauces or broth often cannot be removed. ' +
  'Not for allergies or medical diets.';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

const checked = (on) => (on ? ' checked' : '');

const pair = ({ ko, en }) =>
  `<span class="ko" lang="ko">${escapeHtml(ko)}</span><span class="en">${escapeHtml(en)}</span>`;

export function renderForm(state) {
  const presets = PRESETS.map(
    (p) => `<button type="button" class="chip" data-action="preset" data-preset="${p.id}">${escapeHtml(p.label)}</button>`,
  ).join('');
  const restrictions = RESTRICTIONS.map(
    (r) => `
      <label class="option">
        <input type="checkbox" name="r" value="${r.id}"${checked(state.restrictions.includes(r.id))}>
        <span><strong>${escapeHtml(r.label)}</strong><small>${escapeHtml(r.hint)}</small></span>
      </label>`,
  ).join('');
  const dishes = DISHES.map(
    (d) => `
      <label class="option">
        <input type="radio" name="d" value="${d.id}"${checked(state.dish === d.id)}>
        <span>${escapeHtml(d.label)}${d.ko ? ` <span class="ko-name" lang="ko">${escapeHtml(d.ko)}</span>` : ''}</span>
      </label>`,
  ).join('');

  return `
    <fieldset>
      <legend>1. What can't you eat?</legend>
      <div class="chips"><span>Quick pick</span>${presets}</div>
      ${restrictions}
    </fieldset>
    <fieldset>
      <legend>2. What would you like to eat?</legend>
      ${dishes}
    </fieldset>
    <fieldset>
      <legend>3. Who are you eating with?</legend>
      <label class="option">
        <input type="checkbox" name="g" value="1"${checked(state.group)}>
        <span><strong>My friends eat everything</strong><small>Tells staff only your food needs changes</small></span>
      </label>
    </fieldset>`;
}

export function renderCard(card) {
  if (!card.ready) {
    return `<p class="empty">Choose at least one thing you can't eat to make your card.</p>`;
  }
  const items = card.items.map((item) => `<li>${pair(item)}</li>`).join('');
  const replies = STAFF_REPLIES.map((reply) => `<li>${pair(reply)}</li>`).join('');
  const line = (cls, text) => (text ? `<p class="line ${cls}">${pair(text)}</p>` : '');

  return `
    <article class="card">
      <button type="button" class="exit" data-action="exit-staff">Done</button>
      ${line('intro', card.intro)}
      <ul class="items">${items}</ul>
      ${line('hidden', card.hidden)}
      ${line('group', card.group)}
      ${line('ask', card.ask)}
      ${line('closing', card.closing)}
      <section class="replies">
        ${line('prompt', STAFF_PROMPT)}
        <ol>${replies}</ol>
      </section>
    </article>
    <div class="actions">
      <button type="button" class="primary" data-action="staff">Show to staff</button>
      <button type="button" data-action="copy">Copy Korean text</button>
    </div>
    <p class="note">${escapeHtml(DISCLAIMER)}</p>`;
}
