// Solar quote estimates shown in the customer portal.
import { stringsFor } from './locales.js';

export const PANEL_WATTS = 430;
export const PRICE_PER_WATT = 2.65;

export class QuoteInputError extends Error {}

function assertPositive(value, field, strings) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new QuoteInputError(strings.positiveNumber(field));
  }
}

export function panelsFor(monthlyKwh, sunHours = 4.5, locale = 'en') {
  const strings = stringsFor(locale);
  assertPositive(monthlyKwh, strings.monthlyUsage, strings);
  assertPositive(sunHours, strings.sunHours, strings);
  const dailyKwh = monthlyKwh / 30;
  const systemKw = dailyKwh / sunHours / 0.8;
  return Math.ceil((systemKw * 1000) / PANEL_WATTS);
}

export function quote(monthlyKwh, { sunHours = 4.5, taxCredit = 0.3, locale = 'en' } = {}) {
  const panels = panelsFor(monthlyKwh, sunHours, locale);
  const watts = panels * PANEL_WATTS;
  const gross = Math.round(watts * PRICE_PER_WATT);
  const net = Math.round(gross * (1 - taxCredit));
  return { panels, systemKw: watts / 1000, gross, net };
}
