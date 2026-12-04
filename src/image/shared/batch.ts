/** Runs one engine function over many files, one at a time, so a bad file never stops the rest. */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'

/** One file of a batch: either a result or the reason it failed. */
export interface BatchItem<T> {
  file: File
  result?: T
  /** A message safe to show people. */
  error?: string
}

/**
 * Calls `work` for each file in order. `onProgress` gets the fraction of files finished.
 * Aborting through `signal` stops the batch and rejects; a failing file is recorded and skipped.
 */
export const runBatch = async <T>(
  files: readonly File[],
  work: (file: File) => Promise<T>,
  options: RunOptions = {},
): Promise<BatchItem<T>[]> => {
  const items: BatchItem<T>[] = []
  for (const [index, file] of files.entries()) {
    options.signal?.throwIfAborted()
    try {
      items.push({ file, result: await work(file) })
    } catch (error) {
      if (options.signal?.aborted) throw error
      items.push({
        file,
        error: error instanceof ToolError ? error.message : `We could not process ${file.name}.`,
      })
    }
    options.onProgress?.((index + 1) / files.length)
  }
  return items
}
