import type { IHasher } from 'hash-wasm'
import { ToolError } from '../../shared/errors'
import { type RunOptions, throwIfAborted } from '../../shared/options'
import { bytesToBase64 } from '../encode'

export const HASH_ALGORITHMS = [
  'md5',
  'sha1',
  'sha224',
  'sha256',
  'sha384',
  'sha512',
  'sha3-224',
  'sha3-256',
  'sha3-384',
  'sha3-512',
  'blake3',
  'crc32',
] as const

export type HashAlgorithm = (typeof HASH_ALGORITHMS)[number]

/** Algorithms that HMAC supports (it needs a block-based hash). */
export const HMAC_ALGORITHMS: readonly HashAlgorithm[] = HASH_ALGORITHMS.filter(
  (algorithm) => algorithm !== 'blake3' && algorithm !== 'crc32',
)

export type HashEncoding = 'hex' | 'base64'

export interface HashOptions {
  /** Default `hex`. */
  encoding?: HashEncoding
}

export interface StreamHashOptions extends HashOptions, RunOptions {
  /** Total size when hashing a stream, so `onProgress` can report a fraction. */
  totalBytes?: number
}

/** Bytes of a string as UTF-8, or the bytes themselves. */
const toBytes = (data: string | Uint8Array): Uint8Array =>
  typeof data === 'string' ? new TextEncoder().encode(data) : data

/** Largest input handed to `crypto.subtle` in one go; bigger inputs stream through hash-wasm. */
const SUBTLE_MAX_BYTES = 64 * 1024 * 1024
const SUBTLE_NAMES: Partial<Record<HashAlgorithm, string>> = {
  sha1: 'SHA-1',
  sha256: 'SHA-256',
  sha384: 'SHA-384',
  sha512: 'SHA-512',
}

const toHex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

const encodeDigest = (digest: Uint8Array, encoding: HashEncoding) =>
  encoding === 'base64' ? bytesToBase64(digest) : toHex(digest)

/** Creates an incremental hasher; the WASM for one algorithm loads only when it is used. */
async function createHasher(algorithm: HashAlgorithm): Promise<IHasher> {
  const lib = await import('hash-wasm')
  switch (algorithm) {
    case 'md5':
      return lib.createMD5()
    case 'sha1':
      return lib.createSHA1()
    case 'sha224':
      return lib.createSHA224()
    case 'sha256':
      return lib.createSHA256()
    case 'sha384':
      return lib.createSHA384()
    case 'sha512':
      return lib.createSHA512()
    case 'sha3-224':
      return lib.createSHA3(224)
    case 'sha3-256':
      return lib.createSHA3(256)
    case 'sha3-384':
      return lib.createSHA3(384)
    case 'sha3-512':
      return lib.createSHA3(512)
    case 'blake3':
      return lib.createBLAKE3()
    case 'crc32':
      return lib.createCRC32()
  }
}

function assertAlgorithm(algorithm: string): asserts algorithm is HashAlgorithm {
  if (!(HASH_ALGORITHMS as readonly string[]).includes(algorithm)) {
    throw new ToolError(
      `"${algorithm}" is not a supported hash. Choose one of: ${HASH_ALGORITHMS.join(', ')}.`,
      'hash-algorithm',
    )
  }
}

/** Hashes text (as UTF-8) or bytes held in memory. Uses `crypto.subtle` where the browser has the algorithm. */
export async function hashBytes(
  data: string | Uint8Array,
  algorithm: HashAlgorithm,
  options: HashOptions = {},
): Promise<string> {
  assertAlgorithm(algorithm)
  const { encoding = 'hex' } = options
  const bytes = toBytes(data)
  const subtleName = SUBTLE_NAMES[algorithm]
  if (subtleName && bytes.length <= SUBTLE_MAX_BYTES) {
    const digest = await crypto.subtle.digest(subtleName, bytes as BufferSource)
    return encodeDigest(new Uint8Array(digest), encoding)
  }
  const hasher = await createHasher(algorithm)
  return encodeDigest(hasher.init().update(bytes).digest('binary'), encoding)
}

/** Hashes a stream chunk by chunk, so a file of any size needs only a little memory. */
export async function hashStream(
  stream: ReadableStream<Uint8Array>,
  algorithm: HashAlgorithm,
  options: StreamHashOptions = {},
): Promise<string> {
  assertAlgorithm(algorithm)
  const { encoding = 'hex', totalBytes, onProgress, signal } = options
  const hasher = (await createHasher(algorithm)).init()
  const reader = stream.getReader()
  let done = 0
  try {
    for (;;) {
      throwIfAborted(signal)
      const chunk = await reader.read()
      if (chunk.done) break
      hasher.update(chunk.value)
      done += chunk.value.length
      if (totalBytes) onProgress?.(Math.min(done / totalBytes, 1))
    }
  } finally {
    reader.releaseLock()
  }
  onProgress?.(1)
  return encodeDigest(hasher.digest('binary'), encoding)
}

/** Hashes a file or blob without loading it all into memory. */
export function hashFile(
  file: Blob,
  algorithm: HashAlgorithm,
  options: StreamHashOptions = {},
): Promise<string> {
  return hashStream(file.stream() as ReadableStream<Uint8Array>, algorithm, {
    totalBytes: file.size,
    ...options,
  })
}

/** The hash of the same data under every algorithm, for a "show me all" view. */
export async function hashWithAll(
  data: string | Uint8Array,
  options: HashOptions = {},
): Promise<Record<HashAlgorithm, string>> {
  const entries = await Promise.all(
    HASH_ALGORITHMS.map(async (name) => [name, await hashBytes(data, name, options)] as const),
  )
  return Object.fromEntries(entries) as Record<HashAlgorithm, string>
}

/** HMAC of a message with a secret key (both text as UTF-8, or bytes). */
export async function hmac(
  message: string | Uint8Array,
  key: string | Uint8Array,
  algorithm: HashAlgorithm,
  options: HashOptions = {},
): Promise<string> {
  assertAlgorithm(algorithm)
  if (!HMAC_ALGORITHMS.includes(algorithm)) {
    throw new ToolError(
      `${algorithm.toUpperCase()} cannot be used with HMAC. Pick SHA-256 or another SHA or MD5 option.`,
      'hmac-algorithm',
    )
  }
  const lib = await import('hash-wasm')
  const keyBytes = toBytes(key)
  const hasher = await lib.createHMAC(createHasher(algorithm), keyBytes)
  return encodeDigest(hasher.init().update(toBytes(message)).digest('binary'), options.encoding ?? 'hex')
}

/** Compares a computed hash with one the person pasted, ignoring case and spaces. */
export function hashesMatch(computed: string, expected: string): boolean {
  const clean = (value: string) => value.replace(/\s+/g, '').toLowerCase()
  return clean(expected).length > 0 && clean(computed) === clean(expected)
}
