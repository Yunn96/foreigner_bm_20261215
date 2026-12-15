// Night Dining UI layer for BiteTrip.
// app.js still renders every data-driven part (pool, draw, result, evidence) and emits a
// `bitetrip:view` snapshot after each render. This module only turns that snapshot into
// the summary, live counts, the mobile condition sheet and the sticky draw bar, so it never
// decides which food is eligible and never holds counts of its own.

export const TEXT = {
  ko: {
    kicker: '오늘의 여행 한 끼', title: '오늘의 한 입.', menuScope: '어떤 메뉴에서 뽑을까요?',
    everyday: '현지인의 한 끼', all: '전체 음식', everydayHint: '점심·저녁으로 즐기거나 지역을 대표하는 식사', allHint: '간식·후식·곁들임까지 포함',
    conditions: '식이조건과 재료', editConditions: '조건 편집', addConditions: '식이조건 추가', noConditions: '식이조건 없음',
    close: '닫기', sheetTitle: '식이조건과 재료', adjust: '조건 바꾸기', recentNav: '최근 추첨',
    changeCountry: '나라 변경', emptyRecent: '아직 뽑은 음식이 없어요.',
    candidateLabel: '지금 조건으로 뽑을 수 있는 후보', unit: '개', drawFrom: '이 조건으로 뽑기', explore: '미확인 후보 살펴보기',
    resultLabel: '오늘의 결과', unverified: '확인 필요 · 재료를 직접 확인하세요', recipeMatch: '선택한 조건을 충족한 조리법',
    live: count => `후보 ${count}개`, noDraw: '추첨 불가',
  },
  en: {
    kicker: 'A GOOD EVENING STARTS HERE', title: "Tonight's discovery.", menuScope: 'Which menu should we draw from?',
    everyday: 'Local meals', all: 'All foods', everydayHint: 'Lunches, dinners and regional signature meals', allHint: 'Also snacks, desserts and sides',
    conditions: 'Diet & ingredients', editConditions: 'Edit filters', addConditions: 'Add dietary needs', noConditions: 'No dietary filters',
    close: 'Close', sheetTitle: 'Diet & ingredients', adjust: 'Change filters', recentNav: 'Recent picks',
    changeCountry: 'Change country', emptyRecent: 'Your picks will appear here after your first draw.',
    candidateLabel: 'Candidates you can draw now', unit: '', drawFrom: 'Draw with these filters', explore: 'Explore unverified foods',
    resultLabel: "Tonight's pick", unverified: 'Needs checking · verify the ingredients', recipeMatch: 'Recipe documented for your selections',
    live: count => `${count} candidate${count === 1 ? '' : 's'}`, noDraw: 'cannot draw',
  },
};

const dictionary = view => TEXT[view?.language] || TEXT.ko;
const ko = view => view?.language !== 'en';
const num = (view, value) => Number(value ?? 0).toLocaleString(ko(view) ? 'ko-KR' : 'en-US');
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export function scopeCounts(view) {
  const { everyday, total } = view.country || {};
  return { everyday: everyday == null ? '' : String(everyday), all: total == null ? '' : String(total) };
}

/** Country collection vs. the candidates the current scope and filters can actually draw. */
export function statsModel(view) {
  const t = dictionary(view), c = view.country, k = view.counts;
  const collection = ko(view)
    ? `수록 음식 ${num(view, c.total)}개${c.everyday == null ? '' : ` · 현지인의 한 끼 ${num(view, c.everyday)}개`}`
    : `${num(view, c.total)} foods recorded${c.everyday == null ? '' : ` · ${num(view, c.everyday)} local meals`}`;
  const scope = view.foodScope === 'all' ? t.all : t.everyday;
  let detail;
  if (!view.filtered) detail = ko(view) ? `${scope} · 식이조건 없음` : `${scope} · no dietary filter`;
  else if (view.exploring) detail = ko(view) ? `확정 ${num(view, k.eligible)}개 · 확인 필요 ${num(view, k.unknown)}개` : `${num(view, k.eligible)} confirmed · ${num(view, k.unknown)} need checking`;
  else {
    detail = ko(view) ? `조건 충족 조리법 확정 ${num(view, k.eligible)}개` : `${num(view, k.eligible)} documented recipe matches`;
    if (k.unknown) detail += ko(view) ? ` · 미확인 ${num(view, k.unknown)}개는 추첨 제외` : ` · ${num(view, k.unknown)} unverified not drawn`;
  }
  if (k.draw != null && k.draw < k.visible) detail += ko(view) ? ` · 다음 추첨 ${num(view, k.draw)}개(직전 음식 제외)` : ` · next draw ${num(view, k.draw)} (last pick sits out)`;
  return { place: `${c.flag} ${c.name}`, collection, label: t.candidateLabel, count: k.visible, unit: t.unit, detail };
}

