import { splitWords } from './count'

/** Common English words that say nothing about a topic. */
export const STOP_WORDS: ReadonlySet<string> = new Set(
  (
    'a about above after again all also am an and any are as at be because been before being below between both but by ' +
    'can could did do does doing down during each few for from further had has have having he her here hers him his how ' +
    'i if in into is it its just me more most my no nor not now of off on once only or other our out over own same she ' +
    'should so some such than that the their them then there these they this those through to too under until up very ' +
    'was we were what when where which while who whom why will with would you your yours'
  ).split(' '),
)

export interface KeywordOptions {
  /** Words per phrase: 1 for single words, 2 or 3 for phrases. Default 1. */
  phraseLength?: 1 | 2 | 3
  /** Skip phrases that start or end with a stop word. Default true. */
  ignoreStopWords?: boolean
  /** Hide phrases used fewer times than this. Default 2. */
  minCount?: number
  /** Most results to return. Default 25. */
  limit?: number
}

export interface Keyword {
  phrase: string
  count: number
  /** Share of all phrases of this length, in percent, two decimals. */
  density: number
}

/** The most repeated words or phrases in a text, with how often each appears. */
export const keywordDensity = (text: string, options: KeywordOptions = {}): Keyword[] => {
  const { phraseLength = 1, ignoreStopWords = true, minCount = 2, limit = 25 } = options
  const words = splitWords(text.toLowerCase())
  const total = Math.max(words.length - phraseLength + 1, 0)
  const counts = new Map<string, number>()
  for (let i = 0; i < total; i++) {
    const gram = words.slice(i, i + phraseLength)
    const edges = [gram[0], gram[gram.length - 1]]
    if (ignoreStopWords && edges.some((word) => word !== undefined && STOP_WORDS.has(word))) continue
    const phrase = gram.join(' ')
    counts.set(phrase, (counts.get(phrase) ?? 0) + 1)
  }
  return [...counts]
    .filter(([, count]) => count >= minCount)
    .map(([phrase, count]) => ({ phrase, count, density: Math.round((count / total) * 10000) / 100 }))
    .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase))
    .slice(0, limit)
}
