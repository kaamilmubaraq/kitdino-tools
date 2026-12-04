import { ToolError } from '../shared/errors'
import { FANCY_STYLES, fancyText } from './fancy-text'
import { findAndReplace, findMatches } from './find-replace'
import { amountToWords, numberToWords } from './number-words'
import { slugify } from './slug'
import { cleanText, stripHtmlTags, toPlainQuotes, toSmartQuotes } from './text-clean'
import { extract } from './text-extract'
import {
  dedupeLines,
  numberLines,
  removeEmptyLines,
  reverseLines,
  shuffleLines,
  sortLines,
} from './text-lines'

describe('text-lines', () => {
  it('dedupes with and without case', () => {
    expect(dedupeLines('a\nA\na\nb')).toBe('a\nA\nb')
    expect(dedupeLines('a\nA\nb', { caseSensitive: false })).toBe('a\nb')
    expect(dedupeLines('a\n a \nb', { trim: true })).toBe('a\nb')
  })

  it('sorts alphabetically, numerically and by length', () => {
    expect(sortLines('b\nA\nc')).toBe('A\nb\nc')
    expect(sortLines('10\n9\nx\n100', { sortBy: 'numeric' })).toBe('9\n10\n100\nx')
    expect(sortLines('ccc\na\nbb', { sortBy: 'length', descending: true })).toBe('ccc\nbb\na')
  })

  it('reverses, numbers and removes empty lines', () => {
    expect(reverseLines('1\n2\n3')).toBe('3\n2\n1')
    expect(numberLines('a\nb', { start: 5 })).toBe('5. a\n6. b')
    expect(removeEmptyLines('a\n\n  \nb')).toBe('a\nb')
  })

  it('shuffles repeatably with a seed and keeps every line', () => {
    const text = Array.from({ length: 20 }, (_, i) => String(i)).join('\n')
    expect(shuffleLines(text, { seed: 7 })).toBe(shuffleLines(text, { seed: 7 }))
    expect(shuffleLines(text, { seed: 7 }).split('\n').sort()).toEqual(text.split('\n').sort())
    expect(shuffleLines('', { seed: 1 })).toBe('')
  })
})

describe('text-clean', () => {
  it('tidies spaces and blank lines', () => {
    expect(cleanText('  a   b  \r\n\r\n\r\n\r\n c​ ')).toBe('a b\n\nc')
  })

  it('strips HTML and decodes entities', () => {
    expect(stripHtmlTags('<p>Fish &amp; chips</p><script>x()</script><p>&#65;&#x42;</p>')).toBe(
      'Fish & chips\nAB\n',
    )
    expect(cleanText('<b>Hi</b> &lt;you&gt;', { stripHtml: true })).toBe('Hi <you>')
  })

  it('converts quotes both ways', () => {
    expect(toPlainQuotes('“Hi” – it’s…')).toBe('"Hi" - it\'s...')
    expect(toSmartQuotes('"Hi" it\'s ok...')).toBe('“Hi” it’s ok…')
    expect(cleanText('“a”', { quotes: 'plain' })).toBe('"a"')
  })

  it('is stable when run twice', () => {
    const once = cleanText(' a   b\n\n\n\nc ', { quotes: 'smart' })
    expect(cleanText(once, { quotes: 'smart' })).toBe(once)
  })
})

describe('find-replace', () => {
  it('replaces plain text, treating $ literally', () => {
    expect(findAndReplace('a.b a.b', 'a.b', '$&!')).toEqual({ text: '$&! $&!', count: 2 })
  })

  it('supports case, whole words and first only', () => {
    expect(findAndReplace('Cat cat concat', 'cat', 'dog', { caseSensitive: true }).text).toBe(
      'Cat dog condog',
    )
    expect(findAndReplace('cat concat', 'cat', 'dog', { wholeWord: true }).text).toBe('dog concat')
    expect(findAndReplace('x x x', 'x', 'y', { firstOnly: true })).toEqual({ text: 'y x x', count: 1 })
  })

  it('supports regex groups and rejects bad patterns', () => {
    expect(findAndReplace('2020-05-17', '(\\d+)-(\\d+)-(\\d+)', '$3/$2/$1', { regex: true }).text).toBe(
      '17/05/2020',
    )
    expect(() => findAndReplace('x', '(', 'y', { regex: true })).toThrow(ToolError)
  })

  it('does nothing for an empty search and lists matches', () => {
    expect(findAndReplace('abc', '', 'x')).toEqual({ text: 'abc', count: 0 })
    expect(findMatches('a1 b22', '\\d+', { regex: true })).toEqual([
      { index: 1, text: '1' },
      { index: 4, text: '22' },
    ])
  })
})

