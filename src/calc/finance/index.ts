/** Money calculators: loans and mortgages, compound interest, discounts, tips, pay conversion and margins. */
import { ToolError } from '../../shared/errors'
import { roundTo } from '../shared'

const requirePositive = (value: number, what: string) => {
  if (!Number.isFinite(value) || value <= 0)
    throw new ToolError(`${what} must be more than 0.`, 'finance-bad-number')
}
const requireNotNegative = (value: number, what: string) => {
  if (!Number.isFinite(value) || value < 0)
    throw new ToolError(`${what} cannot be negative.`, 'finance-bad-number')
}

// --- Loans and mortgages ---------------------------------------------------------------------

export interface LoanInput {
  principal: number
  /** Yearly interest rate in percent, for example 6.5. */
  annualRate: number
  /** Length of the loan in months. */
  months: number
  /** Extra paid every month on top of the payment. Default 0. */
  extraMonthly?: number
}

export interface InstalmentRow {
  month: number
  payment: number
  interest: number
  principal: number
  balance: number
}

export interface LoanResult {
  monthlyPayment: number
  totalPaid: number
  totalInterest: number
  /** Month by month: how each payment splits between interest and principal. */
  schedule: InstalmentRow[]
  /** Months actually needed (fewer than `months` when extra payments are made). */
  monthsToPayOff: number
}

/** The standard annuity payment: P x r / (1 - (1 + r)^-n), or P / n at 0% interest. */
export const monthlyPayment = (principal: number, annualRate: number, months: number): number => {
  const rate = annualRate / 100 / 12
  return rate === 0 ? principal / months : (principal * rate) / (1 - (1 + rate) ** -months)
}

/** Loan or EMI calculation with a full repayment schedule. */
export const calculateLoan = (input: LoanInput): LoanResult => {
  const { principal, annualRate, months, extraMonthly = 0 } = input
  requirePositive(principal, 'The loan amount')
  requireNotNegative(annualRate, 'The interest rate')
  requireNotNegative(extraMonthly, 'The extra payment')
  if (!Number.isInteger(months) || months < 1 || months > 1200)
    throw new ToolError('The term must be a whole number of months from 1 to 1200.', 'loan-term')

  const payment = monthlyPayment(principal, annualRate, months)
  const rate = annualRate / 100 / 12
  const schedule: InstalmentRow[] = []
  let balance = principal
  for (let month = 1; balance > 0.005 && month <= months; month++) {
    const interest = balance * rate
    const toPay = Math.min(payment + extraMonthly, balance + interest)
    balance = Math.max(balance + interest - toPay, 0)
    schedule.push({
      month,
      payment: roundTo(toPay),
      interest: roundTo(interest),
      principal: roundTo(toPay - interest),
      balance: roundTo(balance),
    })
  }
  const totalPaid = roundTo(schedule.reduce((sum, row) => sum + row.payment, 0))
  return {
    monthlyPayment: roundTo(payment),
    totalPaid,
    totalInterest: roundTo(totalPaid - principal),
    schedule,
    monthsToPayOff: schedule.length,
  }
}

export interface MortgageInput {
  homePrice: number
  downPayment: number
  annualRate: number
  years: number
  /** Property tax per year. Default 0. */
  propertyTaxYearly?: number
  /** Home insurance per year. Default 0. */
  insuranceYearly?: number
  /** Homeowners association fee per month. Default 0. */
  hoaMonthly?: number
}

export interface MortgageResult extends LoanResult {
  loanAmount: number
  /** Principal and interest only. */
  principalAndInterest: number
  /** Everything you pay each month, with tax, insurance and fees. */
  totalMonthly: number
  /** Extra costs you pay per month: tax, insurance and HOA. */
  monthlyExtras: number
}

/** Mortgage payment with taxes, insurance and fees on top of principal and interest. */
export const calculateMortgage = (input: MortgageInput): MortgageResult => {
  const {
    homePrice,
    downPayment,
    annualRate,
    years,
    propertyTaxYearly = 0,
    insuranceYearly = 0,
    hoaMonthly = 0,
  } = input
  requirePositive(homePrice, 'The home price')
  requireNotNegative(downPayment, 'The down payment')
  requireNotNegative(propertyTaxYearly, 'Property tax')
  requireNotNegative(insuranceYearly, 'Insurance')
  requireNotNegative(hoaMonthly, 'The HOA fee')
  if (downPayment >= homePrice)
    throw new ToolError('The down payment must be less than the home price.', 'mortgage-down-payment')
  const loan = calculateLoan({
    principal: homePrice - downPayment,
    annualRate,
    months: Math.round(years * 12),
  })
  const monthlyExtras = roundTo(propertyTaxYearly / 12 + insuranceYearly / 12 + hoaMonthly)
  return {
    ...loan,
    loanAmount: roundTo(homePrice - downPayment),
    principalAndInterest: loan.monthlyPayment,
    monthlyExtras,
    totalMonthly: roundTo(loan.monthlyPayment + monthlyExtras),
  }
}

