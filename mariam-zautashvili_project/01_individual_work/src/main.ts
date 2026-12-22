/**
 * ინდივიდუალური ნამუშევარი — სტუდენტი 3 — დეპოზიტის კალკულატორი
 * ინტერფეისი: index.html (CSS ჩაშენებულია), ლოგიკა: src/depositCalculator.ts
 */

import { calculateDeposit } from './depositCalculator';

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

function formatGel(value: number): string {
  return `${formatGeorgianNumber(value, 2)} ₾`;
}

function formatPercent(value: number, fractionDigits = 1): string {
  return `${formatGeorgianNumber(value, fractionDigits)}%`;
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

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

const depForm = byId<HTMLFormElement>('dep-form');
const depAmount = byId<HTMLInputElement>('dep-amount');
const depRate = byId<HTMLInputElement>('dep-rate');
const depYears = byId<HTMLInputElement>('dep-years');
const depError = byId<HTMLParagraphElement>('dep-error');
const depFinal = byId<HTMLElement>('dep-final');
const depSub = byId<HTMLElement>('dep-sub');
const depInitial = byId<HTMLElement>('dep-initial');
const depInterestOut = byId<HTMLElement>('dep-interest');
const depMethod = byId<HTMLElement>('dep-method');
const depReturn = byId<HTMLElement>('dep-return');
const depNote = byId<HTMLElement>('dep-note');
const depBarPrincipal = byId<HTMLElement>('dep-bar-principal');
const depBarInterest = byId<HTMLElement>('dep-bar-interest');
const depLegendPrincipal = byId<HTMLElement>('dep-legend-principal');
const depLegendInterest = byId<HTMLElement>('dep-legend-interest');

function runDeposit(): void {
  try {
    const amount = readNumber(depAmount, 'დეპოზიტის თანხა');
    const annualRate = readNumber(depRate, 'წლიური საპროცენტო განაკვეთი');
    const years = readNumber(depYears, 'ვადა (წლები)');
    const result = calculateDeposit({ amount, annualRate, years });

    depFinal.textContent = formatGel(result.finalAmount);
    depSub.textContent = `${years} წელი · ${formatPercent(annualRate)} წლიური`;
    depInitial.textContent = formatGel(amount);
    depInterestOut.textContent = formatGel(result.interest);
    depMethod.textContent = result.method === 'compound' ? 'რთული პროცენტი' : 'მარტივი პროცენტი';
    depMethod.style.background = result.method === 'compound' ? '#dff5ee' : '#fdf1d8';
    depMethod.style.color = result.method === 'compound' ? '#0b6b54' : '#8a5a0b';

    const totalReturn = amount > 0 ? (result.interest / amount) * 100 : 0;
    depReturn.textContent = `+${formatPercent(totalReturn)}`;
    depNote.textContent = result.rule;

    const principalShare =
      result.finalAmount > 0 ? clampPercent((amount / result.finalAmount) * 100) : 100;
    const interestShare = clampPercent(100 - principalShare);

    depBarPrincipal.style.width = `${principalShare.toFixed(2)}%`;
    depBarInterest.style.width = `${interestShare.toFixed(2)}%`;
    depLegendPrincipal.textContent = `${formatGel(amount)} · ${formatPercent(principalShare)}`;
    depLegendInterest.textContent = `${formatGel(result.interest)} · ${formatPercent(interestShare)}`;

    depError.textContent = '';
    depError.hidden = true;
  } catch (error) {
    depError.textContent =
      error instanceof Error ? error.message : 'დაფიქსირდა შეცდომა. გადაამოწმეთ შეყვანილი მონაცემები.';
    depError.hidden = false;
  }
}

depForm.addEventListener('submit', (event) => {
  event.preventDefault();
  runDeposit();
});
depForm.addEventListener('input', runDeposit);
depForm.addEventListener('reset', () => {
  window.setTimeout(runDeposit, 0);
});

runDeposit();
