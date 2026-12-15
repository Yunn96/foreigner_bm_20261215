import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = relative => readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');
const app = read('../src/app.js');
const pages = [
  ['index.html', './', 'roulette'],
  ['explore.html', './explore.html', 'explore'],
  ['saved.html', './saved.html', 'saved'],
  ['recent.html', './recent.html', 'recent-section'],
];
const html = pages.map(([file]) => read('../' + file)).join('\n');

test('each menu serves only its own screen and links to all four documents', () => {
  for (const [file, href, page] of pages) {
    const doc = read('../' + file);
    assert.ok(doc.includes('data-page="' + page + '"'));
    const nav = doc.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
    const links = [...nav.matchAll(/<a\b[^>]+>/g)].map(match => match[0]);
    assert.deepEqual(links.map(link => link.match(/href="([^"]+)"/)[1]), pages.map(route => route[1]));
    assert.deepEqual(links.filter(link => link.includes('aria-current="page"')).map(link => link.match(/href="([^"]+)"/)[1]), [href]);
    assert.deepEqual(pages.filter(([, , id]) => doc.includes('id="' + id + '"')).map(route => route[2]), [page]);
    assert.equal(doc.includes('id="spin-button"'), page === 'roulette');
  }
});

test('every element app.js looks up by id exists in the relevant documents', () => {
  const ids = new Set([...app.matchAll(/\$\('([a-z-]+)'\)/g)].map(match => match[1]));
  const dynamic = new Set(['selected-condition-sources']);
  const missing = [...ids].filter(id => !dynamic.has(id) && !html.includes(`id="${id}"`));
  assert.deepEqual(missing, []);
  assert.match(html, /name="food-scope" value="everyday"/);
  assert.match(html, /name="food-scope" value="all"/);
});

test('app.js publishes a read-only view snapshot after rendering', () => {
  assert.match(app, /function emitView\(\)/);
  assert.match(app, /new CustomEvent\('bitetrip:view'/);
  assert.ok((app.match(/emitView\(\); \/\/ night/g) || []).length >= 3, 'the draw, result and spin completion emit the view');
});

test('the page loads the Night Dining layer around the base styles and app', () => {
  const order = ['src/styles.css', 'src/night.css', 'src/night-ui.js', 'src/app.js'].map(file => html.indexOf(file));
  assert.ok(order.every(index => index > 0), `missing asset: ${order}`);
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  assert.match(html, /<body[^>]*class="[^"]*\bnight\b/);
});

test('sharing inside the iOS app falls back to the Google Maps search when no public address is set', () => {
  assert.match(app, /import \{[^}]*shareBase[^}]*\} from '\.\/food-share\.js'/);
  assert.match(app, /meta\[name="bitetrip-share-base"\]/);
  assert.match(app, /data-share-kind="\$\{base \? 'page' : 'map'\}"/);
  assert.match(app, /share\?\.dataset\.shareKind === 'map'\) share\.dataset\.shareUrl = recipeMapUrl\(food, ''\)/);
  assert.match(app, /mapUrl = recipeMapUrl\(food, ''\)\)/);
});

test('every page footer shows the 1.0 release and links the privacy policy and support pages', () => {
  for (const [file] of pages) {
    const footer = read('../' + file).match(/<footer\b[\s\S]*?<\/footer>/)[0];
    assert.match(footer, /BiteTrip 1\.0/);
    assert.match(footer, /href="\.\/privacy\.html"/);
    assert.match(footer, /href="\.\/support\.html"/);
    assert.doesNotMatch(footer, /Night Dining preview/);
  }
});

test('privacy and support pages state what the app keeps on the device and who to contact', () => {
  const privacy = read('../privacy.html');
  const support = read('../support.html');
  for (const doc of [privacy, support]) {
    assert.match(doc, /<html lang="ko">/);
    assert.match(doc, /data-support-email/);
    assert.doesNotMatch(doc, /<script/);
  }
  for (const phrase of ['localStorage', 'Google', '수집하지 않', 'does not collect', '2026-12-08']) assert.ok(privacy.includes(phrase), phrase);
  for (const phrase of ['확인 필요', 'Needs checking', 'CC BY-SA 4.0', '알레르기', 'allerg']) assert.ok(support.includes(phrase), phrase);
});

test('a first visit follows the device language; a saved choice always wins', () => {
  assert.match(app, /function deviceLanguage\(list = navigator\.languages/);
  assert.match(app, /if \(persisted == null\) state\.language = deviceLanguage\(\);/);
  assert.match(app, /raw\.language === 'ko' \? 'ko' : deviceLanguage\(\)/);
});
