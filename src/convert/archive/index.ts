/**
 * archive: create and open ZIP files, gzip and gunzip. Everything happens on the device.
 *
 * Modes: `zip` (create), `extract` (list and unpack), `gzip`, `gunzip`.
 * ZIP uses fflate (MIT). gzip uses the browser's native `CompressionStream`, which is fast and streams.
 * Works in browsers and Node 20+. The helpers that take `File`/`Blob` are in `web.ts`.
 */

import type { Zippable } from 'fflate'
import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'

// ---------------------------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------------------------

/**
 * Cleans a path for use inside a ZIP: forward slashes, no drive letter, no leading slash and no `..`.
 * This stops a hostile archive from writing outside the folder you extract into ("zip slip").
 * Returns an empty string when nothing safe is left.
 */
export const safeEntryPath = (path: string): string =>
  path
    .replace(/\\/g, '/')
    .replace(/^[a-zA-Z]:/, '')
    .split('/')
    .filter((part) => part !== '' && part !== '.' && part !== '..')
    .join('/')

/** Already-compressed types gain nothing from deflate, so they are stored as they are (much faster). */
const STORED_EXTENSIONS = new Set([
  'zip',
  'gz',
  'tgz',
  'bz2',
  'xz',
  '7z',
  'rar',
  'zst',
  'jpg',
  'jpeg',
  'png',
  'gif',
  'webp',
  'avif',
  'heic',
  'heif',
  'mp3',
  'm4a',
  'aac',
  'ogg',
  'opus',
  'flac',
  'mp4',
  'm4v',
  'mov',
  'mkv',
  'webm',
  'avi',
  'pdf',
  'docx',
  'xlsx',
  'pptx',
  'odt',
  'ods',
  'odp',
  'epub',
  'woff',
  'woff2',
])

export const isAlreadyCompressed = (path: string) =>
  STORED_EXTENSIONS.has(path.split('.').pop()?.toLowerCase() ?? '')

// ---------------------------------------------------------------------------------------------
// Create a ZIP
// ---------------------------------------------------------------------------------------------

export interface ZipEntryInput {
  /** Path inside the ZIP, such as `photos/cat.jpg`. Cleaned with `safeEntryPath`. */
  path: string
  /** The file's bytes, or a stream of them (use `file.stream()` for big files). */
  data: Uint8Array | ReadableStream<Uint8Array>
  /** Last modified time. Defaults to now. */
  modified?: Date
}

export interface ZipOptions extends RunOptions {
  /** 0 (store) to 9 (smallest). Default 6. Photos, videos and other compressed files are always stored. */
  level?: number
}

const CHUNK = 1 << 20

/** Reads a Uint8Array in 1 MiB slices, or a stream chunk by chunk. */
async function* chunksOf(data: ZipEntryInput['data']): AsyncGenerator<Uint8Array> {
  if (data instanceof Uint8Array) {
    for (let at = 0; at < data.length; at += CHUNK) yield data.subarray(at, at + CHUNK)
    return
  }
  const reader = data.getReader()
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) return
      yield value
    }
  } finally {
    reader.releaseLock()
  }
}

/**
 * Builds a ZIP as a list of chunks, reading each file piece by piece so memory stays low.
 * Wrap the chunks in a `Blob` to download without copying them together.
 */
