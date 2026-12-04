/** Line tools: remove duplicates, sort, reverse, shuffle, remove empty lines, number lines. */
import { createRandom } from '../random'

export type LineMode = 'dedupe' | 'sort' | 'reverse' | 'shuffle' | 'remove-empty' | 'number'

export interface LineOptions {
  /** `dedupe` and `sort`: tell "Apple" and "apple" apart. Default true. */
  caseSensitive?: boolean
  /** `dedupe`: ignore spaces at the ends of a line when comparing. Default false. */
  trim?: boolean
  /** `sort`: order by letters, by the number at the start of the line, or by line length. Default `alphabetical`. */
  sortBy?: 'alphabetical' | 'numeric' | 'length'
  /** `sort`: largest or last first. Default false. */
  descending?: boolean
  /** `shuffle`: same seed, same order. */
  seed?: number
  /** `number`: first number. Default 1. */
  start?: number
}

const splitLines = (text: string): string[] => (text === '' ? [] : text.split(/\r?\n/u))

/** Keeps the first copy of each line. */
export const dedupeLines = (text: string, options: LineOptions = {}): string => {
  const { caseSensitive = true, trim = false } = options
  const seen = new Set<string>()
  return splitLines(text)
    .filter((line) => {
      const key = trim ? line.trim() : line
      const normalized = caseSensitive ? key : key.toLowerCase()
      if (seen.has(normalized)) return false
      seen.add(normalized)
      return true
    })
    .join('\n')
}

/** Sorts lines. Lines without a number sort after the others in numeric mode. Uses natural language order. */
export const sortLines = (text: string, options: LineOptions = {}): string => {
  const { sortBy = 'alphabetical', descending = false, caseSensitive = true } = options
  const collator = new Intl.Collator(undefined, {
    sensitivity: caseSensitive ? 'variant' : 'base',
    numeric: true,
  })
  const numberOf = (line: string) => {
    const value = Number.parseFloat(line.trim().replace(/,/gu, ''))
    return Number.isNaN(value) ? Number.POSITIVE_INFINITY : value
  }
  const compare =
    sortBy === 'numeric'
      ? (a: string, b: string) => numberOf(a) - numberOf(b) || collator.compare(a, b)
      : sortBy === 'length'
        ? (a: string, b: string) => a.length - b.length || collator.compare(a, b)
        : collator.compare
  const sorted = splitLines(text).sort(compare)
  return (descending ? sorted.reverse() : sorted).join('\n')
}

export const reverseLines = (text: string): string => splitLines(text).reverse().join('\n')

/** Fisher-Yates shuffle of the lines. */
export const shuffleLines = (text: string, options: LineOptions = {}): string => {
  const random = createRandom(options.seed)
  const lines = splitLines(text)
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[lines[i], lines[j]] = [lines[j]!, lines[i]!]
  }
  return lines.join('\n')
}

/** Drops lines that are empty or hold only spaces. */
export const removeEmptyLines = (text: string): string =>
  splitLines(text)
    .filter((line) => line.trim() !== '')
    .join('\n')

/** Puts "1. ", "2. " ... in front of every line. */
export const numberLines = (text: string, options: LineOptions = {}): string => {
  const { start = 1 } = options
  return splitLines(text)
    .map((line, index) => `${start + index}. ${line}`)
    .join('\n')
}

/** Runs one of the line tools by name. */
export const runLineTool = (text: string, mode: LineMode, options: LineOptions = {}): string => {
  switch (mode) {
    case 'dedupe':
      return dedupeLines(text, options)
    case 'sort':
      return sortLines(text, options)
    case 'reverse':
      return reverseLines(text)
    case 'shuffle':
      return shuffleLines(text, options)
    case 'remove-empty':
      return removeEmptyLines(text)
    case 'number':
      return numberLines(text, options)
  }
}
