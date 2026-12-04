import { summarize } from './index'

describe('summarize', () => {
  const text =
    'Solar power is growing fast. Solar panels turn sunlight into power for homes. ' +
    'Cheap solar panels make solar power popular. My cat likes naps. ' +
    'Many homes now use solar power and panels. The weather was fine yesterday.'

  it('keeps the central sentences in their original order', () => {
    const summary = summarize(text, { sentences: 2 })
    expect(summary).toHaveLength(2)
    expect(summary.every((sentence) => /solar/iu.test(sentence))).toBe(true)
    expect(text.indexOf(summary[0]!)).toBeLessThan(text.indexOf(summary[1]!))
  })

  it('returns everything for short text and nothing for empty text', () => {
    expect(summarize('One. Two.', { sentences: 3 })).toEqual(['One.', 'Two.'])
    expect(summarize('')).toEqual([])
  })
})
