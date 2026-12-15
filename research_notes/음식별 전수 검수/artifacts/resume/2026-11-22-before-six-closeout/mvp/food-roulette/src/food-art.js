// Illustration references are presentation only and never alter food facts.
export function indexFoodArt(document, foods) {
  const result = new Map();
  if (document?.schemaVersion !== 1 || document?.style !== 'warm-paper-v1' || !Array.isArray(document.foods)) return result;
  const known = new Set(foods.map(food => food.id));
  const duplicates = new Set();
  for (const row of document.foods) {
    if (!known.has(row?.id) || !/^[A-Za-z0-9_-]+$/.test(row.id)) continue;
    if (result.has(row.id)) { duplicates.add(row.id); continue; }
    if (row.visualReview !== 'passed' || row.url !== `/public/illustrations/warm-paper-v1/${row.id}.png`
      || !/^[a-f0-9]{64}$/.test(row.sha256) || !(row.width > 0 && row.height > 0)) continue;
    result.set(row.id, row);
  }
  for (const id of duplicates) result.delete(id);
  return result;
}
