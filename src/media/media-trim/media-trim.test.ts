import { resolveTrimRange } from './index'

describe('resolveTrimRange', () => {
  it('keeps a good range as it is', () => {
    expect(resolveTrimRange({ start: 1.5, end: 4 }, 10)).toEqual({ start: 1.5, end: 4 })
  })

  it('fills in the ends', () => {
    expect(resolveTrimRange({}, 12.5)).toEqual({ start: 0, end: 12.5 })
  })

  it('throws a ToolError a person can read', () => {
    expect(() => resolveTrimRange({ start: 8, end: 3 }, 10)).toThrow(/end time must be after/)
    try {
      resolveTrimRange({ start: 20 }, 10)
    } catch (error) {
      expect((error as Error).name).toBe('ToolError')
    }
  })
})
