/**
 * Module 03 — Deposit Calculator (Student 3)
 * Business rule implemented with if / else:
 *   - term <= 5 years  -> simple interest
 *   - term >  5 years  -> annual compound interest
 */

export interface DepositInput {
  /** Initial deposit amount in GEL. */
  amount: number;
  /** Annual interest rate in percent, e.g. 10 for 10%. */
  annualRate: number;
  /** Deposit term in years (decimals allowed). */
  years: number;
}

export interface DepositResult {
  /** Value of the deposit at the end of the term. */
  finalAmount: number;
  /** finalAmount - amount. */
  interest: number;
  /** Which interest formula was applied. */
  method: 'simple' | 'compound';
  /** Human-readable explanation of the applied rule. */
  rule: string;
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateDeposit(input: DepositInput): DepositResult {
  const { amount, annualRate, years } = input;

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new RangeError('დეპოზიტის თანხა უნდა იყოს 0-ზე მეტი.');
  }
  if (!Number.isFinite(annualRate) || annualRate < 0) {
    throw new RangeError('წლიური საპროცენტო განაკვეთი არ შეიძლება იყოს უარყოფითი.');
  }
  if (!Number.isFinite(years) || years <= 0) {
    throw new RangeError('ვადა (წლებში) უნდა იყოს 0-ზე მეტი.');
  }

  const rate = annualRate / 100;
  let finalAmount: number;
  let method: 'simple' | 'compound';
  let rule: string;

  if (years > 5) {
    // More than 5 years: annual compound interest.
    finalAmount = amount * Math.pow(1 + rate, years);
    method = 'compound';
    rule = 'ვადა 5 წელზე მეტია, ამიტომ გამოიყენება რთული პროცენტი (წლიური კაპიტალიზაციით).';
  } else {
    // 5 years or less: simple interest.
    finalAmount = amount * (1 + rate * years);
    method = 'simple';
    rule = 'ვადა 5 წელი ან ნაკლებია, ამიტომ გამოიყენება მარტივი პროცენტი.';
  }

  return {
    finalAmount: roundMoney(finalAmount),
    interest: roundMoney(finalAmount - amount),
    method,
    rule,
  };
}
