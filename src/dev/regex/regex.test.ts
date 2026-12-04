import { ToolError } from '../../shared/errors'
import {
  captureGroupNames,
  compileRegex,
  explainRegex,
  findBacktrackingRisk,
  replaceRegex,
  testRegex,
} from './index'

describe('testRegex', () => {
  it('lists matches with positions, lines and groups', () => {
    const { matches } = testRegex('(?<key>\\w+)=(\\d+)', '', 'a=1\nbb=22 c=x')
    expect(matches.map((match) => match.text)).toEqual(['a=1', 'bb=22'])
    expect(matches[1]).toMatchObject({ index: 4, end: 9, line: 2, column: 1 })
    expect(matches[1]!.groups).toEqual([
      { number: 1, name: 'key', text: 'bb', start: 4, end: 6 },
      { number: 2, name: undefined, text: '22', start: 7, end: 9 },
    ])
  })

  it('finds all matches even without the g flag, and honours i', () => {
    expect(testRegex('ab', 'i', 'AB ab aB').matches).toHaveLength(3)
  })

  it('reports unmatched optional groups and handles empty matches', () => {
    const { matches } = testRegex('a(b)?', '', 'a')
    expect(matches[0]!.groups[0]).toMatchObject({ text: undefined, start: undefined })
    expect(testRegex('x*', '', 'ab').matches.length).toBe(3)
  })

  it('stops at the match cap', () => {
    const result = testRegex('a', '', 'a'.repeat(50), { maxMatches: 10 })
    expect(result.matches).toHaveLength(10)
    expect(result.stoppedBecause).toBe('max-matches')
  })

  it('warns about nested quantifiers', () => {
    expect(testRegex('(a+)+b', '', 'aaa').risk).toMatch(/repeat/)
    expect(findBacktrackingRisk('(a|ab)*c')).toMatch(/choices/)
    expect(findBacktrackingRisk('\\d{3}-\\d{4}')).toBeUndefined()
  })

  it('explains bad patterns and flags', () => {
    expect(() => testRegex('(', '', 'x')).toThrowError(/not valid/)
    expect(() => testRegex('a', 'z', 'x')).toThrowError(/flag/)
    expect(() => testRegex('a', 'gg', 'x')).toThrowError(ToolError)
    expect(() => compileRegex('', '')).toThrowError(ToolError)
  })
})

describe('helpers', () => {
  it('finds group names while ignoring escapes, classes and non-capturing groups', () => {
    expect(captureGroupNames('(?<y>\\d+)-(\\()(?:x)[(]([a-z])')).toEqual(['y', undefined, undefined])
  })

  it('replaces with group references', () => {
    expect(replaceRegex('(\\w+)@(\\w+)', 'g', 'a@b c@d', '$2:$1')).toBe('b:a d:c')
    expect(replaceRegex('(?<n>\\d)', 'g', 'a1', '[$<n>]')).toBe('a[1]')
  })
})

describe('explainRegex', () => {
  it('explains each part with group depth', () => {
    const parts = explainRegex('^(\\d{3})-[a-z]+$')
    expect(parts.map((part) => part.token)).toEqual(['^', '(', '\\d', '{3}', ')', '-', '[a-z]', '+', '$'])
    expect(parts[1]!.meaning).toContain('capture group 1')
    expect(parts[2]!.depth).toBe(1)
    expect(parts[4]!.depth).toBe(0)
    expect(parts[3]!.meaning).toContain('exactly 3 times')
  })

  it('groups plain letters and splits off the repeated one', () => {
    expect(explainRegex('hello?').map((part) => part.token)).toEqual(['hell', 'o', '?'])
  })

  it('covers named groups, lookarounds, lazy quantifiers and alternation', () => {
    const text = explainRegex('(?<year>\\d{4})(?=-)|.*?')
      .map((part) => part.meaning)
      .join(' ')
    expect(text).toContain('named "year"')
    expect(text).toContain('lookahead')
    expect(text).toContain('Or:')
    expect(text).toContain('as little as possible')
  })
})
