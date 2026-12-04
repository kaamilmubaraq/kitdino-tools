/**
 * media-trim: pure options for cutting a video (or sound) to a start and end time.
 *
 * A cut starts as a lossless copy when a keyframe sits close enough to the start, and is encoded again otherwise,
 * so the result starts where you asked. `reencode: 'always'` skips the copy and is exact to the frame.
 * The browser work is in `web.ts`.
 */

import { ToolError } from '../../shared/errors'
import type { RunOptions } from '../../shared/options'
import { resolveRange, type TimeRange } from '../shared/time'

/** How far before the chosen start a copied cut may begin, in seconds. Beyond this we encode again. */
export const COPY_TOLERANCE_SECONDS = 0.5

export interface TrimOptions extends RunOptions {
  /** Seconds. Default 0. */
  start?: number
  /** Seconds. Default the end of the file. */
  end?: number
  /** `auto` copies untouched when it can (fast, no quality loss); `always` encodes again (exact). Default `auto`. */
  reencode?: 'auto' | 'always'
}

/** Checks the start and end against the length, with a message a person can act on. */
export const resolveTrimRange = (options: Pick<TrimOptions, 'start' | 'end'>, duration: number): TimeRange =>
  resolveRange(options, duration, (message) => new ToolError(message, 'trim-range'))

export interface TrimResult {
  blob: Blob
  name: string
  start: number
  end: number
  bytesBefore: number
  bytesAfter: number
}
