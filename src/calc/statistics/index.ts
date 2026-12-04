/** Statistics calculator on simple-statistics (ISC). The library loads on first use. */
import { ToolError } from '../../shared/errors'
import { roundSignificant } from '../shared'

/** Reads numbers separated by spaces, commas, semicolons or new lines. Throws a `ToolError` naming the bad entry. */
export const parseNumbers = (text: string): number[] =>
  text
    .split(/[\s,;]+/u)
    .filter(Boolean)
    .map((token) => {
      const value = Number(token)
      if (!Number.isFinite(value)) throw new ToolError(`"${token}" is not a number.`, 'stats-bad-number')
      return value
    })

export interface DescriptiveStats {
  count: number
  sum: number
  mean: number
  median: number
  /** Every value that appears most often. Empty when no value repeats. */
  modes: number[]
  min: number
  max: number
  range: number
  /** Quartiles use linear interpolation, the same as Excel's QUARTILE.INC. */
  q1: number
  q3: number
  iqr: number
  /** Values more than 1.5 x IQR outside the quartiles. */
  outliers: number[]
  populationVariance: number
  populationStdDev: number
  /** Need at least two values. */
  sampleVariance?: number
  sampleStdDev?: number
  /** Standard error of the mean; needs at least two values. */
  standardError?: number
  /** Only for positive values. */
  geometricMean?: number
}

const tidy = (value: number): number => roundSignificant(value, 12)

const requireValues = (values: readonly unknown[], minimum = 1) => {
  if (values.length < minimum) {
    throw new ToolError(
      minimum === 1 ? 'Enter at least one number.' : `Enter at least ${minimum} numbers.`,
      'stats-too-few',
    )
  }
}

/** Mean, median, mode, spread, quartiles and outliers for a list of numbers. */
export const describeData = async (values: readonly number[]): Promise<DescriptiveStats> => {
  requireValues(values)
  const ss = await import('simple-statistics')
  const sorted = [...values].sort((a, b) => a - b)
  const q1 = ss.quantileSorted(sorted, 0.25)
  const q3 = ss.quantileSorted(sorted, 0.75)
  const iqr = q3 - q1

  const counts = new Map<number, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  const top = Math.max(...counts.values())
  const modes =
    top > 1
      ? [...counts]
          .filter(([, count]) => count === top)
          .map(([value]) => value)
          .sort((a, b) => a - b)
      : []

  const result: DescriptiveStats = {
    count: values.length,
    sum: tidy(ss.sum(values)),
    mean: tidy(ss.mean(values)),
    median: ss.medianSorted(sorted),
    modes,
    min: sorted[0]!,
    max: sorted[sorted.length - 1]!,
    range: tidy(sorted[sorted.length - 1]! - sorted[0]!),
    q1: tidy(q1),
    q3: tidy(q3),
    iqr: tidy(iqr),
    outliers: sorted.filter((value) => value < q1 - 1.5 * iqr || value > q3 + 1.5 * iqr),
    populationVariance: tidy(ss.variance(values)),
    populationStdDev: tidy(ss.standardDeviation(values)),
  }
  if (values.length > 1) {
    result.sampleVariance = tidy(ss.sampleVariance(values))
    result.sampleStdDev = tidy(ss.sampleStandardDeviation(values))
    result.standardError = tidy(ss.sampleStandardDeviation(values) / Math.sqrt(values.length))
  }
  if (sorted[0]! > 0) result.geometricMean = tidy(ss.geometricMean(values))
  return result
}

/** The value below which `p` percent of the data falls (`p` from 0 to 100). */
export const percentile = async (values: readonly number[], p: number): Promise<number> => {
  requireValues(values)
  if (!(p >= 0 && p <= 100))
    throw new ToolError('A percentile must be between 0 and 100.', 'stats-percentile')
  const { quantile } = await import('simple-statistics')
  return tidy(quantile([...values], p / 100))
}

/** How many standard deviations each value is from the mean (sample standard deviation). */
export const zScores = async (values: readonly number[]): Promise<number[]> => {
  requireValues(values, 2)
  const { mean, sampleStandardDeviation } = await import('simple-statistics')
  const centre = mean(values)
  const spread = sampleStandardDeviation(values)
  if (spread === 0)
    throw new ToolError('All values are the same, so z-scores are not defined.', 'stats-no-spread')
  return values.map((value) => tidy((value - centre) / spread))
}

export interface Regression {
  slope: number
  intercept: number
  /** Pearson correlation, -1 to 1. */
  correlation: number
  rSquared: number
}

/** Straight line through (x, y) pairs by least squares. */
export const linearRegression = async (
  points: readonly (readonly [number, number])[],
): Promise<Regression> => {
  requireValues(points, 2)
  const ss = await import('simple-statistics')
  const pairs = points.map(([x, y]) => [x, y] as [number, number])
  if (new Set(pairs.map(([x]) => x)).size < 2)
    throw new ToolError('The x values need at least two different numbers.', 'stats-no-spread')
  const { m, b } = ss.linearRegression(pairs)
  return {
    slope: tidy(m),
    intercept: tidy(b),
    correlation: tidy(
      ss.sampleCorrelation(
        pairs.map(([x]) => x),
        pairs.map(([, y]) => y),
      ),
    ),
    rSquared: tidy(ss.rSquared(pairs, ss.linearRegressionLine({ m, b }))),
  }
}

/** Probability that a normal variable is at most `x`. */
export const normalCdf = async (x: number, mean = 0, standardDeviation = 1): Promise<number> => {
  if (!(standardDeviation > 0))
    throw new ToolError('The standard deviation must be more than 0.', 'stats-bad-sd')
  const { cumulativeStdNormalProbability } = await import('simple-statistics')
  return tidy(cumulativeStdNormalProbability((x - mean) / standardDeviation))
}

export interface BinomialResult {
  /** P(X = k) */
  exactly: number
  /** P(X <= k) */
  atMost: number
  /** P(X >= k) */
  atLeast: number
}

/** Chance of `k` successes in `n` tries with success chance `p`. */
export const binomial = async (n: number, p: number, k: number): Promise<BinomialResult> => {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0 || k > n) {
    throw new ToolError('Use whole numbers with 0 <= k <= n.', 'stats-bad-binomial')
  }
  if (!(p >= 0 && p <= 1))
    throw new ToolError('The chance of success must be between 0 and 1.', 'stats-bad-binomial')
  const { binomialDistribution } = await import('simple-statistics')
  const pmf = binomialDistribution(n, p)
  if (!pmf)
    throw new ToolError('Those numbers do not make a valid binomial distribution.', 'stats-bad-binomial')
  const below = pmf.slice(0, k).reduce((sum, value) => sum + value, 0)
  const at = pmf[k] ?? 0
  return { exactly: tidy(at), atMost: tidy(Math.min(1, below + at)), atLeast: tidy(Math.min(1, 1 - below)) }
}
