// Older saves contain only an ID. Keep them without inferring a recipe.
export function recommendationKey(card) {
  return JSON.stringify([card.id, card.country || '', card.recipe || '', !!card.check]);
}

export function cleanCards(raw, ids, limit) {
  const allowed = new Set(ids);
  const cards = [];
  const covered = new Set();
  const keys = new Set();
  for (const item of Array.isArray(raw) ? raw : []) {
    if (!allowed.has(item?.id)) continue;
    const card = {id:item.id};
    if (typeof item.country === 'string' && /^[A-Z]{2}$/.test(item.country)) {
      card.country = item.country;
      if (typeof item.recipe === 'string' && /^[\w-]{1,100}$/.test(item.recipe)) card.recipe = item.recipe;
      if (item.check === true) card.check = true;
      if (item.mapLanguage === 'local') card.mapLanguage = 'local';
      if (typeof item.query === 'string' && item.query.trim()) card.query = item.query.trim().slice(0,500);
    }
    const key = recommendationKey(card);
    if (keys.has(key)) continue;
    keys.add(key); covered.add(card.id); cards.push(card);
    if (cards.length === limit) return cards;
  }
  for (const id of ids) if (!covered.has(id)) cards.push({id});
  return cards.slice(0,limit);
}

export function setCards(state, kind, cards) {
  state[kind+'Cards'] = cards;
  state[kind] = [...new Set(cards.map(card => card.id))];
}
