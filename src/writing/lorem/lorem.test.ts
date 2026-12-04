import { ToolError } from '../../shared/errors'
import { generateLorem } from './index'

describe('generateLorem', () => {
  it('starts with the classic opening', () => {
    expect(
      generateLorem({ unit: 'sentences', count: 2 }).startsWith(
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      ),
    ).toBe(true)
  })

  it('makes the requested number of paragraphs, sentences, words and list items', () => {
    expect(generateLorem({ count: 4 }).split('\n\n')).toHaveLength(4)
    expect(generateLorem({ unit: 'words', count: 25 }).split(' ')).toHaveLength(25)
    expect(
      generateLorem({ unit: 'list', count: 3 })
        .split('\n')
        .every((line) => line.startsWith('- ')),
    ).toBe(true)
    expect(generateLorem({ unit: 'sentences', count: 5 }).match(/\./gu)).toHaveLength(5)
  })

  it('can skip the classic opening', () => {
    expect(
      generateLorem({ unit: 'words', count: 3, startWithLorem: false, seed: 1 }).startsWith(
        'lorem ipsum dolor',
      ),
    ).toBe(false)
  })

  it('gives the same text for the same seed', () => {
    expect(generateLorem({ seed: 42 })).toBe(generateLorem({ seed: 42 }))
    expect(generateLorem({ seed: 42 })).not.toBe(generateLorem({ seed: 43 }))
  })

  it('shortens the opening for fewer than six words', () => {
    expect(generateLorem({ unit: 'words', count: 2 })).toBe('lorem ipsum')
  })

  it('rejects counts outside 1 to 1000', () => {
    expect(() => generateLorem({ count: 0 })).toThrow(ToolError)
    expect(() => generateLorem({ count: 1001 })).toThrow(ToolError)
    expect(() => generateLorem({ count: 1.5 })).toThrow(ToolError)
  })
})
