/**
 * background-remove: the pure parts. Model catalogue, option checking and the pixel maths for cutting a
 * subject out of a picture and putting it on something else.
 *
 * Everything here works on plain arrays, so it runs (and is tested) without a browser.
 * The browser parts are in `web.ts` (ML model, canvas) and `worker.ts` (the same off the main thread).
 *
 * How it works: a segmentation model looks at the picture and returns a *mask*, one byte per pixel
 * (0 = background, 255 = subject). The mask is cleaned up, resized and written into the picture's alpha
 * channel. A new background is then drawn underneath.
 */

import { parseHexColor, renameForFormat } from '@kitdino/tools/image/shared/formats'
import { centeredRectForRatio, type Rect, type Size, wholePixels } from '@kitdino/tools/image/shared/geometry'
import { ToolError } from '@kitdino/tools/shared/errors'
import type { RunOptions } from '@kitdino/tools/shared/options'

/* ---------------------------------------------------------------------------------------------
 * Models
 * ------------------------------------------------------------------------------------------- */

export type ModelKey = 'birefnet-lite' | 'modnet'
export type Device = 'webgpu' | 'wasm'
export type ModelDtype = 'fp32' | 'fp16'

/** One downloadable build of a model. */
export interface ModelVariant {
  dtype: ModelDtype
  /** Download size in megabytes (the `.onnx` file on the Hugging Face CDN). */
  megabytes: number
}

export interface BackgroundModel {
  key: ModelKey
  /** Hugging Face repository the weights are loaded from at run time (never bundled). */
  repo: string
  /** Licence of the weights, checked on the model card. Only permissive licences are allowed here. */
  licence: 'MIT' | 'Apache-2.0'
  label: string
  /** What it is good at, in a few words. */
  strength: string
  /** Files to download, per device, in the order to try them. */
  variants: Record<Device, readonly ModelVariant[]>
  /** How the picture is fed to the network. */
  input: {
    /** Name of the network's image input. */
    name: string
    mean: readonly [number, number, number]
    std: readonly [number, number, number]
    /** A fixed square size, in pixels. */
    fixedSide?: number
    /** Or: scale the shortest side to this, and round both sides to a multiple of `multipleOf`. */
    shortestSide?: number
    multipleOf?: number
    /** Never feed a side longer than this. */
    longestSide?: number
  }
  /** `true` when the network returns logits that need a sigmoid, `false` when it returns 0 to 1 already. */
  logits: boolean
}

/**
 * The models we use. Weights must be MIT, Apache-2.0 or BSD. Never add BRIA RMBG (non-commercial) or
 * anything from @imgly/background-removal (AGPL).
 *
 * - BiRefNet lite: https://huggingface.co/onnx-community/BiRefNet_lite-ONNX, licence MIT (model card, 2026-12-04).
 *   Original model: ZhengPeng7/BiRefNet_lite, also MIT. General purpose, very good edges. Needs 1024 x 1024 input.
 * - MODNet: https://huggingface.co/Xenova/modnet, licence Apache-2.0 (model card, 2026-12-04).
 *   Portrait matting: fast and small, best for people.
 */
export const BACKGROUND_MODELS: Readonly<Record<ModelKey, BackgroundModel>> = {
  'birefnet-lite': {
    key: 'birefnet-lite',
    repo: 'onnx-community/BiRefNet_lite-ONNX',
    licence: 'MIT',
    label: 'High quality',
    strength: 'Any subject: people, products, animals, hair and fine edges',
    variants: {
      webgpu: [
        { dtype: 'fp16', megabytes: 115 },
        { dtype: 'fp32', megabytes: 224 },
      ],
      wasm: [{ dtype: 'fp32', megabytes: 224 }],
    },
    input: { name: 'input_image', mean: [0.485, 0.456, 0.406], std: [0.229, 0.224, 0.225], fixedSide: 1024 },
    logits: true,
  },
  modnet: {
    key: 'modnet',
    repo: 'Xenova/modnet',
    licence: 'Apache-2.0',
    label: 'Fast',
    strength: 'People and portraits, small download',
    variants: {
      webgpu: [{ dtype: 'fp32', megabytes: 26 }],
      wasm: [{ dtype: 'fp32', megabytes: 26 }],
    },
    input: {
      name: 'input',
      mean: [0.5, 0.5, 0.5],
      std: [0.5, 0.5, 0.5],
      shortestSide: 512,
      multipleOf: 32,
      longestSide: 1280,
    },
    logits: false,
  },
}

export const MODEL_KEYS = Object.keys(BACKGROUND_MODELS) as ModelKey[]

/** The model to start with: the big accurate one when the graphics chip can run it, the small one otherwise. */
export const defaultModelFor = (device: Device): ModelKey =>
  device === 'webgpu' ? 'birefnet-lite' : 'modnet'

