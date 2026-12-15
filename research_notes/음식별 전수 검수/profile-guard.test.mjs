import test from 'node:test';
import assert from 'node:assert/strict';
import {checkAnimalProductOptionIds as check} from './profile-guard.mjs';
const review = (...decisions) => [{id:'guard-fixture', decisions}];
test('milk excludes ovo vegetarian but is permitted by lacto ovo vegetarian', () => {
  assert.equal(check(review(['E004','possible','milk'])),1);
  assert.throws(() => check(review(['E002','possible','milk'])), /not a direct conflict/);
});
test('eggs exclude lacto vegetarian but are permitted by ovo vegetarian', () => {
  assert.equal(check(review(['E003','core','eggs'])),1);
  assert.throws(() => check(review(['E004','core','eggs'])), /not a direct conflict/);
});
test('one valid meat proof does not hide an invalid dairy proof', () => {
  assert.throws(() => check(review(['E003','possible','beef','cream'])), /not a direct conflict/);
});
test('does not infer ingredient class from substrings or unknown product origins', () => {
  assert.equal(check(review(['P003','core','milkfish'],['E002','unknown','milk'],['E002','unknown','coconut milk'])),0);
});
