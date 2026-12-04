import { CASE_MODES, convertCase, splitIdentifierWords } from './index'

describe('convertCase', () => {
  it.each([
    ['upper', 'Hello World', 'HELLO WORLD'],
    ['lower', 'Hello World', 'hello world'],
    ['capitalize', 'hELLO wORLD-ish', 'Hello World-Ish'],
    ['sentence', 'hello WORLD. this is i. i am here! ok', 'Hello world. This is I. I am here! Ok'],
    ['alternating', 'hello world', 'hElLo WoRlD'],
    ['inverse', 'Hello World', 'hELLO wORLD'],
    ['camel', 'hello big world', 'helloBigWorld'],
    ['pascal', 'hello big world', 'HelloBigWorld'],
    ['snake', 'Hello Big World', 'hello_big_world'],
    ['constant', 'hello big world', 'HELLO_BIG_WORLD'],
    ['kebab', 'Hello Big World', 'hello-big-world'],
    ['dot', 'Hello Big World', 'hello.big.world'],
    ['path', 'Hello Big World', 'hello/big/world'],
    ['train', 'hello big world', 'Hello-Big-World'],
  ] as const)('%s: %s', (mode, input, expected) => {
    expect(convertCase(input, mode)).toBe(expected)
  })

  it('title-cases with small words kept lower, except first, last and after a colon', () => {
    expect(convertCase('the lord of the rings: the return of the king', 'title')).toBe(
      'The Lord of the Rings: The Return of the King',
    )
    expect(convertCase('what to look for in a NASA iPhone app', 'title')).toBe(
      'What to Look for in a NASA iPhone App',
    )
    expect(convertCase('a tale to', 'title')).toBe('A Tale To')
  })

  it('splits code identifiers across case styles', () => {
    expect(convertCase('someHTTPValue-and_more words', 'snake')).toBe('some_http_value_and_more_words')
    expect(splitIdentifierWords('parseURL2Json')).toEqual(['parse', 'URL2', 'Json'])
  })

  it('converts each line of code separately', () => {
    expect(convertCase('first line\nsecond line', 'camel')).toBe('firstLine\nsecondLine')
  })

  it('leaves text without letters alone and handles empty text', () => {
    expect(convertCase('123 !!!', 'title')).toBe('123 !!!')
    expect(convertCase('', 'camel')).toBe('')
  })

  it('supports every listed mode', () => {
    for (const mode of CASE_MODES) expect(typeof convertCase('Some text here', mode)).toBe('string')
  })
})
