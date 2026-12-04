import { splitSentences, splitWords } from './count'

/** Estimates English syllables in one word. Good enough for readability scores (within a few percent). */
export const countSyllables = (word: string): number => {
  const letters = word.toLowerCase().replace(/[^a-z]/gu, '')
  if (letters.length <= 3) return letters ? 1 : 0
  const trimmed = letters.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/u, '').replace(/^y/u, '')
  return Math.max(1, trimmed.match(/[aeiouy]+/gu)?.length ?? 1)
}

export type ReadingLevel =
  | 'very-easy'
  | 'easy'
  | 'fairly-easy'
  | 'standard'
  | 'fairly-difficult'
  | 'difficult'
  | 'very-difficult'

/** Flesch reading ease bands (Flesch, 1948). */
export const readingLevel = (fleschReadingEase: number): ReadingLevel => {
  if (fleschReadingEase >= 90) return 'very-easy'
  if (fleschReadingEase >= 80) return 'easy'
  if (fleschReadingEase >= 70) return 'fairly-easy'
  if (fleschReadingEase >= 60) return 'standard'
  if (fleschReadingEase >= 50) return 'fairly-difficult'
  if (fleschReadingEase >= 30) return 'difficult'
  return 'very-difficult'
}

const BE_VERBS = 'am|is|are|was|were|be|been|being'
const IRREGULAR_PARTICIPLES =
  'done|made|seen|given|taken|written|known|shown|built|found|held|kept|left|lost|paid|sent|sold|told|' +
  'thought|brought|bought|caught|taught|begun|broken|chosen|driven|eaten|fallen|forgotten|hidden|spoken|' +
  'stolen|thrown|worn|won|read|set|put|cut|hit|run|sung|drawn|grown|flown|torn|sworn|understood'
const PASSIVE = new RegExp(
  `\\b(?:${BE_VERBS})\\s+(?:\\w+ly\\s+)?(?:\\w{2,}ed|${IRREGULAR_PARTICIPLES})\\b`,
  'iu',
)

export interface Readability {
  words: number
  sentences: number
  syllables: number
  /** Words with three or more syllables. */
  complexWords: number
  /** 0-100 and above; higher is easier. */
  fleschReadingEase: number
  level: ReadingLevel
  /** US school grade needed to follow the text. */
  fleschKincaidGrade: number
  gunningFog: number
  colemanLiau: number
  automatedReadability: number
  smog: number
  /** Sentences that look like they use the passive voice. A hint, not a grammar check. */
  passiveSentences: string[]
}

const round = (value: number): number => Math.round(value * 10) / 10

/** Readability scores for English text. Returns zeros for text with no words or sentences. */
export const analyzeReadability = (text: string): Readability => {
  const words = splitWords(text).filter((word) => /\p{L}/u.test(word))
  const sentences = splitSentences(text)
  const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0)
  const complexWords = words.filter((word) => countSyllables(word) >= 3).length
  const letters = words.reduce((sum, word) => sum + word.replace(/[^\p{L}\p{N}]/gu, '').length, 0)
  const passiveSentences = sentences.filter((sentence) => PASSIVE.test(sentence))

  if (words.length === 0 || sentences.length === 0) {
    return {
      words: words.length,
      sentences: sentences.length,
      syllables,
      complexWords,
      fleschReadingEase: 0,
      level: 'very-difficult',
      fleschKincaidGrade: 0,
      gunningFog: 0,
      colemanLiau: 0,
      automatedReadability: 0,
      smog: 0,
      passiveSentences,
    }
  }

  const wordsPerSentence = words.length / sentences.length
  const syllablesPerWord = syllables / words.length
  const ease = 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord
  return {
    words: words.length,
    sentences: sentences.length,
    syllables,
    complexWords,
    fleschReadingEase: round(ease),
    level: readingLevel(ease),
    fleschKincaidGrade: round(0.39 * wordsPerSentence + 11.8 * syllablesPerWord - 15.59),
    gunningFog: round(0.4 * (wordsPerSentence + (100 * complexWords) / words.length)),
    colemanLiau: round(
      0.0588 * ((letters / words.length) * 100) - 0.296 * ((sentences.length / words.length) * 100) - 15.8,
    ),
    automatedReadability: round(4.71 * (letters / words.length) + 0.5 * wordsPerSentence - 21.43),
    smog: round(1.043 * Math.sqrt(complexWords * (30 / sentences.length)) + 3.1291),
    passiveSentences,
  }
}