export const zipToChunks = async (
  entries: readonly ZipEntryInput[],
  options: ZipOptions = {},
): Promise<Uint8Array[]> => {
  const level = options.level ?? 6
  if (!Number.isInteger(level) || level < 0 || level > 9) {
    throw new ToolError('The compression level must be a whole number from 0 to 9.', 'zip-level')
  }
  const { Zip, ZipDeflate, ZipPassThrough } = await import('fflate')

  const seen = new Set<string>()
  const prepared = entries.map((entry) => {
    const path = safeEntryPath(entry.path)
    if (!path) throw new ToolError(`"${entry.path}" is not a usable file name for a ZIP.`, 'zip-path')
    if (seen.has(path))
      throw new ToolError(`Two files would both be called "${path}" inside the ZIP.`, 'zip-duplicate')
    seen.add(path)
    return { ...entry, path }
  })
  if (prepared.length === 0) throw new ToolError('Add at least one file to make a ZIP.', 'zip-empty')

  const chunks: Uint8Array[] = []
  let failure: Error | undefined
  const zip = new Zip((error, chunk) => {
    if (error) failure = error
    else chunks.push(chunk)
  })

  for (const [index, entry] of prepared.entries()) {
    throwIfAborted(options.signal)
    const file =
      level === 0 || isAlreadyCompressed(entry.path)
        ? new ZipPassThrough(entry.path)
        : new ZipDeflate(entry.path, { level: level as 1 })
    file.mtime = entry.modified ?? new Date()
    zip.add(file)
    const parts = chunksOf(entry.data)
    let next = await parts.next()
    if (next.done) file.push(new Uint8Array(), true) // an empty file
    while (!next.done) {
      const current = next.value
      next = await parts.next()
      file.push(current, next.done === true)
      throwIfAborted(options.signal)
    }
    options.onProgress?.((index + 1) / prepared.length)
  }
  zip.end()
  if (failure)
    throw new ToolError('Something went wrong while building the ZIP.', 'zip-failed', { cause: failure })
  return chunks
}

const join = (chunks: readonly Uint8Array[]) => {
  const out = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0))
  let at = 0
  for (const chunk of chunks) {
    out.set(chunk, at)
    at += chunk.length
  }
  return out
}

/** Builds a ZIP and returns it as one `Uint8Array`. */
export const createZip = async (
  entries: readonly ZipEntryInput[],
  options: ZipOptions = {},
): Promise<Uint8Array> => join(await zipToChunks(entries, options))

// ---------------------------------------------------------------------------------------------
// Read a ZIP
// ---------------------------------------------------------------------------------------------

export interface ZipEntryInfo {
  /** Path inside the ZIP (already cleaned with `safeEntryPath`). */
  path: string
  /** Size once unpacked. */
  size: number
  /** Size inside the ZIP. */
  compressedSize: number
  /** True for folders. */
  directory: boolean
}

/** Largest total size we unpack, as a guard against "zip bombs" (tiny files that explode to terabytes). */
export const DEFAULT_MAX_UNPACKED_BYTES = 2 * 1024 ** 3

const unzipError = (error: unknown) => {
  const message = error instanceof Error ? error.message : ''
  if (/encrypt|password/i.test(message)) {
    return new ToolError(
      'This ZIP is password protected. We cannot open protected ZIPs yet.',
      'zip-encrypted',
      { cause: error },
    )
  }
  if (/unknown compression type/i.test(message)) {
    return new ToolError('This ZIP uses a compression method we do not support.', 'zip-method', {
      cause: error,
    })
  }
  return new ToolError('This file is not a valid ZIP, or it is damaged.', 'zip-invalid', { cause: error })
}

/** Lists what is inside a ZIP without unpacking anything. */
export const listZip = async (zip: Uint8Array): Promise<ZipEntryInfo[]> => {
  const { unzipSync } = await import('fflate')
  const entries: ZipEntryInfo[] = []
  try {
    unzipSync(zip, {
      filter: (file) => {
        const path = safeEntryPath(file.name)
        if (path) {
          entries.push({
            path,
            size: file.originalSize,
            compressedSize: file.size,
            directory: file.name.endsWith('/'),
          })
        }
        return false
      },
    })
  } catch (error) {
    throw unzipError(error)
  }
  return entries
}

export interface ExtractOptions extends RunOptions {
  /** Unpack only these paths (as listed by `listZip`). Default: everything. */
  only?: readonly string[]
  /** Refuse to unpack more than this many bytes in total. Default 2 GiB. */
  maxBytes?: number
}

