import { ToolError } from '../../shared/errors'

/** The data model and maths of an invoice. Drawing it (PDF, print) happens elsewhere. */

export interface InvoiceParty {
  name: string
  address?: string
  email?: string
  /** VAT, GST or other tax number. */
  taxId?: string
}

export interface InvoiceLine {
  description: string
  /** Can have decimals, such as 1.5 hours. */
  quantity: number
  /** Price of one unit in the invoice currency, such as 12.5. */
  unitPrice: number
  /** Tax rate in percent for this line, such as 20. Default 0. */
  taxRate?: number
  /** Discount on this line in percent. Default 0. */
  discountPercent?: number
}

export interface InvoiceDiscount {
  type: 'percent' | 'amount'
  value: number
}

export interface Invoice {
  number: string
  /** `YYYY-MM-DD` */
  issueDate: string
  /** `YYYY-MM-DD` */
  dueDate?: string
  /** ISO 4217 code such as `USD`, `EUR`, `JPY`. */
  currency: string
  seller: InvoiceParty
  buyer: InvoiceParty
  lines: InvoiceLine[]
  /** Discount on the whole invoice, spread fairly across the lines. */
  discount?: InvoiceDiscount
  /** Delivery cost, not taxed. Default 0. */
  shipping?: number
  /** Do the unit prices already include tax? Default `exclusive` (tax is added on top). */
  taxMode?: 'exclusive' | 'inclusive'
  /** Amount already paid. */
  paid?: number
  notes?: string
  paymentTerms?: string
}

export interface TaxBreakdownRow {
  /** Percent. */
  rate: number
  /** Amount the tax is charged on, in minor units. */
  base: number
  /** Tax amount, in minor units. */
  tax: number
}

/** All money below is in minor units (cents, pence, yen) so no rounding drift can creep in. */
export interface InvoiceTotals {
  currency: string
  /** Digits after the decimal point for this currency (2 for USD, 0 for JPY). */
  decimals: number
  /** One entry per line: its amount after the line discount (net, or gross when prices include tax). */
  lineAmounts: number[]
  linesTotal: number
  discount: number
  /** After discount, before tax. */
  netTotal: number
  taxBreakdown: TaxBreakdownRow[]
  taxTotal: number
  shipping: number
  total: number
  paid: number
  balanceDue: number
}

function currencyDecimals(currency: string): number {
  try {
    return (
      new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ??
      2
    )
  } catch (cause) {
    throw new ToolError(
      `"${currency}" is not a currency code. Use a code like USD, EUR or GBP.`,
      'invoice-currency',
      { cause },
    )
  }
}

/** Rounds half away from zero after removing floating-point noise (so 1.005 becomes 1.01). */
const roundMoney = (value: number) => Math.sign(value) * Math.round(Math.abs(Number(value.toPrecision(12))))

const toMinor = (amount: number, decimals: number) => roundMoney(amount * 10 ** decimals)

/** Splits `amount` over `weights` in whole units so the parts add up exactly (largest remainder method). */
export function allocate(amount: number, weights: readonly number[]): number[] {
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  if (total === 0) return weights.map(() => 0)
  const exact = weights.map((weight) => (amount * weight) / total)
  const parts = exact.map(Math.floor)
  let remainder = amount - parts.reduce((sum, part) => sum + part, 0)
  const order = exact
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction)
  for (const { index } of order) {
    if (remainder <= 0) break
    parts[index]!++
    remainder--
  }
  return parts
}

function check(invoice: Pick<Invoice, 'lines' | 'discount' | 'shipping' | 'paid'>) {
  if (invoice.lines.length === 0)
    throw new ToolError('Add at least one line to the invoice.', 'invoice-no-lines')
  invoice.lines.forEach((line, index) => {
    const where = `Line ${index + 1}`
    if (!Number.isFinite(line.quantity) || line.quantity < 0)
      throw new ToolError(`${where}: the quantity must be 0 or more.`, 'invoice-quantity')
    if (!Number.isFinite(line.unitPrice) || line.unitPrice < 0)
      throw new ToolError(`${where}: the price must be 0 or more.`, 'invoice-price')
    if (!((line.taxRate ?? 0) >= 0 && (line.taxRate ?? 0) <= 100))
      throw new ToolError(`${where}: the tax rate must be from 0 to 100%.`, 'invoice-tax')
    if (!((line.discountPercent ?? 0) >= 0 && (line.discountPercent ?? 0) <= 100))
      throw new ToolError(`${where}: the discount must be from 0 to 100%.`, 'invoice-discount')
  })
  const { discount } = invoice
  if (discount && (!(discount.value >= 0) || (discount.type === 'percent' && discount.value > 100))) {
    throw new ToolError('The discount must be 0 or more, and at most 100%.', 'invoice-discount')
  }
  if (!(invoice.shipping === undefined || invoice.shipping >= 0))
    throw new ToolError('Shipping cannot be negative.', 'invoice-shipping')
  if (!(invoice.paid === undefined || invoice.paid >= 0))
    throw new ToolError('The paid amount cannot be negative.', 'invoice-paid')
}