// --- Compound interest -----------------------------------------------------------------------

export interface CompoundInput {
  principal: number
  annualRate: number
  years: number
  /** Times interest is added per year: 1, 2, 4, 12, 365. Default 12. */
  compoundsPerYear?: number
  /** Added at the end of every month. Default 0. */
  monthlyContribution?: number
}

export interface YearRow {
  year: number
  balance: number
  contributions: number
  interest: number
}

export interface CompoundResult {
  finalBalance: number
  totalContributions: number
  interestEarned: number
  yearly: YearRow[]
}

/** Growth of savings with optional monthly deposits. Interest is credited monthly at the rate equal to the stated compounding. */
export const compoundInterest = (input: CompoundInput): CompoundResult => {
  const { principal, annualRate, years, compoundsPerYear = 12, monthlyContribution = 0 } = input
  requireNotNegative(principal, 'The starting amount')
  requireNotNegative(annualRate, 'The interest rate')
  requireNotNegative(monthlyContribution, 'The monthly deposit')
  requirePositive(compoundsPerYear, 'Compounds per year')
  if (!Number.isFinite(years) || years <= 0 || years > 100)
    throw new ToolError('The time must be between 0 and 100 years.', 'compound-years')

  const monthlyRate = (1 + annualRate / 100 / compoundsPerYear) ** (compoundsPerYear / 12) - 1
  const months = Math.round(years * 12)
  const yearly: YearRow[] = []
  let balance = principal
  let contributed = principal
  for (let month = 1; month <= months; month++) {
    balance = balance * (1 + monthlyRate) + monthlyContribution
    contributed += monthlyContribution
    if (month % 12 === 0 || month === months) {
      yearly.push({
        year: Math.ceil(month / 12),
        balance: roundTo(balance),
        contributions: roundTo(contributed),
        interest: roundTo(balance - contributed),
      })
    }
  }
  return {
    finalBalance: roundTo(balance),
    totalContributions: roundTo(contributed),
    interestEarned: roundTo(balance - contributed),
    yearly,
  }
}

// --- Shopping, tips and pay ------------------------------------------------------------------

export interface DiscountInput {
  price: number
  percentOff: number
  /** A second discount taken after the first. Default 0. */
  extraPercentOff?: number
  /** Sales tax added after the discounts. Default 0. */
  taxPercent?: number
}

export interface DiscountResult {
  salePrice: number
  youSave: number
  tax: number
  total: number
}

/** Price after one or two discounts, plus tax. */
export const applyDiscount = (input: DiscountInput): DiscountResult => {
  const { price, percentOff, extraPercentOff = 0, taxPercent = 0 } = input
  requireNotNegative(price, 'The price')
  for (const [value, name] of [
    [percentOff, 'The discount'],
    [extraPercentOff, 'The second discount'],
  ] as const) {
    if (!(value >= 0 && value <= 100))
      throw new ToolError(`${name} must be between 0% and 100%.`, 'discount-range')
  }
  requireNotNegative(taxPercent, 'Tax')
  const salePrice = price * (1 - percentOff / 100) * (1 - extraPercentOff / 100)
  const tax = salePrice * (taxPercent / 100)
  return {
    salePrice: roundTo(salePrice),
    youSave: roundTo(price - salePrice),
    tax: roundTo(tax),
    total: roundTo(salePrice + tax),
  }
}

export interface TipInput {
  bill: number
  tipPercent: number
  /** People sharing the bill. Default 1. */
  people?: number
  /** Round each person's share up to a whole currency unit. Default false. */
  roundUp?: boolean
}

export interface TipResult {
  tip: number
  total: number
  perPerson: number
  tipPerPerson: number
}

