import { CURRENCY_META, type CurrencyCode } from '../modules/currencyConverter';

/**
 * Deterministic Georgian number formatting:
 *   thousands separator -> non-breaking space
 *   decimal separator   -> comma
 * e.g. 11297.63 -> "11 297,63"
 *
 * We build it from en-US parts so the output is identical in every browser,
 * even when Georgian (ka-GE) ICU locale data is not available.
 */
function formatGeorgianNumber(value: number, fractionDigits: number): string {
  const parts = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
    useGrouping: true,
  }).formatToParts(value);

  return parts
    .map((part) => {
      if (part.type === 'group') return '\u00A0';
      if (part.type === 'decimal') return ',';
      return part.value;
    })
    .join('');
}

/** Format a number as money in Georgian style, e.g. "1 234,56 ₾" or "$92,00". */
export function formatMoney(value: number, currency: CurrencyCode = 'GEL'): string {
  const formatted = formatGeorgianNumber(value, 2);
  const { symbol } = CURRENCY_META[currency];
  return currency === 'GEL' ? `${formatted} ${symbol}` : `${symbol}${formatted}`;
}

/** Format a percentage value that is already in percent units, e.g. 86.7 -> "86,7%". */
export function formatPercent(value: number, fractionDigits = 1): string {
  return `${formatGeorgianNumber(value, fractionDigits)}%`;
}

/** Format an exchange rate with a fixed number of decimals, e.g. "0,9200". */
export function formatRate(value: number, fractionDigits = 4): string {
  return formatGeorgianNumber(value, fractionDigits);
}
