/** Counting words, characters, sentences and paragraphs. Works for any script (CJK included). */

let wordSegmenter: Intl.Segmenter | undefined
let graphemeSegmenter: Intl.Segmenter | undefined

/** Words in reading order. Uses the Unicode word rules, so "don't" is one word and Chinese is split. */
export const splitWords = (text: string): string[] => {
  wordSegmenter ??= new Intl.Segmenter('en', { granularity: 'word' })
  const words: string[] = []
  for (const part of wordSegmenter.segment(text)) if (part.isWordLike) words.push(part.segment)
  return words
}

/** Number of user-perceived characters: an emoji with skin tone or a flag counts as one. */
export const countCharacters = (text: string): number => {
  graphemeSegmenter ??= new Intl.Segmenter('en', { granularity: 'grapheme' })
  let count = 0
  for (const _ of graphemeSegmenter.segment(text)) count++
  return count
}

const ABBREVIATIONS = new Set([
  'mr',
  'mrs',
  'ms',
  'dr',
  'prof',
  'sr',
  'jr',
  'st',
  'vs',
  'etc',
  'inc',
  'ltd',
  'co',
  'no',
  'fig',
  'eg',
  'ie',
  'al',
])

/** A full stop after these is not the end of a sentence: "Dr.", "e.g.", or an initial like "J." */
const isAbbreviation = (textBefore: string): boolean => {
  const token = /([\p{L}][\p{L}.]*)\.$/u.exec(textBefore)?.[1]?.replaceAll('.', '').toLowerCase()
  return token !== undefined && (token.length === 1 || ABBREVIATIONS.has(token))
}

/** Splits text into sentences. Handles common abbreviations and quotes after the full stop. */
export const splitSentences = (text: string): string[] => {
  const sentences: string[] = []
  let start = 0
  for (const match of text.matchAll(/[.!?…]+["')\]”’]*(\s+|$)/gu)) {
    const end = match.index + match[0].length
    const isStop = match[0].trimEnd().endsWith('.') && !/[!?…]/u.test(match[0])
    if (isStop && end < text.length && isAbbreviation(text.slice(start, match.index + 1))) continue
    sentences.push(text.slice(start, end).trim())
    start = end
  }
  if (start < text.length) sentences.push(text.slice(start).trim())
  return sentences.filter((sentence) => /[\p{L}\p{N}]/u.test(sentence))
}

/** Paragraphs are blocks of text separated by one or more blank lines. */
export const splitParagraphs = (text: string): string[] =>
  text
    .split(/\r?\n\s*\r?\n/u)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

/** Average adult reading speed for non-fiction on screen (Brysbaert, 2019). */
export const READING_WORDS_PER_MINUTE = 238
/** Comfortable speaking pace for a presentation. */
export const SPEAKING_WORDS_PER_MINUTE = 150

export interface TextCounts {
  characters: number
  charactersNoSpaces: number
  words: number
  sentences: number
  paragraphs: number
  lines: number
  /** Whole seconds to read the text silently. */
  readingSeconds: number
  /** Whole seconds to read the text aloud. */
  speakingSeconds: number
}

/** All the basic counts for a text in one pass. Empty text gives all zeros. */
export const countText = (text: string): TextCounts => {
  const words = splitWords(text).length
  return {
    characters: countCharacters(text),
    charactersNoSpaces: countCharacters(text.replace(/\s/gu, '')),
    words,
    sentences: splitSentences(text).length,
    paragraphs: splitParagraphs(text).length,
    lines: text === '' ? 0 : text.split(/\r?\n/u).length,
    readingSeconds: Math.round((words / READING_WORDS_PER_MINUTE) * 60),
    speakingSeconds: Math.round((words / SPEAKING_WORDS_PER_MINUTE) * 60),
  }
}

/** Where people hit a hard limit. Lengths are in characters. */
export const PLATFORM_LIMITS = {
  'x-post': 280,
  'instagram-caption': 2200,
  'instagram-bio': 150,
  'tiktok-caption': 4000,
  'linkedin-post': 3000,
  'facebook-post': 63206,
  'youtube-title': 100,
  'youtube-description': 5000,
  'sms-single': 160,
  'meta-title': 60,
  'meta-description': 160,
} as const

export type PlatformId = keyof typeof PLATFORM_LIMITS

export interface LimitCheck {
  limit: number
  used: number
  remaining: number
  over: boolean
}

/** How much of a platform's character limit a text uses. */
export const checkLimit = (text: string, platform: PlatformId): LimitCheck => {
  const limit = PLATFORM_LIMITS[platform]
  const used = countCharacters(text)
  return { limit, used, remaining: limit - used, over: used > limit }
}
