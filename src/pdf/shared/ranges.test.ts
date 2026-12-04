import { ToolError } from '../../shared/errors'
import { parsePageGroups, parsePageRanges } from './ranges'

describe('parsePageRanges', () => {
  it('reads single pages, ranges and open ends as zero-based indexes', () => {
    expect(parsePageRanges('1-3, 5, 8-', 10)).toEqual([0, 1, 2, 4, 7, 8, 9])
  })

  it('keeps the order written and lets ranges run backwards', () => {
    expect(parsePageRanges('4, 2-1', 5)).toEqual([3, 1, 0])
  })

  it('understands "all" and spaces around the dash', () => {
    expect(parsePageRanges('all', 3)).toEqual([0, 1, 2])
    expect(parsePageRanges('2 - 3', 3)).toEqual([1, 2])
  })

  it('picks the odd or even pages', () => {
    expect(parsePageRanges('odd', 5)).toEqual([0, 2, 4])
    expect(parsePageRanges('even', 5)).toEqual([1, 3])
    expect(parsePageGroups('odd, even', 1)).toEqual([[0]])
    expect(() => parsePageRanges('even', 1)).toThrow(ToolError)
    expect(parsePageGroups('odd, even', 4)).toEqual([
      [0, 2],
      [1, 3],
    ])
  })

  it('groups by comma', () => {
    expect(parsePageGroups('1-2,4', 4)).toEqual([[0, 1], [3]])
  })

  it('names the page that is out of range', () => {
    expect(() => parsePageRanges('9', 3)).toThrow(/Page 9 does not exist.*3 pages/)
  })

  it('rejects empty and garbled input with a ToolError', () => {
    for (const text of ['', 'abc', '1-2-3', '0']) {
      expect(() => parsePageRanges(text, 5), text).toThrow(ToolError)
    }
  })
})
