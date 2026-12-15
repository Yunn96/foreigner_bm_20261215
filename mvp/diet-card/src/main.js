import { decodeState, encodeState, stateFromEntries, applyPreset } from './state.js';
import { buildCard, cardToText } from './card.js';
import { renderForm, renderCard } from './view.js';

// 페이지 연결. 브라우저에서는 mount({ doc: document, win: window })로 부른다.
export function mount({ doc, win }) {
  const form = doc.getElementById('diet-form');
  const cardEl = doc.getElementById('card');
  let state = decodeState(win.location.search);

  const renderOutput = () => {
    cardEl.innerHTML = renderCard(buildCard(state));
    const query = encodeState(state);
    win.history.replaceState(null, '', query ? `?${query}` : win.location.pathname);
  };
  const renderAll = () => {
    form.innerHTML = renderForm(state);
    renderOutput();
  };

  form.addEventListener('change', () => {
    state = stateFromEntries(new win.FormData(form));
    renderOutput();
  });

  doc.addEventListener('click', async (event) => {
    const button = event.target?.closest?.('[data-action]');
    if (!button) return;
    const { action, preset } = button.dataset;
    if (action === 'preset') {
      state = applyPreset(state, preset);
      renderAll();
    } else if (action === 'staff') {
      doc.body.classList.add('staff-mode');
    } else if (action === 'exit-staff') {
      doc.body.classList.remove('staff-mode');
    } else if (action === 'copy') {
      button.textContent = await copyText(win, cardToText(buildCard(state)));
    }
  });

  renderAll();
}

async function copyText(win, text) {
  try {
    await win.navigator.clipboard.writeText(text);
    return 'Copied!';
  } catch {
    return 'Copy failed — select the text and copy it';
  }
}
