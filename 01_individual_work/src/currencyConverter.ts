/**
 * Module 02 — Currency Converter (Student 2)
 * Conversion logic uses a `switch` statement, as required by the assignment.
 *
 * Fixed indicative rates:
 *   1 GEL = 0.37 USD
 *   1 USD = 0.92 EUR
 *   1 USD = 0.79 GBP
 */

export const CURRENCIES = ['GEL', 'USD', 'EUR', 'GBP'] as const;

export type CurrencyCode = (typeof CURRENCIES)[number];

export const CURRENCY_META: Record<CurrencyCode, { name: string; symbol: string }> = {
  GEL: { name: 'ქართული ლარი', symbol: '₾' },
  USD: { name: 'აშშ დოლარი', symbol: '$' },
  EUR: { name: 'ევრო', symbol: '€' },
  GBP: { name: 'ბრიტანული ფუნტი', symbol: '£' },
};

export interface ConversionInput {
  amount: number;
  from: CurrencyCode;
  to: CurrencyCode;
}

export interface ConversionResult {
  amount: number;
  from: CurrencyCode;
  to: CurrencyCode;
  /** How many units of `to` one unit of `from` buys. */
  rate: number;
  convertedAmount: number;
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function assertNever(value: never): never {
  throw new RangeError(`მხარდაუჭერელი ვალუტა: ${String(value)}`);
}

/** Value of 1 unit of `currency` expressed in USD. */
function usdValueOfOneUnit(currency: CurrencyCode): number {
  switch (currency) {
    case 'USD':
      return 1;
    case 'GEL':
      return 0.37;
    case 'EUR':
      // 1 USD = 0.92 EUR  ->  1 EUR = 1 / 0.92 USD
      return 1 / 0.92;
    case 'GBP':
      // 1 USD = 0.79 GBP  ->  1 GBP = 1 / 0.79 USD
      return 1 / 0.79;
    default:
      return assertNever(currency);
  }
}

/** Exchange rate: units of `to` per 1 unit of `from`. */
export function getExchangeRate(from: CurrencyCode, to: CurrencyCode): number {
  return usdValueOfOneUnit(from) / usdValueOfOneUnit(to);
}

export function convertCurrency(input: ConversionInput): ConversionResult {
  const { amount, from, to } = input;

  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError('თანხა უნდა იყოს 0 ან მეტი.');
  }

  const rate = getExchangeRate(from, to);

  return {
    amount,
    from,
    to,
    rate,
    convertedAmount: roundMoney(amount * rate),
  };
}