export const isModelKey = (value: unknown): value is ModelKey =>
  typeof value === 'string' && value in BACKGROUND_MODELS

/** Size of the first download for a model on a device, in megabytes. */
export const downloadMegabytes = (model: ModelKey, device: Device): number =>
  BACKGROUND_MODELS[model].variants[device][0]?.megabytes ?? 0

/**
 * What to try when a model loads but cannot run on a device (a graphics chip with too few buffers, no memory).
 * The big model gives way to the small one; the small one gives way to the processor. `undefined` when
 * nothing is left. The runtime cannot be reused after a failed run, so start the next try in a fresh worker.
 */
export const nextFallback = (
  model: ModelKey,
  device: Device,
): { model: ModelKey; device: Device } | undefined => {
  if (model === 'birefnet-lite') return { model: 'modnet', device }
  return device === 'webgpu' ? { model: 'modnet', device: 'wasm' } : undefined
}

/** Size the picture is shown to the network at. */
export const planModelInput = (model: BackgroundModel, width: number, height: number): Size => {
  const { fixedSide, shortestSide, multipleOf = 1, longestSide } = model.input
  if (fixedSide) return { width: fixedSide, height: fixedSide }
  let scale = shortestSide ? shortestSide / Math.min(width, height) : 1
  if (longestSide) scale = Math.min(scale, longestSide / Math.max(width, height))
  const round = (value: number) => Math.max(multipleOf, Math.round((value * scale) / multipleOf) * multipleOf)
  return { width: round(width), height: round(height) }
}

/** RGBA pixels to the planar float layout networks expect: R plane, G plane, B plane, normalised. */
export const rgbaToPlanar = (
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  mean: readonly [number, number, number],
  std: readonly [number, number, number],
): Float32Array => {
  const pixels = width * height
  const out = new Float32Array(pixels * 3)
  for (let channel = 0; channel < 3; channel++) {
    const offset = channel * pixels
    const m = mean[channel]!
    const s = std[channel]!
    for (let i = 0; i < pixels; i++) out[offset + i] = (rgba[i * 4 + channel]! / 255 - m) / s
  }
  return out
}

/** The network's output to a mask of bytes (0 to 255). Applies a sigmoid for networks that return logits. */
export const outputToMask = (values: ArrayLike<number>, logits: boolean): Uint8Array => {
  const mask = new Uint8Array(values.length)
  for (let i = 0; i < values.length; i++) {
    const raw = values[i]!
    const probability = logits ? 1 / (1 + Math.exp(-raw)) : raw
    mask[i] = Math.round(Math.min(1, Math.max(0, probability)) * 255)
  }
  return mask
}

/* ---------------------------------------------------------------------------------------------
 * Masks
 * ------------------------------------------------------------------------------------------- */

/** One byte per pixel, row by row: 0 is background and 255 is subject. */
export interface MaskImage {
  data: Uint8Array
  width: number
  height: number
}

/** Smooth (bilinear) resize of a mask. */
export const resizeMask = (
  mask: Uint8Array,
  sourceWidth: number,
  sourceHeight: number,
  width: number,
  height: number,
): Uint8Array => {
  if (sourceWidth === width && sourceHeight === height) return mask
  const out = new Uint8Array(width * height)
  const xScale = sourceWidth / width
  const yScale = sourceHeight / height
  for (let y = 0; y < height; y++) {
    const sy = Math.min(sourceHeight - 1, Math.max(0, (y + 0.5) * yScale - 0.5))
    const y0 = Math.floor(sy)
    const y1 = Math.min(sourceHeight - 1, y0 + 1)
    const fy = sy - y0
    for (let x = 0; x < width; x++) {
      const sx = Math.min(sourceWidth - 1, Math.max(0, (x + 0.5) * xScale - 0.5))
      const x0 = Math.floor(sx)
      const x1 = Math.min(sourceWidth - 1, x0 + 1)
      const fx = sx - x0
      const top = mask[y0 * sourceWidth + x0]! * (1 - fx) + mask[y0 * sourceWidth + x1]! * fx
      const bottom = mask[y1 * sourceWidth + x0]! * (1 - fx) + mask[y1 * sourceWidth + x1]! * fx
      out[y * width + x] = Math.round(top * (1 - fy) + bottom * fy)
    }
  }
  return out
}

/**
 * Box blur with clamped edges, on interleaved channels (1 for a mask, 4 for RGBA). Runs in time that does
 * not depend on the radius. Several passes approach a Gaussian blur.
 */
