import { ToolError } from '../../shared/errors'

export type UrlEncodeMode =
  /** Escapes everything except letters, digits and `-_.!~*'()`. For one value inside a URL. */
  | 'component'
  /** Keeps `:/?#[]@&=+$,;` so a whole URL stays usable. */
  | 'full'
  /** Like `component` but spaces become `+`, as in HTML form submissions. */
  | 'form'

/** Percent-encodes text as UTF-8. */
export function encodeUrl(text: string, mode: UrlEncodeMode = 'component'): string {
  try {
    if (mode === 'full') return encodeURI(text)
    const encoded = encodeURIComponent(text)
    return mode === 'form' ? encoded.replaceAll('%20', '+') : encoded
  } catch (cause) {
    throw new ToolError('This text has a broken emoji or character and cannot be encoded.', 'url-encode', {
      cause,
    })
  }
}

export interface UrlDecodeOptions {
  /** Treat `+` as a space, as form submissions do. Default false. */
  plusAsSpace?: boolean
}

/** Decodes percent-encoded text. */
export function decodeUrl(text: string, options: UrlDecodeOptions = {}): string {
  try {
    return decodeURIComponent(options.plusAsSpace ? text.replaceAll('+', ' ') : text)
  } catch (cause) {
    throw new ToolError(
      'This text has a "%" that is not followed by a valid code, so it cannot be decoded.',
      'url-decode',
      { cause },
    )
  }
}
