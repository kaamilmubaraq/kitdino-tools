import { beforeAll } from 'vitest'
import { ToolError } from '../../shared/errors'
import { evaluateExpression, normalizeExpression, plotFunction } from './index'

// The first call loads mathjs, which is slow the first time vitest transforms it.
beforeAll(() => evaluateExpression('1'), 120_000)

describe('evaluateExpression', () => {
  it('does arithmetic, functions and constants', async () => {
    expect((await evaluateExpression('2 + 3 * 4')).text).toBe('14')
    expect((await evaluateExpression('sqrt(16) + 2^3')).value).toBe(12)
    expect((await evaluateExpression('0.1 + 0.2')).text).toBe('0.3')
    expect((await evaluateExpression('log10(1000)')).value).toBe(3)
    expect((await evaluateExpression('5!')).value).toBe(120)
    expect((await evaluateExpression('sin(pi/2)')).value).toBe(1)
  })

  it('reads typed symbols and percentages', async () => {
    expect((await evaluateExpression('6 × 7 ÷ 2 − 1')).value).toBe(20)
    expect((await evaluateExpression('√9 + π - π')).value).toBe(3)
    expect((await evaluateExpression('200 * 15%')).value).toBe(30)
    expect((await evaluateExpression('10 % 3')).value).toBe(1)
    expect(normalizeExpression('2π')).toBe('2pi')
  })

  it('switches trig between radians and degrees', async () => {
    expect((await evaluateExpression('sin(30)', { angle: 'deg' })).value).toBeCloseTo(0.5, 12)
    expect((await evaluateExpression('acos(0.5)', { angle: 'deg' })).value).toBeCloseTo(60, 10)
    expect((await evaluateExpression('sin(30)')).value).toBeCloseTo(-0.988031624, 8)
  })

  it('reads gradians and the keypad functions', async () => {
    expect((await evaluateExpression('sin(100)', { angle: 'grad' })).value).toBeCloseTo(1, 12)
    expect((await evaluateExpression('atan(1)', { angle: 'grad' })).value).toBeCloseTo(50, 10)
    expect((await evaluateExpression('nCr(5, 2) + nPr(5, 2)')).value).toBe(30)
    expect((await evaluateExpression('ln(e) + nthRoot(27, 3) + cbrt(8) + 10 mod 4')).value).toBe(8)
    expect((await evaluateExpression('sinh(0) + asinh(0) + abs(-2) + log(8, 2)')).value).toBeCloseTo(5, 12)
    const random = (await evaluateExpression('rand()')).value!
    expect(random).toBeGreaterThanOrEqual(0)
    expect(random).toBeLessThan(1)
  })

  it('multiplies implicitly and closes open brackets', async () => {
    expect((await evaluateExpression('2π')).value).toBeCloseTo(6.283185307179586, 12)
    expect((await evaluateExpression('3(4+1)')).value).toBe(15)
    expect((await evaluateExpression('2 * (3 + 4')).value).toBe(14)
    expect((await evaluateExpression('1.5e3 + 1')).value).toBe(1501)
  })

  it('uses variables from the scope, such as the last answer', async () => {
    expect((await evaluateExpression('ans * 2', { scope: { ans: 21 } })).value).toBe(42)
  })

  it('handles units and matrices as text', async () => {
    expect((await evaluateExpression('5 km to m')).text).toBe('5000 m')
    expect((await evaluateExpression('det([1,2;3,4])')).value).toBe(-2)
  })

  it('gives readable errors', async () => {
    await expect(evaluateExpression('')).rejects.toThrow(ToolError)
    await expect(evaluateExpression('1/0')).rejects.toThrow(/division by zero/iu)
    await expect(evaluateExpression('0/0')).rejects.toThrow(/not a number/u)
    await expect(evaluateExpression('foo + 1')).rejects.toThrow(/"foo" is not a known name/u)
    await expect(evaluateExpression('1 + 2)')).rejects.toThrow(/closing bracket/u)
    await expect(evaluateExpression('2 +')).rejects.toThrow(/unfinished/u)
    await expect(evaluateExpression('1'.repeat(1001))).rejects.toThrow(/too long/u)
  })

  it('blocks code that tries to escape the sandbox', async () => {
    for (const bad of [
      'import("fs")',
      'evaluate("1+1")',
      'parse("1")',
      'createUnit("x")',
      'simplify("x+x")',
      'derivative("x^2", "x")',
    ]) {
      await expect(evaluateExpression(bad)).rejects.toThrow(ToolError)
    }
    await expect(
      evaluateExpression('a.constructor.constructor("return process")()', { scope: { a: 1 } }),
    ).rejects.toThrow(ToolError)
  })
})

describe('plotFunction', () => {
  it('samples a function and leaves gaps where it is undefined', async () => {
    const points = await plotFunction('x^2', { xMin: -2, xMax: 2, points: 5 })
    expect(points.map((p) => p.y)).toEqual([4, 1, 0, 1, 4])
    const root = await plotFunction('sqrt(x)', { xMin: -1, xMax: 1, points: 3 })
    expect(root.map((p) => p.y)).toEqual([null, 0, 1])
    expect((await plotFunction('1/x', { xMin: -1, xMax: 1, points: 3 }))[1]!.y).toBeNull()
  })

  it('uses slider values and rejects a bad range', async () => {
    expect((await plotFunction('a * x', { xMin: 0, xMax: 1, points: 2, scope: { a: 3 } }))[1]!.y).toBe(3)
    await expect(plotFunction('x', { xMin: 1, xMax: 1 })).rejects.toThrow(ToolError)
    await expect(plotFunction('x +', {})).rejects.toThrow(ToolError)
  })
})
