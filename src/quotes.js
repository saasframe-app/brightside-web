// Solar quote estimates shown in the customer portal.
export const PANEL_WATTS = 430;
export const PRICE_PER_WATT = 2.65;

export function panelsFor(monthlyKwh, sunHours = 4.5) {
  const dailyKwh = monthlyKwh / 30;
  const systemKw = dailyKwh / sunHours / 0.8;
  return Math.ceil((systemKw * 1000) / PANEL_WATTS);
}

export function quote(monthlyKwh, { sunHours = 4.5, taxCredit = 0.3 } = {}) {
  const panels = panelsFor(monthlyKwh, sunHours);
  const watts = panels * PANEL_WATTS;
  const gross = Math.round(watts * PRICE_PER_WATT);
  const net = Math.round(gross * (1 - taxCredit));
  return { panels, systemKw: watts / 1000, gross, net };
}
