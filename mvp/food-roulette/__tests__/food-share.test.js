import test from 'node:test';
import assert from 'node:assert/strict';
import { foodShareUrl, sendFoodLink } from '../src/food-share.js';

test('sharing under a preview path carries only the catalogue selection', () => {
  const url = new URL(foodShareUrl('https://example.com/trip/saved.html?city=x&diet=y#old', 'f1', 'JP', 'r2', true));
  assert.equal(url.href, 'https://example.com/trip/explore.html?food=f1&country=JP&recipe=r2&check=1');
  assert.equal(foodShareUrl(url, 'f2', 'KR'), 'https://example.com/trip/explore.html?food=f2&country=KR');
});

test('a successful share or a cancelled sheet never copies a link', async () => {
  const payload = {title:'Food', url:'https://example.com/trip/'};
  const share = async value => assert.deepEqual(value, payload);
  assert.equal(await sendFoodLink(payload, {share}), 'shared');
  assert.equal(await sendFoodLink(payload, {share() {throw new DOMException('Cancelled', 'AbortError');}}), 'cancelled');
});

test('unavailable or blocked sharing falls back to copying, then manual selection', async () => {
  const payload = {url:'https://example.com/trip/'};
  const clipboard = {writeText: async text => assert.equal(text, payload.url)};
  assert.equal(await sendFoodLink(payload, {clipboard}), 'copied');
  assert.equal(await sendFoodLink(payload, {share() {throw new Error('Blocked');}, clipboard}), 'copied');
  assert.equal(await sendFoodLink(payload, {}), 'manual');
});

test('a web page shares links under its own address', async () => {
  const {shareBase} = await import('../src/food-share.js');
  assert.equal(shareBase('https://example.com/trip/index.html?x=1'), 'https://example.com/trip/index.html?x=1');
  assert.equal(shareBase('http://127.0.0.1:5194/'), 'http://127.0.0.1:5194/');
});

test('the iOS app uses a configured public https address, or none at all', async () => {
  const {shareBase} = await import('../src/food-share.js');
  assert.equal(shareBase('capacitor://localhost/index.html', 'https://bitetrip.example/app/'), 'https://bitetrip.example/app/');
  assert.equal(shareBase('capacitor://localhost/index.html', ''), null);
  assert.equal(shareBase('capacitor://localhost/index.html', 'http://insecure.example/'), null);
  assert.equal(shareBase('capacitor://localhost/index.html', 'not a url'), null);
});
