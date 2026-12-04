import type { RunOptions } from './options'

/**
 * Comlink can only send a callback as an argument of its own (wrapped in `proxy()`), not inside an options
 * object, and an `AbortSignal` cannot be sent at all. This reshapes `fn(input, options)` into
 * `fn(input, options, onProgress)` for use in a worker. Cancel by terminating the worker.
 */
export const withProgressArg =
  <Input, Options extends RunOptions, Result>(fn: (input: Input, options: Options) => Promise<Result>) =>
  (
    input: Input,
    options: Omit<Options, 'onProgress' | 'signal'>,
    onProgress?: (fraction: number) => void,
  ): Promise<Result> =>
    fn(input, (onProgress ? { ...options, onProgress } : options) as Options)
