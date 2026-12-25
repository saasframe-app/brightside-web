import test from 'node:test';
import assert from 'node:assert/strict';
import { panelsFor, quote } from '../src/quotes.js';

test('sizes a system from monthly usage', () => {
  assert.equal(panelsFor(900), 20);
});

test('applies the tax credit to the gross price', () => {
  const q = quote(900);
  assert.equal(q.net, Math.round(q.gross * 0.7));
});
