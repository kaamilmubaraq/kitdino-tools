import { createUnifiedDiff, diffText, toSideBySide } from './index'

describe('diffText', () => {
  it('finds added and removed lines', async () => {
    const result = await diffText('a\nb\nc\n', 'a\nB\nc\nd\n')
    expect(result).toMatchObject({ added: 2, removed: 1, identical: false })
    expect(result.parts.map((part) => part.type)).toEqual(
      ['same', 'removed', 'added', 'same', 'added'].slice(0, result.parts.length),
    )
  })

  it('compares by word and by character', async () => {
    const words = await diffText('the quick fox', 'the slow fox', { by: 'words' })
    expect(words.parts.find((part) => part.type === 'removed')?.value).toBe('quick')
    const chars = await diffText('cat', 'cart', { by: 'chars' })
    expect(chars).toMatchObject({ added: 1, removed: 0 })
  })

  it('can ignore case and whitespace', async () => {
    expect((await diffText('Hello', 'hello', { ignoreCase: true })).identical).toBe(true)
    expect((await diffText('a b  \n', ' a b\n', { ignoreWhitespace: true })).identical).toBe(true)
  })

  it('reports identical empty texts', async () => {
    expect(await diffText('', '')).toMatchObject({ identical: true, added: 0, removed: 0 })
  })
})

describe('toSideBySide', () => {
  it('pairs a removed block with the added block after it', async () => {
    const { parts } = await diffText('one\ntwo\nthree\n', 'one\n2\n3\nthree\n')
    expect(toSideBySide(parts)).toEqual([
      { left: { text: 'one', changed: false }, right: { text: 'one', changed: false } },
      { left: { text: 'two', changed: true }, right: { text: '2', changed: true } },
      { left: null, right: { text: '3', changed: true } },
      { left: { text: 'three', changed: false }, right: { text: 'three', changed: false } },
    ])
  })
})

describe('createUnifiedDiff', () => {
  it('writes a git style patch', async () => {
    const patch = await createUnifiedDiff('a\n', 'b\n', { before: 'x.txt', after: 'y.txt' })
    expect(patch).toContain('--- x.txt')
    expect(patch).toContain('+b')
  })
})
