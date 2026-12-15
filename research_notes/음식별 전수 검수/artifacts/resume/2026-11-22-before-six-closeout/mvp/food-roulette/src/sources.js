/** Food facts remain Wikipedia-only. Registered supplementary sources support meal use only. */
export function sourceLinkItems(urls, { mealUsage = false, sources = [], approvedHosts = [] } = {}) {
  const registered = new Map(sources.filter(s => s.status === 'read' && s.sourcePurpose === 'meal_usage_only').map(s => [s.url, s]));
  const hosts = new Set(approvedHosts);
  return [...new Set(urls || [])].flatMap(url => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:') return [];
      if (/(^|\.)wikipedia\.org$/.test(parsed.hostname)) {
        const label = decodeURIComponent(parsed.pathname.split('/wiki/')[1] || 'Wikipedia').replaceAll('_', ' ');
        return [{ url, label, kind: 'food_reference' }];
      }
      const source = registered.get(url);
      if (!mealUsage || !hosts.has(parsed.hostname) || !source?.publisher) return [];
      return [{ url, label: source.title && source.title !== url ? `${source.publisher} · ${source.title}` : source.publisher, kind: 'meal_usage' }];
    } catch { return []; }
  });
}