export const boxBlur = (
  data: Uint8Array | Uint8ClampedArray,
  width: number,
  height: number,
  radius: number,
  channels = 1,
  passes = 1,
): Uint8Array => {
  const r = Math.max(0, Math.floor(radius))
  const current = Uint8Array.from(data)
  if (r === 0) return current
  const size = 2 * r + 1
  const next = new Uint8Array(current.length)
  const line = new Float64Array(Math.max(width, height) + 2 * r)

  const blurLine = (
    from: Uint8Array,
    to: Uint8Array,
    start: number,
    step: number,
    length: number,
    channel: number,
  ) => {
    // Edge clamping: repeat the first and last sample r times.
    for (let i = 0; i < length + 2 * r; i++) {
      const at = Math.min(length - 1, Math.max(0, i - r))
      line[i] = from[start + at * step + channel]!
    }
    let sum = 0
    for (let i = 0; i < size; i++) sum += line[i]!
    for (let i = 0; i < length; i++) {
      to[start + i * step + channel] = Math.round(sum / size)
      sum += line[i + size]! - line[i]!
    }
  }

  for (let pass = 0; pass < passes; pass++) {
    for (let y = 0; y < height; y++)
      for (let c = 0; c < channels; c++) blurLine(current, next, y * width * channels, channels, width, c)
    for (let x = 0; x < width; x++)
      for (let c = 0; c < channels; c++) blurLine(next, current, x * channels, width * channels, height, c)
  }
  return current
}

/** Grows (`max`) or shrinks (`min`) the subject by `radius` pixels. */
export const rankFilter = (
  mask: Uint8Array,
  width: number,
  height: number,
  radius: number,
  kind: 'min' | 'max',
): Uint8Array => {
  const r = Math.max(0, Math.floor(radius))
  if (r === 0) return Uint8Array.from(mask)
  const pick = kind === 'min' ? Math.min : Math.max
  const start = kind === 'min' ? 255 : 0
  const horizontal = new Uint8Array(mask.length)
  for (let y = 0; y < height; y++) {
    const row = y * width
    for (let x = 0; x < width; x++) {
      let value = start
      for (let k = Math.max(0, x - r); k <= Math.min(width - 1, x + r); k++)
        value = pick(value, mask[row + k]!)
      horizontal[row + x] = value
    }
  }
  const out = new Uint8Array(mask.length)
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let value = start
      for (let k = Math.max(0, y - r); k <= Math.min(height - 1, y + r); k++)
        value = pick(value, horizontal[k * width + x]!)
      out[y * width + x] = value
    }
  }
  return out
}

/**
 * Tightens a soft mask: pushes values below the middle towards 0 and above it towards 255, so faint haze
 * around the subject disappears and the edge is clean. `gain` 1 changes nothing.
 */
export const sharpenMask = (mask: Uint8Array, gain: number): Uint8Array => {
  const table = new Uint8Array(256)
  for (let i = 0; i < 256; i++)
    table[i] = Math.round(Math.min(1, Math.max(0, (i / 255 - 0.5) * gain + 0.5)) * 255)
  const out = new Uint8Array(mask.length)
  for (let i = 0; i < mask.length; i++) out[i] = table[mask[i]!]!
  return out
}

export interface RefineOptions {
  /** Soften the edge. 0 to 20, in pixels of a 1000 px picture (bigger pictures scale up). Default 0. */
  feather?: number
  /** Move the edge inwards (positive) to lose a halo, or outwards (negative). -10 to 10, same scale. Default 0. */
  shift?: number
  /** Light clean-up of faint haze and speckles before the other steps. Default true. */
  clean?: boolean
}

/** Largest feather and shift the options accept. */
export const MAX_FEATHER = 20
export const MAX_SHIFT = 10
const CLEAN_GAIN = 2.2

/** Turns a slider value (pixels of a 1000 px picture) into pixels of this picture. */
export const edgeRadius = (amount: number, width: number, height: number): number =>
  amount === 0 ? 0 : Math.round(Math.abs(amount) * (Math.max(width, height) / 1000)) * Math.sign(amount)

/** Cleans the edge of a mask: haze removal, then move the edge, then soften it. */
export const refineMask = (
  mask: Uint8Array,
  width: number,
  height: number,
  options: RefineOptions = {},
): Uint8Array => {
  const { feather = 0, shift = 0, clean = true } = options
  let out = mask
  if (clean) out = sharpenMask(out, CLEAN_GAIN)
  const move = edgeRadius(Math.min(MAX_SHIFT, Math.max(-MAX_SHIFT, shift)), width, height)
  if (move !== 0) out = rankFilter(out, width, height, Math.abs(move), move > 0 ? 'min' : 'max')
  const soften = edgeRadius(Math.min(MAX_FEATHER, Math.max(0, feather)), width, height)
  if (soften > 0) out = boxBlur(out, width, height, Math.max(1, Math.round(soften / 2)), 1, 2)
  return out
}

