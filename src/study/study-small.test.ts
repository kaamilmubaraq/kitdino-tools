import { ToolError } from '@kitdino/tools/shared/errors'
import { pagesToWords, wordsToPages } from './pages-per-word'
import { scoreTyping } from './typing-test'

describe('pages-per-word', () => {
  it('converts both ways with essay defaults', () => {
    expect(wordsToPages(1000)).toBe(4)
    expect(wordsToPages(1000, { spacing: 'single' })).toBe(2)
    expect(pagesToWords(5, { font: 'calibri-11' })).toBe(1375)
    expect(wordsToPages(0)).toBe(0)
  })

  it('rejects negatives', () => {
    expect(() => wordsToPages(-1)).toThrow(ToolError)
  })
})

describe('typing-test', () => {
  it('scores speed and accuracy', () => {
    expect(scoreTyping('hello world', 'hello wurld', 12)).toEqual({
      wpm: 11,
      netWpm: 10,
      accuracy: 90.9,
      correctCharacters: 10,
      mistakes: 1,
    })
  })

  it('handles nothing typed and rejects zero time', () => {
    expect(scoreTyping('abc', '', 10)).toMatchObject({ wpm: 0, accuracy: 0 })
    expect(() => scoreTyping('abc', 'abc', 0)).toThrow(ToolError)
  })
})
