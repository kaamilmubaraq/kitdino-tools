/**
 * Extractive summary with TextRank (Mihalcea and Tarau, 2004): sentences that share many words with
 * many other sentences are the most central, so they are picked. Nothing is rewritten and no AI is used.
 */
import { STOP_WORDS, splitSentences, splitWords } from '@kitdino/tools/writing/text-stats'

export interface SummaryOptions {
  /** How many sentences to keep. Default 3. */
  sentences?: number
}

const DAMPING = 0.85
const ITERATIONS = 40

/** Content words of a sentence, lowercased, without stop words. */
const contentWords = (sentence: string): Set<string> =>
  new Set(splitWords(sentence.toLowerCase()).filter((word) => !STOP_WORDS.has(word) && /\p{L}/u.test(word)))

/** Share of words two sentences have in common, scaled by their lengths. */
const similarity = (a: Set<string>, b: Set<string>): number => {
  let shared = 0
  for (const word of a) if (b.has(word)) shared++
  return shared === 0 ? 0 : shared / (Math.log(a.size + 1) + Math.log(b.size + 1))
}

/** Picks the most central sentences and returns them in their original order. */
export const summarize = (text: string, options: SummaryOptions = {}): string[] => {
  const { sentences: wanted = 3 } = options
  const sentences = splitSentences(text)
  if (sentences.length <= wanted) return sentences

  const words = sentences.map(contentWords)
  const weights = sentences.map((_, i) =>
    sentences.map((_, j) => (i === j ? 0 : similarity(words[i]!, words[j]!))),
  )
  const totals = weights.map((row) => row.reduce((sum, value) => sum + value, 0))
  let scores = sentences.map(() => 1)
  for (let step = 0; step < ITERATIONS; step++) {
    scores = scores.map((_, i) => {
      let incoming = 0
      for (let j = 0; j < sentences.length; j++)
        if (totals[j]) incoming += (weights[j]![i]! / totals[j]!) * scores[j]!
      return 1 - DAMPING + DAMPING * incoming
    })
  }
  return scores
    .map((score, index) => ({ score, index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, wanted)
    .sort((a, b) => a.index - b.index)
    .map(({ index }) => sentences[index]!)
}
