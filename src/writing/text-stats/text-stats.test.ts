import {
  analyzeReadability,
  checkLimit,
  countSyllables,
  countText,
  keywordDensity,
  splitSentences,
  splitWords,
} from './index'

describe('countText', () => {
  it('counts a simple paragraph', () => {
    const counts = countText('Hello world. This is a test!\n\nSecond paragraph here.')
    expect(counts).toMatchObject({ words: 9, sentences: 3, paragraphs: 2, lines: 3 })
    expect(counts.characters).toBe(52)
    expect(counts.charactersNoSpaces).toBe(43)
  })

  it('gives zeros for empty text', () => {
    expect(countText('')).toMatchObject({
      words: 0,
      characters: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingSeconds: 0,
    })
  })

  it('counts emoji and accents as single characters', () => {
    expect(countText('👨‍👩‍👧 café').characters).toBe(6)
  })

  it('counts Chinese words, not spaces', () => {
    expect(splitWords('你好世界').length).toBeGreaterThan(1)
  })

  it('estimates reading time at 238 words per minute', () => {
    expect(countText(Array(238).fill('word').join(' ')).readingSeconds).toBe(60)
  })
})

describe('splitSentences', () => {
  it('does not split after abbreviations or initials', () => {
    expect(splitSentences('Dr. Smith met J. Doe, e.g. at noon. They talked.')).toHaveLength(2)
  })

  it('splits on question and exclamation marks', () => {
    expect(splitSentences('Really? Yes! Fine.')).toEqual(['Really?', 'Yes!', 'Fine.'])
  })

  it('ignores stray punctuation', () => {
    expect(splitSentences('... !!!')).toEqual([])
  })
})

describe('checkLimit', () => {
  it('reports characters left and when over', () => {
    expect(checkLimit('a'.repeat(270), 'x-post')).toEqual({
      limit: 280,
      used: 270,
      remaining: 10,
      over: false,
    })
    expect(checkLimit('a'.repeat(300), 'x-post').over).toBe(true)
  })
})

describe('readability', () => {
  it('counts syllables', () => {
    expect(countSyllables('cat')).toBe(1)
    expect(countSyllables('table')).toBe(2)
    expect(countSyllables('beautiful')).toBe(3)
    expect(countSyllables('')).toBe(0)
  })

  it('scores simple text as easier than dense text', () => {
    const easy = analyzeReadability('The cat sat on the mat. The dog ran to the log. We had fun.')
    const hard = analyzeReadability(
      'Notwithstanding considerable methodological heterogeneity, epidemiological investigations demonstrate significant correlations.',
    )
    expect(easy.fleschReadingEase).toBeGreaterThan(90)
    expect(easy.level).toBe('very-easy')
    expect(hard.fleschReadingEase).toBeLessThan(0)
    expect(hard.fleschKincaidGrade).toBeGreaterThan(easy.fleschKincaidGrade)
  })

  it('flags passive voice', () => {
    const result = analyzeReadability('The ball was thrown by Sam. Sam runs fast.')
    expect(result.passiveSentences).toEqual(['The ball was thrown by Sam.'])
  })

  it('does not fail on empty text', () => {
    expect(analyzeReadability('').words).toBe(0)
  })
})

describe('keywordDensity', () => {
  const text = 'Apples are tasty. Apples grow on trees. Trees need water. The apples and the trees.'

  it('ranks repeated words and skips stop words', () => {
    const [first, second] = keywordDensity(text)
    expect(first).toMatchObject({ phrase: 'apples', count: 3 })
    expect(second).toMatchObject({ phrase: 'trees', count: 3 })
    expect(keywordDensity(text).some((k) => k.phrase === 'the')).toBe(false)
  })

  it('finds two-word phrases', () => {
    expect(keywordDensity('red apple pie, red apple tart', { phraseLength: 2 })[0]).toMatchObject({
      phrase: 'red apple',
      count: 2,
    })
  })

  it('returns nothing for short text', () => {
    expect(keywordDensity('', { phraseLength: 3 })).toEqual([])
  })
})
