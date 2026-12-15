// Illustration references are presentation only and never alter food facts.
export function indexFoodArt(document, foods) {
  const result = new Map();
  if (document?.schemaVersion !== 1 || document?.style !== 'warm-paper-v1' || !Array.isArray(document.foods)) return result;
  const known = new Set(foods.map(food => food.id));
  const duplicates = new Set();
  for (const row of document.foods) {
    if (!known.has(row?.id) || !/^[A-Za-z0-9_-]+$/.test(row.id)) continue;
    if (result.has(row.id)) { duplicates.add(row.id); continue; }
    const stem = `/public/illustrations/warm-paper-v1/${row.id}`;
    const source = row.url === stem + '.png';
    const webPreview = row.url === stem + '.webp' && /^[a-f0-9]{64}$/.test(row.sourceSha256);
    if (row.visualReview !== 'passed' || !(source || webPreview)
      || !/^[a-f0-9]{64}$/.test(row.sha256) || !(row.width > 0 && row.height > 0)) continue;
    result.set(row.id, row);
  }
  for (const id of duplicates) result.delete(id);
  return result;
}
