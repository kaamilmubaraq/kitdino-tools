import { ToolError } from '../../shared/errors'
import {
  addDays,
  allocate,
  calculateInvoice,
  createEmptyInvoice,
  formatMoney,
  nextInvoiceNumber,
} from './index'

describe('calculateInvoice', () => {
  it('adds tax on top, per rate', () => {
    const totals = calculateInvoice({
      currency: 'USD',
      lines: [
        { description: 'Design', quantity: 10, unitPrice: 50, taxRate: 20 },
        { description: 'Book', quantity: 2, unitPrice: 12.5, taxRate: 5 },
        { description: 'Fee', quantity: 1, unitPrice: 100, taxRate: 20 },
      ],
      shipping: 4.99,
    })
    expect(totals.lineAmounts).toEqual([50000, 2500, 10000])
    expect(totals.taxBreakdown).toEqual([
      { rate: 5, base: 2500, tax: 125 },
      { rate: 20, base: 60000, tax: 12000 },
    ])
    expect(totals).toMatchObject({
      linesTotal: 62500,
      netTotal: 62500,
      taxTotal: 12125,
      shipping: 499,
      total: 75124,
      balanceDue: 75124,
    })
  })

  it('splits tax out of prices that already include it', () => {
    const totals = calculateInvoice({
      currency: 'EUR',
      taxMode: 'inclusive',
      lines: [{ description: 'x', quantity: 1, unitPrice: 119, taxRate: 19 }],
    })
    expect(totals.taxBreakdown).toEqual([{ rate: 19, base: 10000, tax: 1900 }])
    expect(totals.total).toBe(11900)
  })

  it('applies a line discount and a percent discount, with exact sums', () => {
    const totals = calculateInvoice({
      currency: 'USD',
      discount: { type: 'percent', value: 10 },
      lines: [
        { description: 'a', quantity: 3, unitPrice: 33.33, discountPercent: 50 },
        { description: 'b', quantity: 1, unitPrice: 10.01 },
      ],
    })
    expect(totals.lineAmounts).toEqual([5000, 1001])
    expect(totals.discount).toBe(600)
    expect(totals.netTotal).toBe(5401)
  })

  it('spreads a fixed discount without losing a cent, and cannot go below zero', () => {
    const lines = [1, 2, 3].map((n) => ({ description: String(n), quantity: 1, unitPrice: 10, taxRate: 10 }))
    const fixed = calculateInvoice({ currency: 'USD', lines, discount: { type: 'amount', value: 1 } })
    expect(fixed.discount).toBe(100)
    expect(fixed.netTotal).toBe(2900)
    const huge = calculateInvoice({ currency: 'USD', lines, discount: { type: 'amount', value: 9999 } })
    expect(huge.total).toBe(0)
  })

  it('rounds half up without floating-point noise', () => {
    const totals = calculateInvoice({
      currency: 'USD',
      lines: [{ description: 'x', quantity: 1, unitPrice: 1.005 }],
    })
    expect(totals.lineAmounts).toEqual([101])
  })

  it('follows the currency decimals and tracks payments', () => {
    const yen = calculateInvoice({
      currency: 'JPY',
      paid: 500,
      lines: [{ description: 'x', quantity: 3, unitPrice: 1000, taxRate: 10 }],
    })
    expect(yen).toMatchObject({ decimals: 0, total: 3300, paid: 500, balanceDue: 2800 })
  })

  it('rejects bad data with plain messages', () => {
    const line = { description: 'x', quantity: 1, unitPrice: 1 }
    expect(() => calculateInvoice({ currency: 'USD', lines: [] })).toThrowError(/at least one line/)
    expect(() => calculateInvoice({ currency: 'ZZZZ', lines: [line] })).toThrowError(ToolError)
    expect(() => calculateInvoice({ currency: 'USD', lines: [{ ...line, quantity: -1 }] })).toThrowError(
      /Line 1/,
    )
    expect(() => calculateInvoice({ currency: 'USD', lines: [{ ...line, taxRate: 120 }] })).toThrowError(
      ToolError,
    )
    expect(() =>
      calculateInvoice({ currency: 'USD', lines: [line], discount: { type: 'percent', value: 101 } }),
    ).toThrowError(ToolError)
    expect(() => calculateInvoice({ currency: 'USD', lines: [line], shipping: -1 })).toThrowError(ToolError)
  })
})

describe('helpers', () => {
  it('allocates in whole units that add up', () => {
    expect(allocate(100, [1, 1, 1])).toEqual([34, 33, 33])
    expect(allocate(0, [5, 5])).toEqual([0, 0])
    expect(allocate(5, [0, 0])).toEqual([0, 0])
  })

  it('formats money for display', () => {
    expect(formatMoney(123456, 'USD')).toBe('$1,234.56')
    expect(formatMoney(5000, 'JPY', 'ja-JP')).toMatch(/5,000/)
  })

  it('counts up invoice numbers', () => {
    expect(nextInvoiceNumber('INV-0042')).toBe('INV-0043')
    expect(nextInvoiceNumber('A9')).toBe('A10')
    expect(nextInvoiceNumber('2026')).toBe('2027')
    expect(nextInvoiceNumber('2026/09-X')).toBe('2026/10-X')
    expect(nextInvoiceNumber('abc')).toBe('abc-1')
    expect(nextInvoiceNumber('')).toBe('INV-0001')
  })

  it('adds days to dates, including month and leap-year ends', () => {
    expect(addDays('2026-12-04', 30)).toBe('2027-01-03')
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
    expect(() => addDays('12/04/2026', 1)).toThrowError(ToolError)
  })

  it('starts a new invoice with a due date', () => {
    expect(createEmptyInvoice({ today: '2026-12-04' })).toMatchObject({
      number: 'INV-0001',
      dueDate: '2027-01-03',
      currency: 'USD',
    })
  })
})
