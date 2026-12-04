/** Finds the best quality that fits a file size. Shared by every engine that can aim for a size. */

export interface QualityAttempt<T> {
  quality: number
  size: number
  output: T
}

export interface QualitySearch {
  signal?: AbortSignal
  /** The file size to stay under, in bytes. */
  targetBytes: number
  /** Lowest quality worth trying. Default 0.05. */
  min?: number
  /** Highest quality to try. Default 0.95. */
  max?: number
  /** Smallest quality step worth searching. Default 0.01. */
  precision?: number
  /** Called after each try. */
  onTry?: (attempt: { quality: number; size: number }) => void
}

export interface QualitySearchResult<T> extends QualityAttempt<T> {
  /** False when even the lowest quality is bigger than the target. */
  reachedTarget: boolean
  /** How many times `encodeAt` ran. */
  tries: number
}

/**
 * Finds the highest quality whose file still fits `targetBytes`, by bisection (size grows with quality).
 * Tries the best quality first (done at once for small pictures), then the lowest (gives up cleanly if
 * even that is too big), then narrows in.
 */
export const searchQuality = async <T>(
  encodeAt: (quality: number) => Promise<{ output: T; size: number }>,
  search: QualitySearch,
): Promise<QualitySearchResult<T>> => {
  const { targetBytes, min = 0.05, max = 0.95, precision = 0.01 } = search
  let tries = 0
  const attempt = async (quality: number): Promise<QualityAttempt<T>> => {
    search.signal?.throwIfAborted()
    tries++
    const { output, size } = await encodeAt(quality)
    search.onTry?.({ quality, size })
    return { quality, size, output }
  }

  const best = await attempt(max)
  if (best.size <= targetBytes) return { ...best, reachedTarget: true, tries }

  const lowest = await attempt(min)
  if (lowest.size > targetBytes) return { ...lowest, reachedTarget: false, tries }

  let fits = lowest
  let low = min
  let high = max
  while (high - low > precision) {
    const middle = (low + high) / 2
    const tried = await attempt(middle)
    if (tried.size <= targetBytes) {
      fits = tried
      low = middle
    } else {
      high = middle
    }
  }
  return { ...fits, reachedTarget: true, tries }
}