export interface ExtractedFile {
  path: string
  data: Uint8Array
}

/** Unpacks files from a ZIP into memory. Folders are skipped (their files carry the full path). */
export const extractZip = async (zip: Uint8Array, options: ExtractOptions = {}): Promise<ExtractedFile[]> => {
  const { unzipSync } = await import('fflate')
  const wanted = options.only ? new Set(options.only) : undefined
  const limit = options.maxBytes ?? DEFAULT_MAX_UNPACKED_BYTES
  let total = 0
  const names = new Map<string, string>() // path inside the zip -> cleaned path

  let files: ReturnType<typeof unzipSync>
  try {
    files = unzipSync(zip, {
      filter: (file) => {
        throwIfAborted(options.signal)
        const path = safeEntryPath(file.name)
        if (!path || file.name.endsWith('/') || (wanted && !wanted.has(path))) return false
        total += file.originalSize
        if (total > limit) {
          throw new ToolError(
            'This ZIP would unpack to more data than we can safely handle in the browser. Open it with a desktop app instead.',
            'zip-too-large',
          )
        }
        names.set(file.name, path)
        return true
      },
    })
  } catch (error) {
    if (error instanceof ToolError || (error instanceof DOMException && error.name === 'AbortError'))
      throw error
    throw unzipError(error)
  }
  return Object.entries(files).map(([name, data]) => ({ path: names.get(name) ?? safeEntryPath(name), data }))
}

/** Turns extracted files back into a ZIP: handy to re-pack a selection. */
export const toZippable = (files: readonly ExtractedFile[]): Zippable =>
  Object.fromEntries(files.map((file) => [file.path, file.data]))

// ---------------------------------------------------------------------------------------------
// gzip
// ---------------------------------------------------------------------------------------------

const pipeBytes = async (
  data: Uint8Array,
  stream: { readable: ReadableStream<Uint8Array>; writable: WritableStream<Uint8Array> },
) => {
  const writer = stream.writable.getWriter()
  const writing = writer.write(data as Uint8Array<ArrayBuffer>).then(() => writer.close())
  writing.catch(() => undefined) // a failure here also errors the reader below, which is what we report
  const chunks: Uint8Array[] = []
  const reader = stream.readable.getReader()
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      chunks.push(value)
    }
    await writing
  } finally {
    reader.releaseLock()
  }
  return join(chunks)
}

const requireCompressionStream = () => {
  if (typeof CompressionStream === 'undefined' || typeof DecompressionStream === 'undefined') {
    throw new ToolError('This browser is too old for gzip here. Please update it.', 'gzip-unsupported')
  }
}

/** Compresses bytes to gzip with the browser's built-in compressor. */
export const gzipBytes = async (data: Uint8Array): Promise<Uint8Array> => {
  requireCompressionStream()
  return pipeBytes(data, new CompressionStream('gzip') as never)
}

/** Unpacks gzip bytes. */
export const gunzipBytes = async (data: Uint8Array): Promise<Uint8Array> => {
  requireCompressionStream()
  if (data.length < 2 || data[0] !== 0x1f || data[1] !== 0x8b) {
    throw new ToolError('This is not a gzip file. gzip files usually end in .gz.', 'gzip-invalid')
  }
  try {
    return await pipeBytes(data, new DecompressionStream('gzip') as never)
  } catch (error) {
    throw new ToolError('This gzip file is damaged and cannot be unpacked.', 'gzip-damaged', { cause: error })
  }
}

/** `notes.txt` becomes `notes.txt.gz`; `notes.txt.gz` becomes `notes.txt`; `archive.tgz` becomes `archive.tar`. */
export const gzipName = (name: string, direction: 'compress' | 'extract'): string => {
  if (direction === 'compress') return `${name}.gz`
  if (/\.tgz$/i.test(name)) return name.replace(/\.tgz$/i, '.tar')
  return /\.gz$/i.test(name) ? name.replace(/\.gz$/i, '') : `${name}.out`
}
