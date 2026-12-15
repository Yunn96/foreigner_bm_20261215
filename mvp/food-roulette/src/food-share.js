// A shared recommendation identifies catalogue records independently of either person's saved preferences.

// Links must open for the friend: a web page shares under its own address; the iOS app (capacitor://)
// only under a configured public https address. Without one the caller shares the map search instead.
export function shareBase(href, configured = '') {
  try { if (/^https?:$/.test(new URL(href).protocol)) return href; } catch {}
  try { const base = new URL(configured); if (base.protocol === 'https:') return base.href; } catch {}
  return null;
}
export function foodShareUrl(base, foodId, country, recipeId, needsCheck, mapLanguage = 'en') {
  const url = new URL('explore.html', base);
  url.searchParams.set('food', foodId);
  url.searchParams.set('country', country);
  if (recipeId) url.searchParams.set('recipe', recipeId);
  if (needsCheck) url.searchParams.set('check', '1');
  if (mapLanguage === 'local') url.searchParams.set('map', 'local');
  return url.href;
}

export async function sendFoodLink(payload, browser = navigator) {
  if (typeof browser.share === 'function') {
    try {
      await browser.share(payload);
      return 'shared';
    } catch (error) {
      if (error.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await browser.clipboard.writeText(payload.url);
    return 'copied';
  } catch {
    return 'manual';
  }
}
