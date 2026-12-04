/** Pull emails, links, numbers, hashtags, @mentions and phone numbers out of any text. */

export type ExtractKind = 'emails' | 'urls' | 'numbers' | 'hashtags' | 'mentions' | 'phones'

export interface ExtractOptions {
  /** Keep only the first copy of each match. Default false. */
  unique?: boolean
  /** Sort the matches alphabetically. Default false: keep the order of the text. */
  sort?: boolean
}

const PATTERNS: Record<ExtractKind, RegExp> = {
  emails: /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)*\.\p{L}{2,}/gu,
  urls: /\b(?:https?:\/\/|www\.)[^\s<>"'`]+/giu,
  numbers: /-?\d[\d,]*(?:\.\d+)?/gu,
  hashtags: /(?<![\p{L}\p{N}_&#])#[\p{L}\p{N}_]+/gu,
  mentions: /(?<![\p{L}\p{N}_@.])@[\p{L}\p{N}_]+(?:\.[\p{L}\p{N}_]+)*/gu,
  phones: /(?<![\d\w])\+?\d[\d\s().-]{5,}\d(?!\d)/gu,
}

/** Drops punctuation that belongs to the sentence, not to the link: "see https://a.com/x)." */
const trimLink = (url: string): string => {
  let result = url.replace(/[.,;:!?'"]+$/u, '')
  while (result.endsWith(')') && (result.match(/\(/gu)?.length ?? 0) < (result.match(/\)/gu)?.length ?? 0)) {
    result = result.slice(0, -1).replace(/[.,;:!?'"]+$/u, '')
  }
  return result
}

/** Phone numbers have 7 to 15 digits (the ITU limit); anything else is a date, a code or a price. */
const looksLikePhone = (value: string): boolean => {
  const digits = value.replace(/\D/gu, '').length
  return digits >= 7 && digits <= 15
}

/** Finds every match of one kind, in the order of the text. */
export const extract = (text: string, kind: ExtractKind, options: ExtractOptions = {}): string[] => {
  let matches = (text.match(PATTERNS[kind]) ?? []).map((match) => match.trim())
  if (kind === 'urls') matches = matches.map(trimLink)
  if (kind === 'phones') matches = matches.filter(looksLikePhone)
  if (options.unique) matches = [...new Set(matches)]
  return options.sort ? matches.sort((a, b) => a.localeCompare(b)) : matches
}
