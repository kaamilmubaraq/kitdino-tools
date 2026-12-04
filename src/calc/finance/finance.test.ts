import { ToolError } from '../../shared/errors'
import {
  applyDiscount,
  breakEven,
  calculateLoan,
  calculateMortgage,
  compoundInterest,
  convertPay,
  priceForMargin,
  profitMargin,
  roi,
  splitBill,
} from './index'

describe('calculateLoan', () => {
  it('matches the standard payment formula', () => {
    const loan = calculateLoan({ principal: 200_000, annualRate: 6, months: 360 })
    expect(loan.monthlyPayment).toBe(1199.1)
    expect(loan.totalInterest).toBeCloseTo(231_676, -1)
    expect(loan.schedule).toHaveLength(360)
    expect(loan.schedule[0]).toMatchObject({ month: 1, interest: 1000, principal: 199.1, balance: 199_800.9 })
    expect(loan.schedule.at(-1)!.balance).toBe(0)
  })

  it('handles zero interest', () => {
    const loan = calculateLoan({ principal: 1200, annualRate: 0, months: 12 })
    expect(loan).toMatchObject({ monthlyPayment: 100, totalInterest: 0, totalPaid: 1200 })
  })

  it('finishes sooner with extra payments', () => {
    const base = calculateLoan({ principal: 10_000, annualRate: 5, months: 60 })
    const extra = calculateLoan({ principal: 10_000, annualRate: 5, months: 60, extraMonthly: 100 })
    expect(extra.monthsToPayOff).toBeLessThan(base.monthsToPayOff)
    expect(extra.totalInterest).toBeLessThan(base.totalInterest)
  })

  it('rejects bad input', () => {
    expect(() => calculateLoan({ principal: 0, annualRate: 5, months: 12 })).toThrow(ToolError)
    expect(() => calculateLoan({ principal: 100, annualRate: -1, months: 12 })).toThrow(ToolError)
    expect(() => calculateLoan({ principal: 100, annualRate: 5, months: 12.5 })).toThrow(ToolError)
  })
})

describe('calculateMortgage', () => {
  it('adds tax, insurance and fees', () => {
    const result = calculateMortgage({
      homePrice: 300_000,
      downPayment: 60_000,
      annualRate: 6,
      years: 30,
      propertyTaxYearly: 3600,
      insuranceYearly: 1200,
      hoaMonthly: 50,
    })
    expect(result.loanAmount).toBe(240_000)
    expect(result.principalAndInterest).toBe(1438.92)
    expect(result.monthlyExtras).toBe(450)
    expect(result.totalMonthly).toBe(1888.92)
  })

  it('needs a down payment smaller than the price', () => {
    expect(() => calculateMortgage({ homePrice: 100, downPayment: 100, annualRate: 5, years: 10 })).toThrow(
      ToolError,
    )
  })
})

describe('compoundInterest', () => {
  it('grows a lump sum', () => {
    const result = compoundInterest({ principal: 10_000, annualRate: 5, years: 10 })
    expect(result.finalBalance).toBe(16_470.09)
    expect(result.yearly).toHaveLength(10)
    expect(
      compoundInterest({ principal: 1000, annualRate: 10, years: 2, compoundsPerYear: 1 }).finalBalance,
    ).toBe(1210)
  })

  it('adds monthly contributions', () => {
    const result = compoundInterest({ principal: 0, annualRate: 0, years: 1, monthlyContribution: 100 })
    expect(result).toMatchObject({ finalBalance: 1200, totalContributions: 1200, interestEarned: 0 })
    expect(
      compoundInterest({ principal: 0, annualRate: 6, years: 10, monthlyContribution: 200 }).finalBalance,
    ).toBeGreaterThan(24_000)
  })

  it('rejects silly time spans', () => {
    expect(() => compoundInterest({ principal: 1, annualRate: 1, years: 0 })).toThrow(ToolError)
  })
})

describe('shopping and pay', () => {
  it('applies discounts and tax', () => {
    expect(applyDiscount({ price: 80, percentOff: 25 })).toEqual({
      salePrice: 60,
      youSave: 20,
      tax: 0,
      total: 60,
    })
    expect(applyDiscount({ price: 100, percentOff: 20, extraPercentOff: 10, taxPercent: 8 })).toEqual({
      salePrice: 72,
      youSave: 28,
      tax: 5.76,
      total: 77.76,
    })
    expect(() => applyDiscount({ price: 10, percentOff: 120 })).toThrow(ToolError)
  })

  it('splits a bill', () => {
    expect(splitBill({ bill: 100, tipPercent: 20, people: 3 })).toEqual({
      tip: 20,
      total: 120,
      perPerson: 40,
      tipPerPerson: 6.67,
    })
    expect(splitBill({ bill: 87.5, tipPercent: 18, people: 4, roundUp: true })).toMatchObject({
      perPerson: 26,
      total: 104,
      tip: 16.5,
    })
    expect(() => splitBill({ bill: 10, tipPercent: 10, people: 0 })).toThrow(ToolError)
  })

  it('converts pay between periods', () => {
    expect(convertPay({ amount: 25, per: 'hour' }).gross).toEqual({
      hour: 25,
      day: 200,
      week: 1000,
      month: 4333.33,
      year: 52_000,
    })
    expect(convertPay({ amount: 60_000, per: 'year', taxPercent: 20 }).net?.year).toBe(48_000)
    expect(() => convertPay({ amount: 1, per: 'hour', hoursPerWeek: 0 })).toThrow(ToolError)
  })
})

describe('business margins', () => {
  it('computes profit, margin and markup', () => {
    expect(profitMargin(60, 100)).toEqual({ profit: 40, marginPercent: 40, markupPercent: 66.67 })
    expect(priceForMargin(60, 40)).toBe(100)
    expect(() => profitMargin(10, 0)).toThrow(ToolError)
  })

  it('finds break-even and ROI', () => {
    expect(breakEven(5000, 25, 15)).toEqual({ units: 500, revenue: 12_500 })
    expect(() => breakEven(1000, 10, 10)).toThrow(ToolError)
    expect(roi(1500, 1000)).toBe(50)
  })
})
