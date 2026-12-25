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

test('reports input errors in Spanish', () => {
  assert.throws(() => panelsFor(0, 4.5, 'es'), /Uso mensual debe ser un número positivo/);
  assert.throws(() => quote(900, { sunHours: 0, locale: 'es-MX' }), /Horas de sol debe ser un número positivo/);
});

test('falls back to English for unknown locales', () => {
  assert.throws(() => panelsFor(0, 4.5, 'fr'), /Monthly usage must be a positive number/);
});
