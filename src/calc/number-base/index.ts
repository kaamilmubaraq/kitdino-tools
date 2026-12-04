/** Number base converter: binary, octal, decimal, hex and any base from 2 to 36. Whole numbers of any size (BigInt). */
import { ToolError } from '../../shared/errors'

const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz'
const PREFIXES: Record<string, number> = { '0x': 16, '0b': 2, '0o': 8 }

const checkBase = (base: number) => {
  if (!Number.isInteger(base) || base < 2 || base > 36)
    throw new ToolError('A base must be a whole number from 2 to 36.', 'base-range')
}

/** Reads a whole number written in `base`. Accepts a leading minus, spaces or underscores between digits, and 0x / 0b / 0o prefixes. */
export const parseInBase = (text: string, base: number): bigint => {
  checkBase(base)
  let body = text.trim().toLowerCase().replace(/[\s_]/gu, '')
  const negative = body.startsWith('-')
  if (negative || body.startsWith('+')) body = body.slice(1)
  if (PREFIXES[body.slice(0, 2)] === base) body = body.slice(2)
  if (body === '') throw new ToolError('Enter a number to convert.', 'base-empty')
  let value = 0n
  for (const char of body) {
    const digit = DIGITS.indexOf(char)
    if (digit === -1 || digit >= base) {
      throw new ToolError(`"${char}" is not a digit in base ${base}.`, 'base-bad-digit')
    }
    value = value * BigInt(base) + BigInt(digit)
  }
  return negative ? -value : value
}

/** Writes a whole number in `base`, in lowercase. */
export const formatInBase = (value: bigint, base: number): string => value.toString(base)

/** Converts text from one base to another. */
export const convertBase = (text: string, from: number, to: number): string => {
  checkBase(to)
  return formatInBase(parseInBase(text, from), to)
}

export interface BaseTable {
  binary: string
  octal: string
  decimal: string
  hex: string
}

/** A number in the four common bases. */
export const baseTable = (text: string, from: number): BaseTable => {
  const value = parseInBase(text, from)
  return {
    binary: value.toString(2),
    octal: value.toString(8),
    decimal: value.toString(10),
    hex: value.toString(16),
  }
}
