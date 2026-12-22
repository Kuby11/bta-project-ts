import './style.css';
import { calculateLoan } from './modules/loanCalculator';
import {
  CURRENCIES,
  CURRENCY_META,
  convertCurrency,
  getExchangeRate,
  type ConversionResult,
  type CurrencyCode,
} from './modules/currencyConverter';
import { calculateDeposit } from './modules/depositCalculator';
import { formatMoney, formatPercent, formatRate } from './utils/format';

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

type ViewName = 'overview' | 'loan' | 'currency' | 'deposit';

const VIEWS: readonly ViewName[] = ['overview', 'loan', 'currency', 'deposit'];

const VIEW_META: Record<ViewName, { title: string; crumb: string }> = {
  overview: { title: 'მიმოხილვა', crumb: 'დაფა / მიმოხილვა' },
  loan: { title: 'სესხის კალკულატორი', crumb: 'დაფა / სესხის კალკულატორი' },
  currency: { title: 'ვალუტის კონვერტორი', crumb: 'დაფა / ვალუტის კონვერტორი' },
  deposit: { title: 'დეპოზიტის კალკულატორი', crumb: 'დაფა / დეპოზიტის კალკულატორი' },
};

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

function showError(element: HTMLElement, error: unknown): void {
  element.textContent =
    error instanceof Error ? error.message : 'დაფიქსირდა შეცდომა. გადაამოწმეთ შეყვანილი მონაცემები.';
  element.hidden = false;
}

function clearError(element: HTMLElement): void {
  element.textContent = '';
  element.hidden = true;
}

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

/* ------------------------------------------------------------------ */
/*  Navigation (hash based, no router library)                         */
/* ------------------------------------------------------------------ */

const pageTitle = byId<HTMLHeadingElement>('page-title');
const pageCrumb = byId<HTMLParagraphElement>('page-crumb');
const viewPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-view-panel]'));
const viewButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-view]'));

function isViewName(value: string): value is ViewName {
  return (VIEWS as readonly string[]).includes(value);
}

function readHash(): ViewName {
  const key = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return isViewName(key) ? key : 'overview';
}

function showView(view: ViewName): void {
  for (const panel of viewPanels) {
    const active = panel.dataset.viewPanel === view;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  }

  for (const button of viewButtons) {
    const active = button.dataset.view === view;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }

  pageTitle.textContent = VIEW_META[view].title;
  pageCrumb.textContent = VIEW_META[view].crumb;
  document.title = `${VIEW_META[view].title} · დადასტურება ბანკი`;
}

function navigate(view: ViewName): void {
  const target = `#/${view}`;
  if (window.location.hash === target) showView(view);
  else window.location.hash = target;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

for (const button of viewButtons) {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    if (view && isViewName(view)) navigate(view);
  });
}

for (const trigger of Array.from(document.querySelectorAll<HTMLButtonElement>('[data-goto]'))) {
  trigger.addEventListener('click', () => {
    const view = trigger.dataset.goto;
    if (view && isViewName(view)) navigate(view);
  });
}

window.addEventListener('hashchange', () => showView(readHash()));

/* ------------------------------------------------------------------ */
/*  Overview live snapshot                                             */
/* ------------------------------------------------------------------ */

const snapshots = {
  loan: byId<HTMLElement>('snap-loan'),
  fx: byId<HTMLElement>('snap-fx'),
  deposit: byId<HTMLElement>('snap-deposit'),
};

function setSnapshot(key: keyof typeof snapshots, text: string): void {
  snapshots[key].textContent = text;
}

/* ------------------------------------------------------------------ */
/*  Module 01 — Loan Calculator                                        */
/* ------------------------------------------------------------------ */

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

    loanMonthly.textContent = formatMoney(result.monthlyPayment);
    loanSub.textContent = `${months} თვე · ${formatPercent(annualRate)} წლიური`;
    loanPrincipalOut.textContent = formatMoney(principal);
    loanTotal.textContent = formatMoney(result.totalPayment);
    loanInterest.textContent = formatMoney(result.totalInterest);

    const principalShare =
      result.totalPayment > 0 ? clampPercent((principal / result.totalPayment) * 100) : 100;
    const interestShare = clampPercent(100 - principalShare);

    loanBarPrincipal.style.width = `${principalShare.toFixed(2)}%`;
    loanBarInterest.style.width = `${interestShare.toFixed(2)}%`;
    loanLegendPrincipal.textContent = `${formatMoney(principal)} · ${formatPercent(principalShare)}`;
    loanLegendInterest.textContent = `${formatMoney(result.totalInterest)} · ${formatPercent(interestShare)}`;

    setSnapshot('loan', `${formatMoney(result.monthlyPayment)} / თვე`);
    syncLoanChips(loanMonths.value);
    clearError(loanError);
  } catch (error) {
    showError(loanError, error);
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

/* ------------------------------------------------------------------ */
/*  Module 02 — Currency Converter                                     */
/* ------------------------------------------------------------------ */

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

  setSnapshot('fx', `${formatMoney(amount, from)} → ${formatMoney(convertedAmount, to)}`);
}

function runFx(): void {
  try {
    const amount = readNumber(fxAmount, 'თანხა');
    const from = fxFrom.value as CurrencyCode;
    const to = fxTo.value as CurrencyCode;
    const result = convertCurrency({ amount, from, to });

    renderFx(result);
    clearError(fxError);
  } catch (error) {
    showError(fxError, error);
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

/* ------------------------------------------------------------------ */
/*  Module 03 — Deposit Calculator                                     */
/* ------------------------------------------------------------------ */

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

    depFinal.textContent = formatMoney(result.finalAmount);
    depSub.textContent = `${years} წელი · ${formatPercent(annualRate)} წლიური`;
    depInitial.textContent = formatMoney(amount);
    depInterestOut.textContent = formatMoney(result.interest);
    depMethod.textContent = result.method === 'compound' ? 'რთული პროცენტი' : 'მარტივი პროცენტი';
    depMethod.className = `badge ${result.method === 'compound' ? 'badge-emerald' : 'badge-gold'}`;

    const totalReturn = amount > 0 ? (result.interest / amount) * 100 : 0;
    depReturn.textContent = `+${formatPercent(totalReturn)}`;
    depNote.textContent = result.rule;

    const principalShare =
      result.finalAmount > 0 ? clampPercent((amount / result.finalAmount) * 100) : 100;
    const interestShare = clampPercent(100 - principalShare);

    depBarPrincipal.style.width = `${principalShare.toFixed(2)}%`;
    depBarInterest.style.width = `${interestShare.toFixed(2)}%`;
    depLegendPrincipal.textContent = `${formatMoney(amount)} · ${formatPercent(principalShare)}`;
    depLegendInterest.textContent = `${formatMoney(result.interest)} · ${formatPercent(interestShare)}`;

    setSnapshot('deposit', `${formatMoney(result.finalAmount)} · ${years} წელი`);
    clearError(depError);
  } catch (error) {
    showError(depError, error);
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

/* ------------------------------------------------------------------ */
/*  Boot                                                               */
/* ------------------------------------------------------------------ */

populateCurrencies();
populateRatesTable();
runLoan();
runFx();
runDeposit();
showView(readHash());
