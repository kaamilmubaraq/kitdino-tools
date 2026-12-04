import { base64ToBytes, bytesToBase64 } from '../../dev/encode'
import { ToolError } from '../../shared/errors'

/**
 * Password-based encryption with the browser's Web Crypto.
 * PBKDF2-SHA-256 turns the password into a key; AES-256-GCM encrypts and detects tampering.
 * File layout: "KD" + version(1) + iterations(4, big-endian) + salt(16) + iv(12) + ciphertext.
 */

const MAGIC = [0x4b, 0x44, 1] as const
const HEADER_BYTES = 3 + 4 + 16 + 12
/** OWASP's 2023 advice for PBKDF2-HMAC-SHA256. */
export const DEFAULT_ITERATIONS = 600_000

export interface EncryptOptions {
  /** PBKDF2 rounds. More is slower for attackers and for you. Default 600,000. */
  iterations?: number
}

async function deriveKey(
  password: string,
  salt: Uint8Array,
  iterations: number,
  usage: KeyUsage,
): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, [
    'deriveKey',
  ])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: salt as BufferSource, iterations },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    [usage],
  )
}

/** Encrypts bytes (a file) with a password. */
export async function encryptBytes(
  data: Uint8Array,
  password: string,
  options: EncryptOptions = {},
): Promise<Uint8Array> {
  if (password === '') throw new ToolError('Enter a password first.', 'crypto-password')
  const iterations = options.iterations ?? DEFAULT_ITERATIONS
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await deriveKey(password, salt, iterations, 'encrypt')
  const encrypted = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv as BufferSource }, key, data as BufferSource),
  )
  const output = new Uint8Array(HEADER_BYTES + encrypted.length)
  output.set(MAGIC, 0)
  new DataView(output.buffer).setUint32(3, iterations)
  output.set(salt, 7)
  output.set(iv, 23)
  output.set(encrypted, HEADER_BYTES)
  return output
}

/** Decrypts bytes made by `encryptBytes`. */
export async function decryptBytes(data: Uint8Array, password: string): Promise<Uint8Array> {
  if (data.length < HEADER_BYTES + 16 || !MAGIC.every((byte, index) => data[index] === byte)) {
    throw new ToolError('This is not data encrypted by this tool, or it is damaged.', 'crypto-format')
  }
  if (password === '') throw new ToolError('Enter the password first.', 'crypto-password')
  const iterations = new DataView(data.buffer, data.byteOffset).getUint32(3)
  if (iterations < 1000 || iterations > 10_000_000)
    throw new ToolError('This data is damaged.', 'crypto-format')
  const key = await deriveKey(password, data.slice(7, 23), iterations, 'decrypt')
  try {
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: data.slice(23, HEADER_BYTES) as BufferSource },
      key,
      data.slice(HEADER_BYTES) as BufferSource,
    )
    return new Uint8Array(plain)
  } catch (cause) {
    throw new ToolError(
      'Wrong password, or the data was changed after it was encrypted.',
      'crypto-wrong-password',
      { cause },
    )
  }
}

/** Encrypts text; the result is Base64 text you can paste into a message. */
export async function encryptText(
  text: string,
  password: string,
  options: EncryptOptions = {},
): Promise<string> {
  return bytesToBase64(await encryptBytes(new TextEncoder().encode(text), password, options))
}

/** Decrypts text made by `encryptText`. */
export async function decryptText(encrypted: string, password: string): Promise<string> {
  const plain = await decryptBytes(base64ToBytes(encrypted), password)
  return new TextDecoder().decode(plain)
}
