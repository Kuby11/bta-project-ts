/**
 * ინდივიდუალური ნამუშევარი — სტუდენტი 2 — ვალუტის კონვერტორი
 * ინტერფეისი: index.html (CSS ჩაშენებულია), ლოგიკა: src/currencyConverter.ts
 */

import {
  CURRENCIES,
  CURRENCY_META,
  convertCurrency,
  getExchangeRate,
  type ConversionResult,
  type CurrencyCode,
} from './currencyConverter';

/**
 * Deterministic Georgian number formatting:
 * thousands separator -> non-breaking space, decimal separator -> comma.
 * Built from en-US parts so the output is the same in every browser.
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

function formatMoney(value: number, currency: CurrencyCode): string {
  const formatted = formatGeorgianNumber(value, 2);
  const { symbol } = CURRENCY_META[currency];
  return currency === 'GEL' ? `${formatted} ${symbol}` : `${symbol}${formatted}`;
}

function formatRate(value: number): string {
  return formatGeorgianNumber(value, 4);
}

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`ელემენტი #${id} ვერ მოიძებნა.`);
  return element as T;
}

function readNumber(input: HTMLInputElement, label: string): number {
  const raw = input.value.trim();
  const value = Number(raw);
  if (raw === '' || !Number.isFinite(value)) {
    throw new RangeError(`${label} სავალდებულოა და უნდა იყოს რიცხვი.`);
  }
  return value;
}

const fxForm = byId<HTMLFormElement>('fx-form');
const fxAmount = byId<HTMLInputElement>('fx-amount');
const fxFrom = byId<HTMLSelectElement>('fx-from');
const fxTo = byId<HTMLSelectElement>('fx-to');
const fxSwap = byId<HTMLButtonElement>('fx-swap');
const fxError = byId<HTMLParagraphElement>('fx-error');
const fxResult = byId<HTMLElement>('fx-result');
const fxPair = byId<HTMLElement>('fx-pair');
const fxSent = byId<HTMLElement>('fx-sent');
const fxRate = byId<HTMLElement>('fx-rate');
const fxInverse = byId<HTMLElement>('fx-inverse');
const fxRatesBody = byId<HTMLTableSectionElement>('fx-rates-body');

function populateCurrencies(): void {
  for (const code of CURRENCIES) {
    for (const select of [fxFrom, fxTo]) {
      const option = document.createElement('option');
      option.value = code;
      option.textContent = `${code} · ${CURRENCY_META[code].name}`;
      select.append(option);
    }
  }
  fxFrom.value = 'USD';
  fxTo.value = 'EUR';
}

function populateRatesTable(): void {
  fxRatesBody.replaceChildren();
  for (const code of CURRENCIES) {
    const row = document.createElement('tr');

    const currencyCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'cur-code';
    badge.textContent = code;
    currencyCell.append(badge, ` ${CURRENCY_META[code].name}`);

    const perUsd = document.createElement('td');
    perUsd.textContent = formatRate(getExchangeRate('USD', code));

    const usdPerUnit = document.createElement('td');
    usdPerUnit.textContent = formatRate(getExchangeRate(code, 'USD'));

    row.append(currencyCell, perUsd, usdPerUnit);
    fxRatesBody.append(row);
  }
}

function renderFx(result: ConversionResult): void {
  const { amount, from, to, rate, convertedAmount } = result;

  fxResult.textContent = formatMoney(convertedAmount, to);
  fxPair.textContent = `${CURRENCY_META[from].name} → ${CURRENCY_META[to].name}`;
  fxSent.textContent = formatMoney(amount, from);
  fxRate.textContent = `1 ${from} = ${formatRate(rate)} ${to}`;
  fxInverse.textContent = `1 ${to} = ${formatRate(1 / rate)} ${from}`;
}

function runFx(): void {
  try {
    const amount = readNumber(fxAmount, 'თანხა');
    const from = fxFrom.value as CurrencyCode;
    const to = fxTo.value as CurrencyCode;
    const result = convertCurrency({ amount, from, to });

    renderFx(result);
    fxError.textContent = '';
    fxError.hidden = true;
  } catch (error) {
    fxError.textContent =
      error instanceof Error ? error.message : 'დაფიქსირდა შეცდომა. გადაამოწმეთ შეყვანილი მონაცემები.';
    fxError.hidden = false;
  }
}

fxForm.addEventListener('submit', (event) => {
  event.preventDefault();
  runFx();
});
fxForm.addEventListener('input', runFx);
fxForm.addEventListener('reset', () => {
  window.setTimeout(() => {
    fxAmount.value = '100';
    fxFrom.value = 'USD';
    fxTo.value = 'EUR';
    runFx();
  }, 0);
});

fxSwap.addEventListener('click', () => {
  const previousFrom = fxFrom.value;
  fxFrom.value = fxTo.value;
  fxTo.value = previousFrom;
  runFx();
});

populateCurrencies();
populateRatesTable();
runFx();
