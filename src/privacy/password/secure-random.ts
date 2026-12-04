/**
 * Unbiased random numbers from the browser's cryptographic generator.
 * Shared by every engine that needs fair randomness (passwords, ids, wheels, dice).
 */

const UINT32_RANGE = 0x1_0000_0000

/** A uniformly random integer in `[0, maxExclusive)`. Rejects values that would bias the result. */
export function secureRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > UINT32_RANGE) {
    throw new RangeError('maxExclusive must be an integer from 1 to 2^32')
  }
  if (maxExclusive === 1) return 0
  // Largest multiple of maxExclusive that fits in 32 bits; values above it are thrown away.
  const limit = UINT32_RANGE - (UINT32_RANGE % maxExclusive)
  const buffer = new Uint32Array(1)
  do {
    crypto.getRandomValues(buffer)
  } while (buffer[0]! >= limit)
  return buffer[0]! % maxExclusive
}

/** A uniformly random integer in `[min, max]`, both included. */
export function secureRandomBetween(min: number, max: number): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
    throw new RangeError('Expected integers with min <= max')
  }
  const span = max - min + 1
  if (span <= UINT32_RANGE) return min + secureRandomInt(span)
  // Wider than 32 bits: combine two draws and reject the uneven tail.
  const wide = 2 ** 53
  if (span > wide) throw new RangeError('Range is too wide')
  const limit = wide - (wide % span)
  const buffer = new Uint32Array(2)
  let value: number
  do {
    crypto.getRandomValues(buffer)
    value = (buffer[0]! & 0x1f_ffff) * UINT32_RANGE + buffer[1]!
  } while (value >= limit)
  return min + (value % span)
}

/** A random float in `[0, 1)` with 53 bits of randomness. */
export function secureRandomUnit(): number {
  const buffer = new Uint32Array(2)
  crypto.getRandomValues(buffer)
  return ((buffer[0]! & 0x1f_ffff) * UINT32_RANGE + buffer[1]!) / 2 ** 53
}

/** Fisher-Yates shuffle. Returns a new array and leaves the input alone. */
export function secureShuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index--) {
    const other = secureRandomInt(index + 1)
    ;[result[index], result[other]] = [result[other]!, result[index]!]
  }
  return result
}

/** One random item from a non-empty list. */
export function secureRandomItem<T>(items: readonly T[]): T {
  if (items.length === 0) throw new RangeError('Cannot pick from an empty list')
  return items[secureRandomInt(items.length)]!
}
