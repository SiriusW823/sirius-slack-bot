'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./calculator');

test('evaluates arithmetic with precedence', () => {
  assert.equal(calculate('(12 + 8) * 5'), 100);
});

test('treats ^ as exponentiation instead of bitwise XOR', () => {
  assert.equal(calculate('2 ^ 3'), 8);
  assert.equal(calculate('2 ^ 3 ^ 2'), 512);
});

test('supports square roots', () => {
  assert.equal(calculate('sqrt(81) + 1'), 10);
  assert.equal(calculate('sqrt(2)').toFixed(6), '1.414214');
});

test('rejects unsafe or invalid expressions', () => {
  assert.throws(() => calculate('process.exit()'));
  assert.throws(() => calculate('sqrt(-1)'));
  assert.throws(() => calculate('1 / 0'));
});