/** What the mobile summary bar shows: scope plus every removable condition. */
export function summaryModel(view) {
  const t = dictionary(view);
  return {
    scope: view.foodScope === 'all' ? t.all : t.everyday,
    items: (view.selections || []).map(item => ({
      ...item,
      attr: item.kind === 'term' ? 'data-term' : 'data-option',
      label: item.kind === 'term' ? (ko(view) ? `${item.label} 제외` : `No ${item.label}`) : item.label,
    })),
    empty: t.noConditions,
  };
}

/** Mirror of the main draw button for the sheet footer and the sticky bar. */
export function drawModel(view) {
  const t = dictionary(view);
  return {
    disabled: !!view.spin?.disabled || !!view.spinning,
    count: t.live(view.counts.visible ?? 0),
    label: view.spin?.label || t.drawFrom,
    reason: view.spin?.disabled && !view.spinning ? view.spin.note || '' : '',
    canExplore: !!view.canExplore,
    configure: view.spin?.configure || '',
  };
}

export function stageChip(view) {
  const r = view.result;
  if (!r || view.spinning) return null;
  const t = dictionary(view);
  if (view.filtered && r.status === 'unknown') return { tone: 'unknown', text: t.unverified };
  if (view.filtered && r.recipe && r.status === 'pass') {
    const names = summaryModel(view).items.map(item => item.label);
    if (!names.length) return { tone: 'pass', text: t.recipeMatch };
    return { tone: 'pass', text: ko(view) ? `${names.join(' · ')} 충족 조리법` : `Recipe meets: ${names.join(' · ')}` };
  }
  return null;
}

/** Illustrations are drawn per food, not per recipe (e.g. sushi art vs. a cucumber roll match). */
export function artNote(view) {
  if (!view.filtered || !view.result?.recipe) return null;
  return ko(view)
    ? '그림은 이 음식의 대표 모습이에요. 조건을 충족한 조리법은 아래와 같고, 그림과 재료가 다를 수 있어요.'
    : 'The illustration shows this dish in general. The recipe that meets your filters is below and may look different.';
}

export function filterKey(view) {
  return JSON.stringify([view.country?.code, view.foodScope, view.mode, (view.selections || []).map(item => `${item.kind}:${item.id}`)]);
}

