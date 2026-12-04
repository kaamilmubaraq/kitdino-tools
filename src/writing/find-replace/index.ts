/** Find and replace in text, with plain text or regular expressions. */
import { ToolError } from '../../shared/errors'

export interface ReplaceOptions {
  /** Treat `find` as a regular expression. Default false: it is plain text. */
  regex?: boolean
  caseSensitive?: boolean
  /** Match whole words only (plain text mode). Default false. */
  wholeWord?: boolean
  /** Replace only the first match. Default false: replace all. */
  firstOnly?: boolean
}

export interface ReplaceResult {
  text: string
  /** How many matches were replaced. */
  count: number
}

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')

/** Builds the search pattern. Throws a `ToolError` with a plain message for an invalid regular expression. */
const buildPattern = (find: string, options: ReplaceOptions): RegExp => {
  const { regex = false, caseSensitive = false, wholeWord = false, firstOnly = false } = options
  const source = regex ? find : escapeRegex(find)
  const flags = `u${caseSensitive ? '' : 'i'}${firstOnly ? '' : 'g'}m`
  try {
    return new RegExp(wholeWord ? `\\b(?:${source})\\b` : source, flags)
  } catch {
    throw new ToolError('That regular expression is not valid. Check brackets and escapes.', 'regex-invalid')
  }
}

/** Replaces matches of `find` with `replacement`. In regex mode `$1` and `$&` work in the replacement. */
export const findAndReplace = (
  text: string,
  find: string,
  replacement: string,
  options: ReplaceOptions = {},
): ReplaceResult => {
  if (find === '') return { text, count: 0 }
  const pattern = buildPattern(find, options)
  const count = options.firstOnly ? Number(pattern.test(text)) : [...text.matchAll(pattern)].length
  pattern.lastIndex = 0
  // Plain mode uses a function so a "$" typed by the person stays a "$".
  return {
    text: options.regex ? text.replace(pattern, replacement) : text.replace(pattern, () => replacement),
    count,
  }
}

/** Every match of a pattern with its position, for highlighting. Stops after 10,000 matches. */
export const findMatches = (
  text: string,
  find: string,
  options: ReplaceOptions = {},
): { index: number; text: string }[] => {
  if (find === '') return []
  const pattern = buildPattern(find, { ...options, firstOnly: false })
  const matches: { index: number; text: string }[] = []
  for (const match of text.matchAll(pattern)) {
    if (matches.length >= 10_000) break
    if (match[0] !== '') matches.push({ index: match.index, text: match[0] })
  }
  return matches
}