/** Works out every total of an invoice: discounts, tax per rate, shipping, amount paid and balance. */
export function calculateInvoice(
  invoice: Pick<Invoice, 'currency' | 'lines' | 'discount' | 'shipping' | 'taxMode' | 'paid'>,
): InvoiceTotals {
  check(invoice)
  const decimals = currencyDecimals(invoice.currency)
  const inclusive = invoice.taxMode === 'inclusive'
  const lineAmounts = invoice.lines.map((line) =>
    roundMoney(line.quantity * toMinor(line.unitPrice, decimals) * (1 - (line.discountPercent ?? 0) / 100)),
  )
  const linesTotal = lineAmounts.reduce((sum, amount) => sum + amount, 0)
  const { discount } = invoice
  const discountAmount = !discount
    ? 0
    : Math.min(
        linesTotal,
        discount.type === 'percent'
          ? roundMoney((linesTotal * discount.value) / 100)
          : toMinor(discount.value, decimals),
      )
  const afterDiscount = allocate(discountAmount, lineAmounts).map(
    (share, index) => lineAmounts[index]! - share,
  )

  // Tax is worked out once per rate, as invoices usually must show it.
  const groups = new Map<number, number>()
  invoice.lines.forEach((line, index) => {
    const rate = line.taxRate ?? 0
    groups.set(rate, (groups.get(rate) ?? 0) + afterDiscount[index]!)
  })
  const taxBreakdown = [...groups]
    .sort(([a], [b]) => a - b)
    .map(([rate, amount]): TaxBreakdownRow => {
      const tax = inclusive
        ? amount - roundMoney(amount / (1 + rate / 100))
        : roundMoney((amount * rate) / 100)
      return { rate, base: inclusive ? amount - tax : amount, tax }
    })
  const taxTotal = taxBreakdown.reduce((sum, row) => sum + row.tax, 0)
  const netTotal = taxBreakdown.reduce((sum, row) => sum + row.base, 0)
  const shipping = toMinor(invoice.shipping ?? 0, decimals)
  const total = netTotal + taxTotal + shipping
  const paid = toMinor(invoice.paid ?? 0, decimals)
  return {
    currency: invoice.currency,
    decimals,
    lineAmounts,
    linesTotal,
    discount: discountAmount,
    netTotal,
    taxBreakdown,
    taxTotal,
    shipping,
    total,
    paid,
    balanceDue: total - paid,
  }
}

/** Formats an amount in minor units for display, for example `123456` in USD as `$1,234.56`. */
export function formatMoney(minorUnits: number, currency: string, locale = 'en'): string {
  const decimals = currencyDecimals(currency)
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(minorUnits / 10 ** decimals)
}

/** The next invoice number: `INV-0042` becomes `INV-0043`, `A9` becomes `A10`, `2026` becomes `2027`. */
export function nextInvoiceNumber(previous: string): string {
  const match = /^(.*?)(\d+)(\D*)$/.exec(previous.trim())
  if (!match) return previous.trim() === '' ? 'INV-0001' : `${previous.trim()}-1`
  const [, prefix, digits, suffix] = match
  return `${prefix}${String(Number(digits) + 1).padStart(digits!.length, '0')}${suffix}`
}

/** Adds days to a `YYYY-MM-DD` date, for due dates (net 30 and so on). */
export function addDays(date: string, days: number): string {
  const parsed = new Date(`${date}T00:00:00Z`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime())) {
    throw new ToolError('Dates must be written like 2026-12-31.', 'invoice-date')
  }
  parsed.setUTCDate(parsed.getUTCDate() + days)
  return parsed.toISOString().slice(0, 10)
}

/** A blank invoice to start from. */
export function createEmptyInvoice(options: { currency?: string; today?: string } = {}): Invoice {
  const today = options.today ?? new Date().toISOString().slice(0, 10)
  return {
    number: 'INV-0001',
    issueDate: today,
    dueDate: addDays(today, 30),
    currency: options.currency ?? 'USD',
    seller: { name: '' },
    buyer: { name: '' },
    lines: [{ description: '', quantity: 1, unitPrice: 0, taxRate: 0 }],
    taxMode: 'exclusive',
  }
}
