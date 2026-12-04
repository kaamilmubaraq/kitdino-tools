import { ToolError } from '../../shared/errors'
import type { RegexTestOptions, RegexTestResult } from './index'

export interface SafeRegexOptions extends RegexTestOptions {
  /** Hard limit. When it passes, the worker is killed. Default 2000 ms. */
  timeLimitMs?: number
}

/**
 * Like `testRegex`, but inside a Web Worker with a hard time limit.
 * A pattern that backtracks forever cannot be interrupted on the main thread, so
 * after `timeLimitMs` the worker is terminated and a `ToolError` explains why.
 */
export async function testRegexSafely(
  pattern: string,
  flags: string,
  text: string,
  options: SafeRegexOptions = {},
): Promise<RegexTestResult> {
  const { timeLimitMs = 2000, ...testOptions } = options
  const { wrap } = await import('comlink')
  const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
  const api = wrap<{ testRegex: typeof import('./index').testRegex }>(worker)
  let timer: ReturnType<typeof setTimeout> | undefined
  const tooSlow = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      worker.terminate()
      reject(
        new ToolError(
          'This pattern is taking too long, so it was stopped. It probably repeats a group inside a group (like (a+)+), which can run for hours. Make the pattern more specific.',
          'regex-timeout',
        ),
      )
    }, timeLimitMs)
  })
  try {
    return await Promise.race([api.testRegex(pattern, flags, text, testOptions), tooSlow])
  } finally {
    clearTimeout(timer)
    worker.terminate()
  }
}