describe('text-extract', () => {
  const text =
    'Mail ann@mail.com or bob.k@uni.edu.au. Visit https://a.com/x?y=1, (www.b.org). #fun #Fun @sam_1 @sam_1 call +44 20 7946 0958 or 555-1234. Price 1,299.50 and -3.'

  it('extracts each kind', () => {
    expect(extract(text, 'emails')).toEqual(['ann@mail.com', 'bob.k@uni.edu.au'])
    expect(extract(text, 'urls')).toEqual(['https://a.com/x?y=1', 'www.b.org'])
    expect(extract(text, 'hashtags')).toEqual(['#fun', '#Fun'])
    expect(extract(text, 'mentions', { unique: true })).toEqual(['@sam_1'])
    expect(extract(text, 'phones')).toEqual(['+44 20 7946 0958', '555-1234'])
    expect(extract(text, 'numbers')).toContain('1,299.50')
  })

  it('sorts and handles no matches', () => {
    expect(extract('b@x.io a@x.io', 'emails', { sort: true })).toEqual(['a@x.io', 'b@x.io'])
    expect(extract('nothing here', 'emails')).toEqual([])
  })
})

describe('slugify', () => {
  it('makes clean slugs', () => {
    expect(slugify("Crème Brûlée, Please! It's Å–ß")).toBe('creme-brulee-please-its-a-ss')
    expect(slugify('Hello World', { separator: '_', lowercase: false })).toBe('Hello_World')
  })

  it('cuts at a word boundary', () => {
    expect(slugify('one two three four', { maxLength: 10 })).toBe('one-two')
    expect(slugify('one two three', { maxLength: 7 })).toBe('one-two')
  })

  it('handles other alphabets and empty results', () => {
    expect(slugify('你好 world')).toBe('world')
    expect(slugify('你好 world', { keepUnicode: true })).toBe('你好-world')
    expect(slugify('!!!')).toBe('')
  })
})

describe('number-words', () => {
  it.each([
    [0, 'zero'],
    [13, 'thirteen'],
    [21, 'twenty-one'],
    [100, 'one hundred'],
    [1250, 'one thousand two hundred fifty'],
    [1_000_001, 'one million one'],
    [-5, 'minus five'],
    ['3.14', 'three point one four'],
    ['1,234', 'one thousand two hundred thirty-four'],
  ])('%s is %s', (input, words) => expect(numberToWords(input)).toBe(words))

  it('supports ordinals, British and, and huge numbers', () => {
    expect(numberToWords(21, { ordinal: true })).toBe('twenty-first')
    expect(numberToWords(40, { ordinal: true })).toBe('fortieth')
    expect(numberToWords(1200, { ordinal: true })).toBe('one thousand two hundredth')
    expect(numberToWords(105, { british: true })).toBe('one hundred and five')
    expect(numberToWords(10n ** 18n)).toBe('one quintillion')
  })

  it('rejects text and giant numbers', () => {
    expect(() => numberToWords('abc')).toThrow(ToolError)
    expect(() => numberToWords(10n ** 30n)).toThrow(ToolError)
  })

  it('writes money amounts', () => {
    expect(amountToWords(123.45)).toBe('one hundred twenty-three dollars and forty-five cents')
    expect(amountToWords('1.01', 'GBP')).toBe('one pound and one penny')
    expect(amountToWords(5, 'EUR')).toBe('five euros')
    expect(() => amountToWords(5, 'XXX')).toThrow(ToolError)
  })
})

describe('fancy-text', () => {
  it('restyles letters and digits', () => {
    expect(fancyText('Hi 1', 'bold')).toBe('𝐇𝐢 𝟏')
    expect(fancyText('hH', 'italic')).toBe('ℎ𝐻')
    expect(fancyText('abc', 'circled')).toBe('ⓐⓑⓒ')
    expect(fancyText('R', 'double-struck')).toBe('ℝ')
    expect(fancyText('ab', 'squared')).toBe('🄰🄱')
  })

  it('handles small caps, upside down and combining styles', () => {
    expect(fancyText('hello', 'small-caps')).toBe('ʜᴇʟʟᴏ')
    expect(fancyText('abc!', 'upside-down')).toBe('¡ɔqɐ')
    expect(fancyText('a b', 'strikethrough')).toBe('a̶ b̶')
  })

  it('keeps unsupported characters and works for every style', () => {
    expect(fancyText('é😀', 'bold')).toBe('é😀')
    for (const style of FANCY_STYLES) expect(fancyText('Test 123', style).length).toBeGreaterThan(0)
  })

  it('maps upside-down tables one to one', () => {
    expect(fancyText('0123456789', 'upside-down')).toHaveLength(10)
  })
})
