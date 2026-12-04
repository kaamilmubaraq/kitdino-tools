/** Options every long-running engine function accepts. */
export interface RunOptions {
  /** Called with a fraction from 0 to 1. */
  onProgress?: (fraction: number) => void
  /** Stops the work when aborted. */
  signal?: AbortSignal
}

export const throwIfAborted = (signal?: AbortSignal) => signal?.throwIfAborted()
