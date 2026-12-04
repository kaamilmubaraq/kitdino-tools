import { ToolError } from '../../shared/errors'

/** A fraction with whole-number parts. The denominator is always positive. */
export interface Fraction {
  numerator: bigint
  denominator: bigint
}

export type FractionOperation = 'add' | 'subtract' | 'multiply' | 'divide'

const gcd = (a: bigint, b: bigint): bigint => {
  let [x, y] = [a < 0n ? -a : a, b < 0n ? -b : b]
  while (y) [x, y] = [y, x % y]
  return x
}

/** Lowest terms with a positive denominator. */
export const simplify = ({ numerator, denominator }: Fraction): Fraction => {
  if (denominator === 0n) throw new ToolError('The denominator cannot be 0.', 'fraction-zero-denominator')
  const divisor = gcd(numerator, denominator) || 1n
  const sign = denominator < 0n ? -1n : 1n
  return { numerator: (sign * numerator) / divisor, denominator: (sign * denominator) / divisor }
}

/** Reads "3/4", "-1 1/2" (mixed number), "5" or "0.75". */
export const parseFraction = (text: string): Fraction => {
  const value = text.trim()
  const fail = () => new ToolError(`"${text}" is not a fraction. Try 3/4, 1 1/2 or 0.75.`, 'fraction-invalid')
  let match = /^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/u.exec(value)
  if (match) {
    const [, sign, whole, top, bottom] = match
    return simplify({
      numerator: BigInt(`${sign}1`) * (BigInt(whole!) * BigInt(bottom!) + BigInt(top!)),
      denominator: BigInt(bottom!),
    })
  }
  match = /^(-?\d+)\s*\/\s*(-?\d+)$/u.exec(value)
  if (match) return simplify({ numerator: BigInt(match[1]!), denominator: BigInt(match[2]!) })
  match = /^(-?)(\d*)(?:\.(\d+))?$/u.exec(value)
  if (match && (match[2] || match[3])) {
    const decimals = match[3] ?? ''
    return simplify({
      numerator: BigInt(`${match[1]}${match[2] || '0'}${decimals}`),
      denominator: 10n ** BigInt(decimals.length),
    })
  }
  throw fail()
}

export interface FractionResult {
  fraction: Fraction
  /** "3/4", or "2" when the denominator is 1. */
  text: string
  /** "1 1/2" for improper fractions, otherwise the same as `text`. */
  mixed: string
  decimal: number
}

const describe = (fraction: Fraction): FractionResult => {
  const { numerator, denominator } = fraction
  const text = denominator === 1n ? String(numerator) : `${numerator}/${denominator}`
  const abs = numerator < 0n ? -numerator : numerator
  const whole = abs / denominator
  const mixed =
    denominator === 1n || whole === 0n
      ? text
      : `${numerator < 0n ? '-' : ''}${whole} ${abs % denominator}/${denominator}`
  return { fraction, text, mixed, decimal: Number(numerator) / Number(denominator) }
}

/** Adds, subtracts, multiplies or divides two fractions and simplifies the answer. */
export const calculateFractions = (a: string, operation: FractionOperation, b: string): FractionResult => {
  const x = parseFraction(a)
  const y = parseFraction(b)
  switch (operation) {
    case 'add':
      return describe(
        simplify({
          numerator: x.numerator * y.denominator + y.numerator * x.denominator,
          denominator: x.denominator * y.denominator,
        }),
      )
    case 'subtract':
      return describe(
        simplify({
          numerator: x.numerator * y.denominator - y.numerator * x.denominator,
          denominator: x.denominator * y.denominator,
        }),
      )
    case 'multiply':
      return describe(
        simplify({ numerator: x.numerator * y.numerator, denominator: x.denominator * y.denominator }),
      )
    case 'divide':
      if (y.numerator === 0n) throw new ToolError('You cannot divide by zero.', 'fraction-divide-zero')
      return describe(
        simplify({ numerator: x.numerator * y.denominator, denominator: x.denominator * y.numerator }),
      )
  }
}

/** Simplifies one fraction and shows it as a mixed number and a decimal. */
export const simplifyFraction = (text: string): FractionResult => describe(parseFraction(text))