/** Tip and split bill. With `roundUp` the tip grows a little so the shares come out even. */
export const splitBill = (input: TipInput): TipResult => {
  const { bill, tipPercent, people = 1, roundUp = false } = input
  requireNotNegative(bill, 'The bill')
  requireNotNegative(tipPercent, 'The tip')
  if (!Number.isInteger(people) || people < 1)
    throw new ToolError('The number of people must be a whole number, 1 or more.', 'tip-people')
  const rawShare = (bill * (1 + tipPercent / 100)) / people
  const share = roundUp ? Math.ceil(rawShare - 1e-9) : rawShare
  const total = share * people
  return {
    tip: roundTo(total - bill),
    total: roundTo(total),
    perPerson: roundTo(share),
    tipPerPerson: roundTo((total - bill) / people),
  }
}

export type PayPeriod = 'hour' | 'day' | 'week' | 'month' | 'year'

export interface PayInput {
  amount: number
  per: PayPeriod
  /** Default 40. */
  hoursPerWeek?: number
  /** Default 52. */
  weeksPerYear?: number
  /** Flat tax rate in percent to estimate take-home pay. Default 0 (no estimate). */
  taxPercent?: number
}

export type PayTable = Record<PayPeriod, number>

/** Converts pay between hourly, daily, weekly, monthly and yearly. With `taxPercent` the table shows take-home pay. */
export const convertPay = (input: PayInput): { gross: PayTable; net?: PayTable } => {
  const { amount, per, hoursPerWeek = 40, weeksPerYear = 52, taxPercent = 0 } = input
  requireNotNegative(amount, 'The pay')
  requirePositive(hoursPerWeek, 'Hours per week')
  requirePositive(weeksPerYear, 'Weeks per year')
  if (!(taxPercent >= 0 && taxPercent < 100))
    throw new ToolError('The tax rate must be from 0% to under 100%.', 'pay-tax')
  const daysPerWeek = 5
  const hoursPerYear = hoursPerWeek * weeksPerYear
  const yearlyOf: Record<PayPeriod, number> = {
    hour: amount * hoursPerYear,
    day: amount * daysPerWeek * weeksPerYear,
    week: amount * weeksPerYear,
    month: amount * 12,
    year: amount,
  }
  const yearly = yearlyOf[per]
  const table = (factor = 1): PayTable => ({
    hour: roundTo((yearly * factor) / hoursPerYear),
    day: roundTo((yearly * factor) / (daysPerWeek * weeksPerYear)),
    week: roundTo((yearly * factor) / weeksPerYear),
    month: roundTo((yearly * factor) / 12),
    year: roundTo(yearly * factor),
  })
  return taxPercent > 0 ? { gross: table(), net: table(1 - taxPercent / 100) } : { gross: table() }
}

// --- Business margins ------------------------------------------------------------------------

export interface MarginResult {
  profit: number
  /** Profit as a percent of the selling price. */
  marginPercent: number
  /** Profit as a percent of the cost. */
  markupPercent: number
}

/** Profit, margin and markup from a cost and a selling price. */
export const profitMargin = (cost: number, price: number): MarginResult => {
  requireNotNegative(cost, 'The cost')
  requirePositive(price, 'The selling price')
  const profit = price - cost
  return {
    profit: roundTo(profit),
    marginPercent: roundTo((profit / price) * 100),
    markupPercent: cost === 0 ? Number.POSITIVE_INFINITY : roundTo((profit / cost) * 100),
  }
}

/** Selling price that gives a target margin (`margin` percent of the price) on a cost. */
export const priceForMargin = (cost: number, marginPercent: number): number => {
  requireNotNegative(cost, 'The cost')
  if (!(marginPercent >= 0 && marginPercent < 100))
    throw new ToolError('The margin must be from 0% to under 100%.', 'margin-range')
  return roundTo(cost / (1 - marginPercent / 100))
}

export interface BreakEven {
  units: number
  revenue: number
}

/** Units you must sell to cover fixed costs: fixed / (price - variable cost per unit). */
export const breakEven = (
  fixedCosts: number,
  pricePerUnit: number,
  variableCostPerUnit: number,
): BreakEven => {
  requireNotNegative(fixedCosts, 'Fixed costs')
  requireNotNegative(variableCostPerUnit, 'The cost per unit')
  if (pricePerUnit <= variableCostPerUnit)
    throw new ToolError(
      'The price must be higher than the cost per unit, or you never break even.',
      'breakeven-loss',
    )
  const units = Math.ceil(fixedCosts / (pricePerUnit - variableCostPerUnit))
  return { units, revenue: roundTo(units * pricePerUnit) }
}

/** Return on investment in percent: (gain - cost) / cost. */
export const roi = (gain: number, cost: number): number => {
  requirePositive(cost, 'The amount invested')
  return roundTo(((gain - cost) / cost) * 100)
}
