/// <reference path="./libheif.d.ts" />
/**
 * HEIC / HEIF decoding with libheif (LGPL-3.0).
 *
 * This is the ONLY file in the package that touches libheif. It is loaded lazily with `import()`,
 * so the library ships as its own separate chunk, is never merged into other code, and can be
 * swapped for another decoder by replacing this one function. See README.md in this folder.
 *
 * Browsers that decode HEIC natively (Safari) never reach this code: `decodeImage` tries the
 * browser first.
 */

import { ToolError } from '../../../shared/errors'

/** The few parts of libheif's JS API we use. */
interface HeifImage {
  get_width(): number
  get_height(): number
  display(
    target: { data: Uint8ClampedArray; width: number; height: number },
    done: (result: unknown) => void,
  ): void
}
interface LibheifModule {
  HeifDecoder: new () => { decode(file: Uint8Array): HeifImage[] }
}

export interface DecodedPixels {
  width: number
  height: number
  /** RGBA, 4 bytes per pixel. */
  data: Uint8ClampedArray
}

const loadLibheif = () => import('libheif-js/libheif-wasm/libheif-bundle.mjs')

/** Fetches the decoder (about 2 MB) without decoding anything, so a page can do it ahead of time. */
export const preloadHeic = async (): Promise<void> => {
  await loadLibheif()
}

/** Decodes the first image of a HEIC/HEIF file to RGBA pixels. */
export const decodeHeic = async (file: Uint8Array): Promise<DecodedPixels> => {
  const factory = (await loadLibheif()).default as () => LibheifModule
  const libheif = factory()

  let images: HeifImage[]
  try {
    images = new libheif.HeifDecoder().decode(file)
  } catch (error) {
    throw new ToolError(
      'This HEIC photo could not be read. It may be damaged or use a format we do not support.',
      'heic-decode',
      { cause: error },
    )
  }
  const image = images[0]
  if (!image) throw new ToolError('This HEIC file does not contain a picture.', 'heic-empty')

  const width = image.get_width()
  const height = image.get_height()
  const target = { data: new Uint8ClampedArray(width * height * 4), width, height }
  const ok = await new Promise<boolean>((resolve) =>
    image.display(target, (result) => resolve(Boolean(result))),
  )
  if (!ok) throw new ToolError('This HEIC photo could not be decoded.', 'heic-decode')
  return target
}
