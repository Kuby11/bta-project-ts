/**
 * Module 01 — Loan Calculator (Student 1)
 * Standard annuity formula:
 *   monthlyRate = annualRate / 12 / 100
 *   M = P * r * (1 + r)^n / ((1 + r)^n - 1)
 */

export interface LoanInput {
  /** Loan amount (principal) in GEL. */
  principal: number;
  /** Nominal annual interest rate in percent, e.g. 12 for 12%. */
  annualRate: number;
  /** Loan term in whole months. */
  months: number;
}

export interface LoanResult {
  /** Fixed monthly payment. */
  monthlyPayment: number;
  /** Sum of all monthly payments. */
  totalPayment: number;
  /** totalPayment - principal. */
  totalInterest: number;
  /** Monthly interest rate as a decimal. */
  monthlyRate: number;
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateLoan(input: LoanInput): LoanResult {
  const { principal, annualRate, months } = input;

  if (!Number.isFinite(principal) || principal <= 0) {
    throw new RangeError('სესხის თანხა უნდა იყოს 0-ზე მეტი.');
  }
  if (!Number.isFinite(annualRate) || annualRate < 0) {
    throw new RangeError('წლიური საპროცენტო განაკვეთი არ შეიძლება იყოს უარყოფითი.');
  }
  if (!Number.isInteger(months) || months < 1) {
    throw new RangeError('ვადა უნდა იყოს მთელი რიცხვი, მინიმუმ 1 თვე.');
  }

  const monthlyRate = annualRate / 100 / 12;

  // 0% loans have no interest: the principal is simply split across the months.
  const monthlyPayment =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = monthlyPayment * months;

  return {
    monthlyPayment: roundMoney(monthlyPayment),
    totalPayment: roundMoney(totalPayment),
    totalInterest: roundMoney(totalPayment - principal),
    monthlyRate,
  };
}
