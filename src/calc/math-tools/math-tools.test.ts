import { ToolError } from '../../shared/errors'
import {
  addMatrices,
  calculateFractions,
  combinations,
  determinant,
  factorial,
  inverse,
  isPrime,
  multiplyMatrices,
  parseFraction,
  permutations,
  primeFactors,
  simplifyFraction,
  solveLinearSystem,
  solveQuadratic,
  transpose,
} from './index'

describe('solveQuadratic', () => {
  it('never shows a negative zero and brackets negative numbers in the working', () => {
    const result = solveQuadratic(1, 0, 1)
    expect(Object.is(result.roots[0]!.re, 0)).toBe(true)
    expect(Object.is(result.vertex.x, 0)).toBe(true)
    expect(solveQuadratic(1, -3, 2).steps[0]).toContain('(-3)^2')
  })

  it('finds two real roots with steps', () => {
    const result = solveQuadratic(1, -3, 2)
    expect(result.kind).toBe('two-real')
    expect(result.roots.map((r) => r.re)).toEqual([1, 2])
    expect(result.vertex).toEqual({ x: 1.5, y: -0.25 })
    expect(result.steps[0]).toContain('Discriminant')
  })

  it('finds a repeated root and complex roots', () => {
    expect(solveQuadratic(1, -2, 1)).toMatchObject({ kind: 'one-real', roots: [{ re: 1, im: 0 }] })
    expect(solveQuadratic(1, 2, 5)).toMatchObject({
      kind: 'complex',
      roots: [
        { re: -1, im: 2 },
        { re: -1, im: -2 },
      ],
    })
  })

  it('falls back to a linear equation and explains impossible ones', () => {
    expect(solveQuadratic(0, 2, -6).roots).toEqual([{ re: 3, im: 0 }])
    expect(() => solveQuadratic(0, 0, 5)).toThrow(/no solution/u)
    expect(() => solveQuadratic(Number.NaN, 1, 1)).toThrow(ToolError)
  })
})

describe('solveLinearSystem', () => {
  it('solves a 3x3 system', () => {
    expect(
      solveLinearSystem(
        [
          [2, 1, -1],
          [-3, -1, 2],
          [-2, 1, 2],
        ],
        [8, -11, -3],
      ),
    ).toEqual([2, 3, -1])
  })

  it('reports dependent systems and bad shapes', () => {
    expect(() =>
      solveLinearSystem(
        [
          [1, 2],
          [2, 4],
        ],
        [3, 6],
      ),
    ).toThrow(/no single solution/u)
    expect(() => solveLinearSystem([[1, 2]], [3, 4])).toThrow(ToolError)
  })
})

describe('fractions', () => {
  it('parses fractions, mixed numbers and decimals', () => {
    expect(parseFraction('6/8')).toEqual({ numerator: 3n, denominator: 4n })
    expect(parseFraction('-1 1/2')).toEqual({ numerator: -3n, denominator: 2n })
    expect(parseFraction('0.125')).toEqual({ numerator: 1n, denominator: 8n })
    expect(parseFraction('3/-6')).toEqual({ numerator: -1n, denominator: 2n })
    expect(() => parseFraction('abc')).toThrow(ToolError)
    expect(() => parseFraction('1/0')).toThrow(/denominator/u)
  })

  it('calculates and simplifies', () => {
    expect(calculateFractions('1/2', 'add', '1/3').text).toBe('5/6')
    expect(calculateFractions('3/4', 'subtract', '1/4').text).toBe('1/2')
    expect(calculateFractions('2/3', 'multiply', '3/4').text).toBe('1/2')
    expect(calculateFractions('1/2', 'divide', '1/4')).toMatchObject({ text: '2', decimal: 2 })
    expect(calculateFractions('3/2', 'add', '1')).toMatchObject({ text: '5/2', mixed: '2 1/2', decimal: 2.5 })
    expect(() => calculateFractions('1/2', 'divide', '0')).toThrow(ToolError)
    expect(simplifyFraction('-7/3').mixed).toBe('-2 1/3')
  })
})

describe('combinatorics', () => {
  it('computes exact factorials, permutations and combinations', () => {
    expect(factorial(0)).toBe(1n)
    expect(factorial(20)).toBe(2_432_902_008_176_640_000n)
    expect(factorial(25)).toBe(15_511_210_043_330_985_984_000_000n)
    expect(permutations(10, 3)).toBe(720n)
    expect(combinations(52, 5)).toBe(2_598_960n)
    expect(combinations(5, 0)).toBe(1n)
    expect(combinations(100, 50)).toBe(100_891_344_545_564_193_334_812_497_256n)
  })

  it('rejects bad input', () => {
    expect(() => factorial(-1)).toThrow(ToolError)
    expect(() => factorial(1001)).toThrow(/too large/u)
    expect(() => combinations(3, 5)).toThrow(ToolError)
    expect(() => permutations(2.5, 1)).toThrow(ToolError)
  })

  it('factors numbers', () => {
    expect(primeFactors(360)).toEqual([2, 2, 2, 3, 3, 5])
    expect(primeFactors(97)).toEqual([97])
    expect(isPrime(97)).toBe(true)
    expect(isPrime(91)).toBe(false)
    expect(() => primeFactors(1)).toThrow(ToolError)
  })
})

describe('matrices', () => {
  const a = [
    [1, 2],
    [3, 4],
  ]

  it('adds, multiplies and transposes', () => {
    expect(
      addMatrices(a, [
        [1, 1],
        [1, 1],
      ]),
    ).toEqual([
      [2, 3],
      [4, 5],
    ])
    expect(
      multiplyMatrices(a, [
        [0, 1],
        [1, 0],
      ]),
    ).toEqual([
      [2, 1],
      [4, 3],
    ])
    expect(multiplyMatrices([[1, 2, 3]], [[1], [2], [3]])).toEqual([[14]])
    expect(transpose([[1, 2, 3]])).toEqual([[1], [2], [3]])
  })

  it('finds determinants and inverses', () => {
    expect(determinant(a)).toBe(-2)
    expect(
      determinant([
        [2, 0, 0],
        [0, 3, 0],
        [0, 0, 4],
      ]),
    ).toBe(24)
    expect(
      determinant([
        [1, 2],
        [2, 4],
      ]),
    ).toBe(0)
    expect(inverse(a)).toEqual([
      [-2, 1],
      [1.5, -0.5],
    ])
  })

  it('explains impossible operations', () => {
    expect(() =>
      inverse([
        [1, 2],
        [2, 4],
      ]),
    ).toThrow(/no inverse/u)
    expect(() => multiplyMatrices(a, [[1, 2, 3]])).toThrow(/columns of A/u)
    expect(() => addMatrices(a, [[1]])).toThrow(ToolError)
    expect(() => determinant([[1, 2, 3]])).toThrow(/square/u)
    expect(() => transpose([])).toThrow(ToolError)
  })
})
