import { ToolError } from '../../shared/errors'

export interface Base64EncodeOptions {
  /** Use `-` and `_` instead of `+` and `/` (safe in URLs and file names). Default false. */
  urlSafe?: boolean
  /** Add `=` padding. Default true, or false when `urlSafe`. */
  padding?: boolean
  /** Break the output into lines of this many characters (76 is the MIME standard). Default: one line. */
  lineLength?: number
}

/** `btoa` takes a string, so bytes go in slices; 3 bytes make 4 characters, so slices never need padding. */
const SLICE_BYTES = 3 * 8192

/** Encodes bytes to Base64 text. */
export function bytesToBase64(bytes: Uint8Array, options: Base64EncodeOptions = {}): string {
  const { urlSafe = false, padding = !urlSafe, lineLength } = options
  let output = ''
  for (let start = 0; start < bytes.length; start += SLICE_BYTES) {
    output += btoa(String.fromCharCode(...bytes.subarray(start, start + SLICE_BYTES)))
  }
  if (urlSafe) output = output.replaceAll('+', '-').replaceAll('/', '_')
  if (!padding) output = output.replace(/=+$/, '')
  if (lineLength && lineLength > 0)
    output = output.replace(new RegExp(`.{1,${lineLength}}`, 'g'), '$&\n').trimEnd()
  return output
}

/** Encodes text (as UTF-8) or bytes to Base64. */
export function encodeBase64(input: string | Uint8Array, options: Base64EncodeOptions = {}): string {
  return bytesToBase64(typeof input === 'string' ? new TextEncoder().encode(input) : input, options)
}

/**
 * Decodes Base64 to bytes. Accepts the standard and URL-safe alphabets, missing padding,
 * line breaks, and a leading `data:...;base64,` prefix.
 */
export function base64ToBytes(text: string): Uint8Array {
  const clean = text
    .replace(/^\s*data:[^,]*;base64,/i, '')
    .replace(/\s+/g, '')
    .replaceAll('-', '+')
    .replaceAll('_', '/')
    .replace(/=+$/, '')
  if (!/^[A-Za-z0-9+/]*$/.test(clean) || clean.length % 4 === 1) {
    throw new ToolError(
      'This is not valid Base64. It may contain characters outside A-Z, a-z, 0-9, + and /, or be cut short.',
      'base64-invalid',
    )
  }
  const binary = atob(clean.padEnd(Math.ceil(clean.length / 4) * 4, '='))
  return Uint8Array.from(binary, (character) => character.charCodeAt(0))
}

/** Decodes Base64 to text, failing with a clear message when the bytes are not UTF-8 text. */
export function decodeBase64(text: string): string {
  const bytes = base64ToBytes(text)
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch (cause) {
    throw new ToolError(
      'The decoded data is not text (it is probably a file or image). Download it as a file instead.',
      'base64-not-text',
      { cause },
    )
  }
}
