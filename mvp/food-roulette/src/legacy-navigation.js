// Keep previously shared menu bookmarks working from the original home address.
function openLegacyPage() {
  const pages = new Map([['#explore', 'explore.html'], ['#saved', 'saved.html'], ['#recent-section', 'recent.html']]);
  const page = pages.get(location.hash);
  if (page) location.replace(page + location.search);
}
openLegacyPage();
window.addEventListener('hashchange', openLegacyPage);
