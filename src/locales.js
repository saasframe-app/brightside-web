// User-facing strings for the quote flow, keyed by language.
export const STRINGS = {
  en: {
    monthlyUsage: 'Monthly usage',
    sunHours: 'Sun hours',
    positiveNumber: (field) => `${field} must be a positive number`,
  },
  es: {
    monthlyUsage: 'Uso mensual',
    sunHours: 'Horas de sol',
    positiveNumber: (field) => `${field} debe ser un número positivo`,
  },
};

export function stringsFor(locale = 'en') {
  return STRINGS[String(locale).toLowerCase().split('-')[0]] ?? STRINGS.en;
}
