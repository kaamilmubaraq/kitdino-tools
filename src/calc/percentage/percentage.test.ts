import { ToolError } from '../../shared/errors'
import { PERCENTAGE_MODES, percentage } from './index'

describe('percentage', () => {
  it.each([
    ['of', 15, 200, 30],
    ['what-percent', 30, 200, 15],
    ['of-what', 30, 15, 200],
    ['change', 50, 75, 50],
    ['change', 80, 60, -25],
    ['increase', 200, 15, 230],
    ['decrease', 200, 15, 170],
    ['difference', 50, 150, 100],
  ] as const)('%s(%s, %s) = %s', (mode, a, b, expected) => {
    expect(percentage(mode, a, b).value).toBe(expected)
  })

  it('has no floating point noise', () => {
    expect(percentage('of', 7, 0.1).value).toBe(0.007)
    expect(percentage('increase', 19.99, 8.25).value).toBe(21.639175)
  })

  it('shows the working', () => {
    expect(percentage('of', 15, 200).working).toBe('15 / 100 x 200')
  })

  it('guards against dividing by zero and bad numbers', () => {
    expect(() => percentage('what-percent', 5, 0)).toThrow(ToolError)
    expect(() => percentage('change', 0, 5)).toThrow(ToolError)
    expect(() => percentage('of', Number.NaN, 5)).toThrow(ToolError)
    expect(() => percentage('difference', 5, -5)).toThrow(ToolError)
  })

  it('has every mode implemented', () => {
    for (const mode of PERCENTAGE_MODES) expect(typeof percentage(mode, 10, 20).value).toBe('number')
  })
})
