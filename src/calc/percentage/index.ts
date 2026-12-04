/** Percentage calculator: every common "what percent" question in one function. */
import { ToolError } from '../../shared/errors'
import { roundSignificant } from '../shared'

export const PERCENTAGE_MODES = [
  'of',
  'what-percent',
  'of-what',
  'change',
  'increase',
  'decrease',
  'difference',
] as const
export type PercentageMode = (typeof PERCENTAGE_MODES)[number]

export interface PercentageResult {
  value: number
  /** The calculation written out with your numbers, for showing the working. */
  working: string
}

const fmt = (n: number): string => String(roundSignificant(n, 10))

/**
 * Answers one percentage question. What `a` and `b` mean depends on the mode:
 * - `of`: a% of b
 * - `what-percent`: a is what percent of b
 * - `of-what`: a is b% of what number
 * - `change`: percent change from a to b
 * - `increase` / `decrease`: a raised or lowered by b percent
 * - `difference`: percent difference between a and b (relative to their average)
 */
export const percentage = (mode: PercentageMode, a: number, b: number): PercentageResult => {
  if (!Number.isFinite(a) || !Number.isFinite(b))
    throw new ToolError('Enter numbers in both fields.', 'percent-bad-number')
  const result = (value: number, working: string): PercentageResult => ({
    value: roundSignificant(value, 10),
    working,
  })
  switch (mode) {
    case 'of':
      return result((a / 100) * b, `${fmt(a)} / 100 x ${fmt(b)}`)
    case 'what-percent':
      if (b === 0) throw new ToolError('You cannot take a percentage of 0.', 'percent-zero')
      return result((a / b) * 100, `${fmt(a)} / ${fmt(b)} x 100`)
    case 'of-what':
      if (b === 0) throw new ToolError('0% of anything is 0, so the number cannot be found.', 'percent-zero')
      return result((a * 100) / b, `${fmt(a)} / (${fmt(b)} / 100)`)
    case 'change':
      if (a === 0)
        throw new ToolError(
          'A change from 0 has no percentage. Try a different starting number.',
          'percent-zero',
        )
      return result(((b - a) / Math.abs(a)) * 100, `(${fmt(b)} - ${fmt(a)}) / |${fmt(a)}| x 100`)
    case 'increase':
      return result(a * (1 + b / 100), `${fmt(a)} x (1 + ${fmt(b)} / 100)`)
    case 'decrease':
      return result(a * (1 - b / 100), `${fmt(a)} x (1 - ${fmt(b)} / 100)`)
    case 'difference':
      if (a + b === 0) throw new ToolError('The two numbers cannot add up to 0.', 'percent-zero')
      return result(
        (Math.abs(a - b) / ((Math.abs(a) + Math.abs(b)) / 2)) * 100,
        `|${fmt(a)} - ${fmt(b)}| / ((|${fmt(a)}| + |${fmt(b)}|) / 2) x 100`,
      )
  }
}
