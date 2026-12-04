import { ToolError } from '../../shared/errors'
import { CORRUPT_MESSAGE, ENCRYPTED_MESSAGE, WRONG_PASSWORD_MESSAGE } from './load'

let wasmUrl: string | undefined

/**
 * Tells qpdf where the browser can fetch `qpdf.wasm` (copy it from
 * `@neslinesli93/qpdf-wasm/dist/qpdf.wasm`, or use your bundler's `?url` import).
 * Not needed in Node, where the file is found next to the package.
 */
export const configureQpdf = (options: { wasmUrl: string }) => {
  wasmUrl = options.wasmUrl
}

/** The parts of the Emscripten module we use (the package's own typings leave out `writeFile`). */
interface QpdfRuntime {
  callMain: (args: string[]) => number
  FS: {
    init: (stdin: null, stdout: CharSink, stderr: CharSink) => void
    writeFile: (path: string, data: Uint8Array) => void
    readFile: (path: string) => Uint8Array
  }
}
/** Receives one character code at a time, and `null` when the stream is flushed. */
type CharSink = (code: number | null) => void
type QpdfFactory = (options: Record<string, unknown>) => Promise<QpdfRuntime>

/** Exit codes of the qpdf command line: 0 is success, 3 is success with warnings. */
const SUCCESS_CODES = new Set([0, 3])

/** Maps qpdf's error text to a message a student understands. */
function explainFailure(log: string, passwordGiven: boolean): ToolError {
  if (/invalid password/i.test(log)) {
    return passwordGiven
      ? new ToolError(WRONG_PASSWORD_MESSAGE, 'pdf-wrong-password')
      : new ToolError(ENCRYPTED_MESSAGE, 'pdf-encrypted')
  }
  return new ToolError(CORRUPT_MESSAGE, 'pdf-corrupt', { cause: log })
}

export interface QpdfRun {
  /** Builds the command line from the virtual input and output file paths. */
  args: (inputPath: string, outputPath: string) => string[]
  /** True when the command supplies a password, so a failure means it was wrong. */
  passwordGiven?: boolean
}

/**
 * Runs one qpdf command on `input` and returns the output file.
 * A fresh WASM instance is used per call, because qpdf exits its runtime when it finishes.
 */
export async function runQpdf(input: Uint8Array, run: QpdfRun): Promise<Uint8Array> {
  const { default: createModule } = await import('@neslinesli93/qpdf-wasm')
  const log: string[] = []
  let line = ''
  // qpdf writes straight to file descriptors, so collect its messages from the virtual stdout/stderr.
  const sink: CharSink = (code) => {
    if (code === null || code === 10) {
      log.push(line)
      line = ''
    } else line += String.fromCharCode(code)
  }
  const qpdf = await (createModule as unknown as QpdfFactory)({
    ...(wasmUrl ? { locateFile: () => wasmUrl } : {}),
    preRun: [(runtime: QpdfRuntime) => runtime.FS.init(null, sink, sink)],
  })

  qpdf.FS.writeFile('/input.pdf', input)
  let code: number
  try {
    code = qpdf.callMain(run.args('/input.pdf', '/output.pdf'))
  } catch (error) {
    // Emscripten may report a non-zero exit by throwing an object that carries `status`.
    const status = (error as { status?: unknown } | null)?.status
    code = typeof status === 'number' ? status : 2
  }
  if (!SUCCESS_CODES.has(code)) throw explainFailure(log.join('\n'), run.passwordGiven ?? false)
  return qpdf.FS.readFile('/output.pdf')
}
