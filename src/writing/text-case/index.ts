/**
 * Text case conversion: UPPER, lower, Title, Sentence, camelCase, snake_case, kebab-case and more.
 * Prose modes work on the whole text; code modes (camel, snake, kebab...) convert each line on its own.
 */

export const CASE_MODES = [
  'upper',
  'lower',
  'title',
  'capitalize',
  'sentence',
  'alternating',
  'inverse',
  'camel',
  'pascal',
  'snake',
  'constant',
  'kebab',
  'dot',
  'path',
  'train',
] as const

export type CaseMode = (typeof CASE_MODES)[number]

/** Words kept lowercase inside a title (AP and Chicago agree on this short list). */
const SMALL_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'but',
  'by',
  'for',
  'if',
  'in',
  'nor',
  'of',
  'on',
  'or',
  'per',
  'so',
  'the',
  'to',
  'up',
  'via',
  'yet',
  'vs',
])

const upperFirst = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()

/** Splits "someHTTPValue-and_more words" into ["some", "HTTP", "Value", "and", "more", "words"]. */
export const splitIdentifierWords = (text: string): string[] =>
  text
    .replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .match(/[\p{L}\p{N}]+/gu) ?? []

/** Capitalises the first letter of every word, after hyphens and quotes too. The rest becomes lowercase. */
const capitalizeWords = (text: string): string =>
  text
    .toLowerCase()
    .replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (_, lead: string, letter: string) => lead + letter.toUpperCase())

/** Acronyms (NASA) and words with inner capitals (iPhone) are kept as typed in a title. */
const keepsOwnCase = (word: string): boolean => /^\p{Lu}{2,}$/u.test(word) || /^.+\p{Lu}/u.test(word)

/** Title case: capitalises words except short articles, conjunctions and prepositions in the middle. */
const toTitle = (text: string): string => {
  // ALL-CAPS input has no acronyms worth keeping, so it is lowercased first.
  const parts = (text === text.toUpperCase() ? text.toLowerCase() : text).split(/(\s+)/u)
  const wordIndexes = parts.flatMap((part, index) => (/[\p{L}\p{N}]/u.test(part) ? [index] : []))
  return parts
    .map((part, index) => {
      const position = wordIndexes.indexOf(index)
      if (position === -1) return part
      const previous = parts[wordIndexes[position - 1] ?? -1] ?? ''
      const bare = part.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
      const isEdge = position === 0 || position === wordIndexes.length - 1
      if (SMALL_WORDS.has(bare) && !isEdge && !/[:?!.—–]$/u.test(previous)) return part.toLowerCase()
      return keepsOwnCase(part) ? part : capitalizeWords(part)
    })
    .join('')
}

/** Lowercases everything, then capitalises the first letter of each sentence and the word "I". */
const toSentence = (text: string): string =>
  text
    .toLowerCase()
    .replace(/(^|[.!?]\s+|\n\s*)(\p{L})/gu, (_, lead: string, letter: string) => lead + letter.toUpperCase())
    .replace(/\bi(?=['’]|\b)/gu, (match, offset: number, whole: string) =>
      /[\p{L}\p{N}]/u.test(whole[offset - 1] ?? '') ? match : 'I',
    )

const toAlternating = (text: string): string => {
  let upper = false
  return [...text]
    .map((char) => {
      if (!/\p{L}/u.test(char)) return char
      upper = !upper
      return upper ? char.toLowerCase() : char.toUpperCase()
    })
    .join('')
}

const toInverse = (text: string): string =>
  [...text].map((char) => (char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase())).join('')

const joinWords = (words: string[], mode: CaseMode): string => {
  switch (mode) {
    case 'camel':
      return words.map((word, i) => (i === 0 ? word.toLowerCase() : upperFirst(word))).join('')
    case 'pascal':
      return words.map(upperFirst).join('')
    case 'snake':
      return words.join('_').toLowerCase()
    case 'constant':
      return words.join('_').toUpperCase()
    case 'kebab':
      return words.join('-').toLowerCase()
    case 'dot':
      return words.join('.').toLowerCase()
    case 'path':
      return words.join('/').toLowerCase()
    default:
      return words.map(upperFirst).join('-')
  }
}

/** Converts `text` to the given case. Never throws; text without letters comes back unchanged. */
export const convertCase = (text: string, mode: CaseMode): string => {
  switch (mode) {
    case 'upper':
      return text.toUpperCase()
    case 'lower':
      return text.toLowerCase()
    case 'capitalize':
      return capitalizeWords(text)
    case 'title':
      return toTitle(text)
    case 'sentence':
      return toSentence(text)
    case 'alternating':
      return toAlternating(text)
    case 'inverse':
      return toInverse(text)
    default:
      return text
        .split('\n')
        .map((line) => joinWords(splitIdentifierWords(line), mode))
        .join('\n')
  }
}
