import assert from 'node:assert/strict';

// Exact, unambiguous terms only. This guards option IDs, not source meaning,
// recipe completeness, or unknown products (e.g. coconut milk / milkfish).
const dairy = new Set(['milk','butter','cream','whipped cream','milk powder','condensed milk','sweetened condensed milk','reduced fat milk','cheese','yogurt','yoghurt']);
const eggs = new Set(['egg','eggs','egg whites','egg white','chicken eggs','chicken egg','duck eggs','duck egg','quail eggs','quail egg','fried egg']);
export const namedAnimalProductAllowedOptions = name => dairy.has(name) ? ['E001','E004'] : eggs.has(name) ? ['E001','E003'] : null;
export function checkAnimalProductOptionIds(reviews) {
  let checks = 0;
  for (const review of reviews) for (const [option,kind,...names] of review.decisions ?? []) {
    if (!['core','possible','required_any_of'].includes(kind)) continue;
    for (const name of names) {
      const permitted = namedAnimalProductAllowedOptions(name);
      if (!permitted) continue;
      assert.ok(permitted.includes(option), `${review.id}: ${name} is not a direct conflict for ${option}`);
      checks++;
    }
  }
  return checks;
}
