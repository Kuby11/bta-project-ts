/**
 * ინდივიდუალური ნამუშევარი — სტუდენტი 1 — სესხის კალკულატორი
 * ინტერფეისი: index.html (CSS ჩაშენებულია), ლოგიკა: src/loanCalculator.ts
 */

import { calculateLoan } from './loanCalculator';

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

const loanForm = byId<HTMLFormElement>('loan-form');
const loanPrincipal = byId<HTMLInputElement>('loan-principal');
const loanRate = byId<HTMLInputElement>('loan-rate');
const loanMonths = byId<HTMLInputElement>('loan-months');
const loanError = byId<HTMLParagraphElement>('loan-error');
const loanMonthly = byId<HTMLElement>('loan-monthly');
const loanSub = byId<HTMLElement>('loan-sub');
const loanPrincipalOut = byId<HTMLElement>('loan-principal-out');
const loanTotal = byId<HTMLElement>('loan-total');
const loanInterest = byId<HTMLElement>('loan-interest');
const loanBarPrincipal = byId<HTMLElement>('loan-bar-principal');
const loanBarInterest = byId<HTMLElement>('loan-bar-interest');
const loanLegendPrincipal = byId<HTMLElement>('loan-legend-principal');
const loanLegendInterest = byId<HTMLElement>('loan-legend-interest');
const loanChips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-months]'));

function syncLoanChips(monthsValue: string): void {
  for (const chip of loanChips) {
    const active = chip.dataset.months === monthsValue.trim();
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  }
}

function runLoan(): void {
  try {
    const principal = readNumber(loanPrincipal, 'სესხის თანხა');
    const annualRate = readNumber(loanRate, 'წლიური საპროცენტო განაკვეთი');
    const months = readNumber(loanMonths, 'ვადა (თვეები)');
    const result = calculateLoan({ principal, annualRate, months });

    loanMonthly.textContent = formatGel(result.monthlyPayment);
    loanSub.textContent = `${months} თვე · ${formatPercent(annualRate)} წლიური`;
    loanPrincipalOut.textContent = formatGel(principal);
    loanTotal.textContent = formatGel(result.totalPayment);
    loanInterest.textContent = formatGel(result.totalInterest);

    const principalShare =
      result.totalPayment > 0 ? clampPercent((principal / result.totalPayment) * 100) : 100;
    const interestShare = clampPercent(100 - principalShare);

    loanBarPrincipal.style.width = `${principalShare.toFixed(2)}%`;
    loanBarInterest.style.width = `${interestShare.toFixed(2)}%`;
    loanLegendPrincipal.textContent = `${formatGel(principal)} · ${formatPercent(principalShare)}`;
    loanLegendInterest.textContent = `${formatGel(result.totalInterest)} · ${formatPercent(interestShare)}`;

    syncLoanChips(loanMonths.value);
    loanError.textContent = '';
    loanError.hidden = true;
  } catch (error) {
    loanError.textContent =
      error instanceof Error ? error.message : 'დაფიქსირდა შეცდომა. გადაამოწმეთ შეყვანილი მონაცემები.';
    loanError.hidden = false;
    syncLoanChips(loanMonths.value);
  }
}

loanForm.addEventListener('submit', (event) => {
  event.preventDefault();
  runLoan();
});
loanForm.addEventListener('input', runLoan);
loanForm.addEventListener('reset', () => {
  window.setTimeout(() => {
    runLoan();
    syncLoanChips(loanMonths.value);
  }, 0);
});

for (const chip of loanChips) {
  chip.addEventListener('click', () => {
    loanMonths.value = chip.dataset.months ?? '';
    runLoan();
  });
}

runLoan();
