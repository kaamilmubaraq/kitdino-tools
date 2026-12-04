import { ToolError } from '../../shared/errors'
import {
  binomial,
  describeData,
  linearRegression,
  normalCdf,
  parseNumbers,
  percentile,
  zScores,
} from './index'

describe('parseNumbers', () => {
  it('splits on commas, spaces and lines', () => {
    expect(parseNumbers('1, 2.5;3\n-4  5e2')).toEqual([1, 2.5, 3, -4, 500])
    expect(parseNumbers('')).toEqual([])
  })

  it('names the bad entry', () => {
    expect(() => parseNumbers('1 two 3')).toThrow(/"two" is not a number/u)
  })
})

describe('describeData', () => {
  it('summarises a data set', async () => {
    const stats = await describeData([2, 4, 4, 4, 5, 5, 7, 9])
    expect(stats).toMatchObject({
      count: 8,
      sum: 40,
      mean: 5,
      median: 4.5,
      modes: [4],
      min: 2,
      max: 9,
      range: 7,
      populationVariance: 4,
      populationStdDev: 2,
      q1: 4,
      q3: 5.5,
      iqr: 1.5,
    })
    expect(stats.sampleStdDev).toBeCloseTo(2.13809, 5)
    expect(stats.outliers).toEqual([9])
    expect(stats.geometricMean).toBeCloseTo(4.4, 0)
  })

  it('returns several modes, or none', async () => {
    expect((await describeData([1, 1, 2, 2, 3])).modes).toEqual([1, 2])
    expect((await describeData([1, 2, 3])).modes).toEqual([])
  })

  it('handles one value and skips what cannot be computed', async () => {
    const one = await describeData([5])
    expect(one).toMatchObject({ mean: 5, median: 5, populationStdDev: 0 })
    expect(one.sampleStdDev).toBeUndefined()
    expect((await describeData([-1, 2])).geometricMean).toBeUndefined()
  })

  it('needs at least one number', async () => {
    await expect(describeData([])).rejects.toThrow(ToolError)
  })
})

describe('other statistics', () => {
  it('computes percentiles and z-scores', async () => {
    expect(await percentile([1, 2, 3, 4, 5], 50)).toBe(3)
    expect(await percentile([1, 2, 3, 4], 90)).toBe(3.7)
    await expect(percentile([1], 101)).rejects.toThrow(ToolError)
    expect(await zScores([1, 2, 3])).toEqual([-1, 0, 1])
    await expect(zScores([2, 2])).rejects.toThrow(ToolError)
  })

  it('fits a line', async () => {
    const fit = await linearRegression([
      [1, 3],
      [2, 5],
      [3, 7],
      [4, 9],
    ])
    expect(fit).toEqual({ slope: 2, intercept: 1, correlation: 1, rSquared: 1 })
    await expect(
      linearRegression([
        [1, 1],
        [1, 2],
      ]),
    ).rejects.toThrow(ToolError)
  })

  it('finds normal and binomial probabilities', async () => {
    expect(await normalCdf(0)).toBe(0.5)
    expect(await normalCdf(1.96)).toBeCloseTo(0.975, 3)
    expect(await normalCdf(110, 100, 10)).toBeCloseTo(0.8413, 3)
    await expect(normalCdf(0, 0, 0)).rejects.toThrow(ToolError)
    const result = await binomial(10, 0.5, 5)
    expect(result.exactly).toBeCloseTo(0.246094, 5)
    expect(result.atMost).toBeCloseTo(0.623047, 5)
    expect(result.atLeast).toBeCloseTo(0.623047, 5)
    await expect(binomial(5, 0.5, 6)).rejects.toThrow(ToolError)
  })
})
