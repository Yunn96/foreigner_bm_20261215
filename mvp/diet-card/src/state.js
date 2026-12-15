import { RESTRICTIONS, DISHES, DEFAULT_DISH, PRESETS } from './options.js';

const RESTRICTION_IDS = RESTRICTIONS.map((r) => r.id);
const DISH_IDS = new Set(DISHES.map((d) => d.id));
// 빠른 선택이 바꾸는 칸. 여기에 없는 조건(오신채)은 빠른 선택이 건드리지 않는다.
const PRESET_SCOPE = new Set(PRESETS.flatMap((p) => p.restrictions));

// 어떤 입력이든 { restrictions, dish, group }로 맞춘다. 조건은 정해진 순서로, 모르는 값은 버린다.
export function normalizeState(raw) {
  const picked = new Set(raw?.restrictions ?? []);
  return {
    restrictions: RESTRICTION_IDS.filter((id) => picked.has(id)),
    dish: DISH_IDS.has(raw?.dish) ? raw.dish : DEFAULT_DISH,
    group: raw?.group === true,
  };
}

// 주소 쿼리(앞의 '?' 없이). 기본값은 생략한다. id는 영문 소문자라 따로 인코딩하지 않는다.
export function encodeState(state) {
  const { restrictions, dish, group } = normalizeState(state);
  const parts = [];
  if (restrictions.length > 0) parts.push(`r=${restrictions.join(',')}`);
  if (dish !== DEFAULT_DISH) parts.push(`d=${dish}`);
  if (group) parts.push('g=1');
  return parts.join('&');
}

export function decodeState(search) {
  const params = new URLSearchParams(search);
  return normalizeState({
    restrictions: (params.get('r') ?? '').split(','),
    dish: params.get('d'),
    group: params.get('g') === '1',
  });
}

// FormData 항목([name, value])에서 상태를 만든다. 필드: r(조건, 여러 개), d(메뉴), g(일행).
export function stateFromEntries(entries) {
  const raw = { restrictions: [], dish: DEFAULT_DISH, group: false };
  for (const [name, value] of entries) {
    if (name === 'r') raw.restrictions.push(value);
    else if (name === 'd') raw.dish = value;
    else if (name === 'g') raw.group = value === '1';
  }
  return normalizeState(raw);
}

export function applyPreset(state, presetId) {
  const current = normalizeState(state);
  const preset = PRESETS.find((p) => p.id === presetId);
  if (!preset) return current;
  const kept = current.restrictions.filter((id) => !PRESET_SCOPE.has(id));
  return normalizeState({ ...current, restrictions: [...preset.restrictions, ...kept] });
}
