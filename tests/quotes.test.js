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

test('adds a home battery to the quote', () => {
  const q = quote(900, { battery: '13.5 kWh' });
  assert.equal(q.battery?.kwh, 13.5);
  assert.ok(q.gross > quote(900).gross);
});