function init() {
  const $ = id => document.getElementById(id);
  const mobile = window.matchMedia('(max-width: 759px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = null, lastKey = null, sheetOpener = null;
  const activeLink = document.querySelector('.nav-links [aria-current="page"]');

  function updateTitle() {
    const label = activeLink.querySelector('[data-i18n]') || activeLink;
    document.title = label.textContent + ' · BiteTrip';
  }

  const sheetOpen = () => document.body.classList.contains('sheet-open');
  function openSheet(opener = document.activeElement) {
    if (!mobile.matches) return;
    sheetOpener = opener;
    const sheet = $('more-filters');
    document.body.classList.add('sheet-open');
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-labelledby', 'sheet-title');
    $('open-conditions')?.setAttribute('aria-expanded', 'true');
    $('sheet-title')?.focus({ preventScroll: true });
  }
  function closeSheet() {
    if (!sheetOpen()) return;
    const sheet = $('more-filters');
    document.body.classList.remove('sheet-open');
    sheet.removeAttribute('role'); sheet.removeAttribute('aria-modal'); sheet.removeAttribute('aria-labelledby');
    $('open-conditions')?.setAttribute('aria-expanded', 'false');
    if (sheetOpener?.isConnected) sheetOpener.focus({ preventScroll: true });
  }
  function adjust() {
    if (mobile.matches) { openSheet(); return; }
    const panel = document.querySelector('.filter-card');
    panel.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
    panel.classList.remove('is-highlighted'); void panel.offsetWidth; panel.classList.add('is-highlighted');
    (document.querySelector('#common-options [aria-pressed="true"]') || document.querySelector('#common-options button'))?.focus({ preventScroll: true });
  }

  function barMarkup(view, id) {
    const m = drawModel(view);
    const explore = (m.disabled && m.canExplore && !view.spinning
      ? `<button type="button" class="night-bar-explore" data-night-action="explore">${esc(dictionary(view).explore)}</button>` : '') +
      (m.configure && !view.spinning ? `<button type="button" class="night-bar-explore" data-night-action="configure">${esc(m.configure)}</button>` : '');
    return `<div class="night-bar-copy"><strong id="${id}-count">${esc(m.count)}</strong>${m.reason ? `<span class="night-bar-reason">${esc(m.reason)}</span>` : ''}${explore}</div>` +
      `<button type="button" class="night-bar-draw" data-night-action="draw" ${m.disabled ? 'disabled' : ''} aria-describedby="${id}-count">${esc(m.label)}</button>`;
  }

  function translatePage(view) {
    const t = dictionary(view);
    document.querySelectorAll('[data-night]').forEach(el => { el.textContent = t[el.dataset.night] ?? el.textContent; });
    document.querySelectorAll('[data-night-label]').forEach(el => el.setAttribute('aria-label', t[el.dataset.nightLabel] ?? ''));
    updateTitle();
  }
  document.addEventListener('bitetrip:language', event => translatePage(event.detail));

  function paint(view) {
    const t = dictionary(view);
    document.body.dataset.mode = view.mode;
    document.body.classList.toggle('has-result', !!view.result);

    const s = statsModel(view);
    $('night-stats').innerHTML = `<div class="stats-place"><span>${esc(s.place)}</span><small>${esc(s.collection)}</small></div>` +
      `<div class="stats-count"><span class="stats-label">${esc(s.label)}</span><strong>${num(view, s.count)}<small>${esc(s.unit)}</small></strong><span class="stats-detail">${esc(s.detail)}</span></div>`;
    const counts = scopeCounts(view);
    document.querySelectorAll('[data-scope-count]').forEach(el => { el.textContent = counts[el.dataset.scopeCount]; });

    const summary = summaryModel(view);
    $('condition-summary').innerHTML = `<span class="summary-scope">${esc(summary.scope)}</span>` + (summary.items.length
      ? summary.items.map(item => `<button type="button" class="summary-chip" ${item.attr}="${esc(item.id)}" aria-label="${esc(item.label)} ${ko(view) ? '해제' : 'remove'}">${esc(item.label)}<span aria-hidden="true">×</span></button>`).join('')
      : `<span class="summary-empty">${esc(summary.empty)}</span>`);
    const opener = $('open-conditions');
    opener.textContent = summary.items.length ? `${t.editConditions} · ${summary.items.length}` : t.addConditions;

    $('sheet-footer').innerHTML = barMarkup(view, 'sheet');
    $('draw-bar').innerHTML = barMarkup(view, 'bar');
    $('draw-bar').classList.toggle('is-blocked', drawModel(view).disabled && !view.spinning);

    const chip = stageChip(view), status = $('stage-status');
    status.hidden = !chip;
    if (chip) { status.textContent = chip.text; status.dataset.tone = chip.tone; }

    const note = artNote(view);
    let noteEl = $('result').querySelector(':scope > .result-art-note');
    if (note && !noteEl) { noteEl = document.createElement('p'); noteEl.className = 'result-art-note'; $('result').append(noteEl); }
    if (noteEl) { if (note) noteEl.textContent = note; else noteEl.remove(); }

    $('adjust-conditions').hidden = !(view.filtered && !view.spinning && !view.counts.visible);
    for (const dialog of ['options-dialog', 'terms-dialog']) {
      const footer = $(dialog)?.querySelector('.dialog-footer');
      if (!footer) continue;
      let live = footer.querySelector('.dialog-live-count');
      if (!live) { live = document.createElement('span'); live.className = 'dialog-live-count'; live.setAttribute('aria-live', 'polite'); footer.prepend(live); }
      const m = drawModel(view);
      live.textContent = m.count + (m.disabled && !view.spinning ? ` · ${t.noDraw}` : '');
      live.classList.toggle('is-blocked', m.disabled && !view.spinning);
    }

    // Desktop: after a filter change, bring the live count and draw button back into view.
    const key = filterKey(view);
    if (lastKey && key !== lastKey && !$('roulette').hidden && !mobile.matches && !view.spinning && !document.querySelector('dialog[open]')) {
      const card = $('draw-card'), box = card.getBoundingClientRect();
      if (box.top < 0 || box.top > window.innerHeight - 220) card.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
    }
    lastKey = key;
    current = view;
  }

  updateTitle();
  document.addEventListener('bitetrip:view', event => paint(event.detail));
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-night-action]');
    if (!target || target.disabled) return;
    const action = target.dataset.nightAction;
    if (action === 'open-sheet') openSheet(target);
    else if (action === 'close-sheet') closeSheet();
    else if (action === 'adjust') adjust();
    else if (action === 'draw') { closeSheet(); $('spin-button').click(); }
    else if (action === 'explore') { closeSheet(); $('draw-explore-unknown').click(); }
    else if (action === 'configure') $('configure-meal-rule').click();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && sheetOpen()) { event.preventDefault(); closeSheet(); } });
  mobile.addEventListener('change', () => { if (!mobile.matches) closeSheet(); });
  if ($('spin-button') && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => document.body.classList.toggle('spin-visible', entry.isIntersecting), { threshold: 0.5 });
    observer.observe($('spin-button'));
  } else document.body.classList.add('spin-visible');
  return { get view() { return current; }, openSheet, closeSheet };
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') window.biteTripNight = init();