/* ---------------------------------------------------------------------------------------------
 * Pixels
 * ------------------------------------------------------------------------------------------- */

/** Writes the mask into the alpha channel (multiplying what is already there). Changes `rgba` in place. */
export const applyMaskToRgba = (rgba: Uint8ClampedArray | Uint8Array, mask: Uint8Array): void => {
  for (let i = 0; i < mask.length; i++) {
    const at = i * 4 + 3
    rgba[at] = Math.round((rgba[at]! * mask[i]!) / 255)
  }
}

/**
 * Draws `top` over `bottom` ("source over", straight alpha). Both are RGBA of the same size.
 * Returns a new array. With an opaque bottom the result is opaque.
 */
export const compositeOver = (
  top: Uint8ClampedArray | Uint8Array,
  bottom: Uint8ClampedArray | Uint8Array,
): Uint8ClampedArray => {
  const out = new Uint8ClampedArray(top.length)
  for (let i = 0; i < top.length; i += 4) {
    const topAlpha = top[i + 3]! / 255
    const bottomAlpha = bottom[i + 3]! / 255
    const outAlpha = topAlpha + bottomAlpha * (1 - topAlpha)
    for (let c = 0; c < 3; c++) {
      out[i + c] =
        outAlpha === 0
          ? 0
          : (top[i + c]! * topAlpha + bottom[i + c]! * bottomAlpha * (1 - topAlpha)) / outAlpha
    }
    out[i + 3] = Math.round(outAlpha * 255)
  }
  return out
}

/** The part of a picture to draw so that it covers a box of another shape completely (like CSS `object-fit: cover`). */
export const coverRect = (source: Size, box: Size): Rect =>
  centeredRectForRatio(source, box.width / box.height)

/**
 * A big blur is done on a small copy: shrink so the long side is `BLUR_WORK_SIDE`, blur, scale back up.
 * `strength` is 1 to 100; at 100 the blur is about 5% of the picture's long side.
 */
export const BLUR_WORK_SIDE = 480
export const planBlur = (size: Size, strength: number): { small: Size; radius: number } => {
  const scale = Math.min(1, BLUR_WORK_SIDE / Math.max(size.width, size.height))
  return {
    small: { width: wholePixels(size.width * scale), height: wholePixels(size.height * scale) },
    radius: Math.max(1, Math.round((Math.min(100, Math.max(1, strength)) / 100) * 24)),
  }
}

/* ---------------------------------------------------------------------------------------------
 * Options
 * ------------------------------------------------------------------------------------------- */

export type OutputFormat = 'png' | 'webp'
export const OUTPUT_FORMATS: readonly OutputFormat[] = ['png', 'webp']

/** What goes behind the subject. */
export type BackgroundChoice =
  | { kind: 'transparent' }
  | { kind: 'color'; color: string }
  | { kind: 'blur'; strength: number }
  | { kind: 'image'; image: ImageBitmap | OffscreenCanvas }

export interface RenderOptions {
  background?: BackgroundChoice
  refine?: RefineOptions
  /** Shrink the result so neither side is longer than this. Never enlarges. Default: the picture's own size. */
  maxSide?: number
}

export interface ExportOptions {
  format?: OutputFormat
  /** WebP quality, 0 to 1. Default 0.92. PNG ignores it. */
  quality?: number
}

/** Checks a background choice and throws a friendly error for a bad one. */
export const checkBackground = (background: BackgroundChoice | undefined): BackgroundChoice => {
  if (!background) return { kind: 'transparent' }
  if (background.kind === 'color' && !parseHexColor(background.color)) {
    throw new ToolError('The background colour must look like #ffffff.', 'bg-color')
  }
  if (background.kind === 'blur' && !(background.strength >= 1 && background.strength <= 100)) {
    throw new ToolError('The blur strength must be between 1 and 100.', 'bg-blur')
  }
  return background
}

export const checkFormat = (format: string | undefined): OutputFormat => {
  if (format === undefined) return 'png'
  if (format === 'png' || format === 'webp') return format
  throw new ToolError(`We cannot save cut-outs as "${format}". Use PNG or WebP.`, 'bg-format')
}

/** `holiday.HEIC` gives `holiday-no-bg.png`. */
export const cutoutName = (
  originalName: string,
  format: OutputFormat,
  background?: BackgroundChoice,
): string =>
  renameForFormat(
    originalName,
    format,
    background && background.kind !== 'transparent' ? '-new-bg' : '-no-bg',
  )

export interface RemoveOptions extends RunOptions {
  /** Which model to use. Default: chosen from what the device can run. */
  model?: ModelKey
}
