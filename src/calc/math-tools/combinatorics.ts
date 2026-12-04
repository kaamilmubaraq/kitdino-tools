import { ToolError } from '../../shared/errors'

const MAX_FACTORIAL = 1000

const checkWhole = (value: number, what: string) => {
  if (!Number.isInteger(value) || value < 0)
    throw new ToolError(`${what} must be a whole number, 0 or more.`, 'combinatorics-bad-number')
}

/** n! as an exact BigInt. Limited to n <= 1000. */
export const factorial = (n: number): bigint => {
  checkWhole(n, 'n')
  if (n > MAX_FACTORIAL)
    throw new ToolError(`n is too large. The limit is ${MAX_FACTORIAL}.`, 'combinatorics-too-large')
  let result = 1n
  for (let i = 2n; i <= BigInt(n); i++) result *= i
  return result
}

/** Ordered arrangements of r items out of n: n! / (n - r)! */
export const permutations = (n: number, r: number): bigint => {
  checkWhole(n, 'n')
  checkWhole(r, 'r')
  if (r > n) throw new ToolError('r cannot be larger than n.', 'combinatorics-r-too-large')
  let result = 1n
  for (let i = BigInt(n - r) + 1n; i <= BigInt(n); i++) result *= i
  return result
}

/** Ways to choose r items out of n when order does not matter: n! / (r! (n - r)!) */
export const combinations = (n: number, r: number): bigint => {
  checkWhole(n, 'n')
  checkWhole(r, 'r')
  if (r > n) throw new ToolError('r cannot be larger than n.', 'combinatorics-r-too-large')
  const smaller = BigInt(Math.min(r, n - r))
  let result = 1n
  for (let i = 1n; i <= smaller; i++) result = (result * (BigInt(n) - smaller + i)) / i
  return result
}

/** Prime factors in order: 360 gives [2, 2, 2, 3, 3, 5]. Works for whole numbers up to 2^53. */
export const primeFactors = (value: number): number[] => {
  if (!Number.isSafeInteger(value) || value < 2)
    throw new ToolError('Enter a whole number of 2 or more.', 'prime-bad-number')
  const factors: number[] = []
  let rest = value
  for (let divisor = 2; divisor * divisor <= rest; divisor += divisor === 2 ? 1 : 2) {
    while (rest % divisor === 0) {
      factors.push(divisor)
      rest /= divisor
    }
  }
  if (rest > 1) factors.push(rest)
  return factors
}

export const isPrime = (value: number): boolean => primeFactors(value).length === 1
