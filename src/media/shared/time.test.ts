import { ToolError } from '../../shared/errors'
import { formatLength, formatTime, moveTrimEdge, parseTime, resolveRange } from './time'

describe('parseTime', () => {
  it.each([
    ['90', 90],
    ['90.5', 90.5],
    ['1:30', 90],
    ['01:02:03.5', 3723.5],
    ['1m30s', 90],
    ['1h2m3s', 3723],
    ['45s', 45],
    [' 2m ', 120],
    ['0', 0],
  ])('reads %s as %d seconds', (text, seconds) => {
    expect(parseTime(text)).toBe(seconds)
  })

  it.each(['', 'abc', '1:2:3:4', '1:xx', '-5', '1m-3', 's'])('rejects %j', (text) => {
    expect(parseTime(text)).toBeUndefined()
  })
})

describe('formatTime', () => {
  it('shows minutes, seconds and tenths', () => {
    expect(formatTime(0)).toBe('0:00.0')
    expect(formatTime(65.25)).toBe('1:05.3')
    expect(formatTime(65.25, 0)).toBe('1:05')
    expect(formatTime(3723.5, 2)).toBe('1:02:03.50')
  })

  it('treats bad numbers as zero', () => {
    expect(formatTime(-4)).toBe('0:00.0')
    expect(formatTime(Number.NaN)).toBe('0:00.0')
  })

  it('round-trips with parseTime', () => {
    expect(parseTime(formatTime(754.3))).toBeCloseTo(754.3, 5)
  })
})

describe('formatLength', () => {
  it('uses the shortest readable form', () => {
    expect(formatLength(45)).toBe('45 s')
    expect(formatLength(200)).toBe('3 min 20 s')
    expect(formatLength(3900)).toBe('1 h 05 min')
  })
})

describe('resolveRange', () => {
  const make = (message: string) => new ToolError(message, 'test')

  it('defaults to the whole file and clamps the end', () => {
    expect(resolveRange({}, 10, make)).toEqual({ start: 0, end: 10 })
    expect(resolveRange({ start: 2, end: 99 }, 10, make)).toEqual({ start: 2, end: 10 })
  })

  it('rejects an empty or reversed range, and a start past the end', () => {
    expect(() => resolveRange({ start: 5, end: 5 }, 10, make)).toThrow('after the start')
    expect(() => resolveRange({ start: 6, end: 4 }, 10, make)).toThrow('after the start')
    expect(() => resolveRange({ start: 12 }, 10, make)).toThrow('after the end of the file')
    expect(() => resolveRange({ start: -1 }, 10, make)).toThrow('0 or more')
  })
})

describe('moveTrimEdge', () => {
  it('moves the start and the end, snapped to a tenth', () => {
    expect(moveTrimEdge({ start: 0, end: 10 }, 'start', 2.34, 10)).toEqual({ start: 2.3, end: 10 })
    expect(moveTrimEdge({ start: 2, end: 10 }, 'end', 7.66, 10)).toEqual({ start: 2, end: 7.7 })
  })

  it('stops at the file edges and keeps a minimum length', () => {
    expect(moveTrimEdge({ start: 2, end: 5 }, 'start', -3, 10)).toEqual({ start: 0, end: 5 })
    expect(moveTrimEdge({ start: 2, end: 5 }, 'start', 9, 10)).toEqual({ start: 4.9, end: 5 })
    expect(moveTrimEdge({ start: 2, end: 5 }, 'end', 99, 10)).toEqual({ start: 2, end: 10 })
    expect(moveTrimEdge({ start: 2, end: 5 }, 'end', 1, 10)).toEqual({ start: 2, end: 2.1 })
  })

  it('ignores a bad number', () => {
    expect(moveTrimEdge({ start: 2, end: 5 }, 'end', Number.NaN, 10)).toEqual({ start: 2, end: 5 })
  })
})
