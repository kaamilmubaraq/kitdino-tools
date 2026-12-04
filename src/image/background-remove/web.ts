/**
 * background-remove in the browser: the segmentation model (transformers.js, ONNX Runtime) and the canvas
 * work that cuts the subject out and paints a new background.
 *
 * Models: BiRefNet lite (MIT) and MODNet (Apache-2.0), loaded on first use from the Hugging Face CDN and kept by the
 * browser's cache. They are never bundled. See `BACKGROUND_MODELS` in `./index` for ids, sizes and licences.
 * Runs on WebGPU when the browser has it, on WebAssembly otherwise.
 *
 * Needs `createImageBitmap` and `OffscreenCanvas` (page or Web Worker). `@huggingface/transformers` is imported only
 * when a model loads, so importing this file costs nothing.
 */

import { type BatchItem, runBatch } from '@kitdino/tools/image/shared/batch'
import { fitInside } from '@kitdino/tools/image/shared/geometry'
import {
  context2d,
  createCanvas,
  type Drawable,
  decodeImage,
  encodeCanvas,
  renderBitmap,
  withDecoded,
} from '@kitdino/tools/image/shared/web'
import { ToolError } from '@kitdino/tools/shared/errors'
import type { RunOptions } from '@kitdino/tools/shared/options'
import {
  applyMaskToRgba,
  BACKGROUND_MODELS,
  type BackgroundChoice,
  type BackgroundModel,
  boxBlur,
  checkBackground,
  checkFormat,
  coverRect,
  cutoutName,
  type Device,
  defaultModelFor,
  type ExportOptions,
  isModelKey,
  type MaskImage,
  type ModelDtype,
  type ModelKey,
  outputToMask,
  planBlur,
  planModelInput,
  type RemoveOptions,
  type RenderOptions,
  refineMask,
  resizeMask,
  rgbaToPlanar,
} from './index'

/** Masks are kept at most this big (long side). Bigger pictures get a smoothly enlarged mask. */
export const MAX_MASK_SIDE = 4096

/* ---------------------------------------------------------------------------------------------
 * Device
 * ------------------------------------------------------------------------------------------- */

/** `webgpu` when the browser can use the graphics chip for compute, `wasm` (the processor) otherwise. */
export const detectDevice = async (): Promise<Device> => {
  try {
    const gpu = (globalThis.navigator as { gpu?: { requestAdapter: () => Promise<unknown> } } | undefined)
      ?.gpu
    return gpu && (await gpu.requestAdapter()) ? 'webgpu' : 'wasm'
  } catch {
    return 'wasm'
  }
}

/* ---------------------------------------------------------------------------------------------
 * The segmenter
 * ------------------------------------------------------------------------------------------- */

/** Download progress of the model files. */
export interface DownloadProgress {
  loaded: number
  total: number
  /** 0 to 1. */
  fraction: number
}

export interface LoadOptions {
  model?: ModelKey
  device?: Device
  /** Called as the model downloads. Not called when the browser already has it. */
  onDownload?: (progress: DownloadProgress) => void
  signal?: AbortSignal
}

/** What was actually loaded. */
export interface SegmenterInfo {
  model: ModelKey
  device: Device
  dtype: ModelDtype
  /** Download size of this build in megabytes. */
  megabytes: number
}

export interface Segmenter extends SegmenterInfo {
  /** Finds the subject of a picture. Pictures are processed one at a time. */
  segment: (file: Blob, options?: RunOptions) => Promise<MaskImage>
  dispose: () => Promise<void>
}

interface Runnable {
  (
    inputs: Record<string, unknown>,
  ): Promise<Record<string, { data: ArrayLike<number>; dims: number[]; type: string }>>
  dispose?: () => Promise<void>
}

const downloadError = (cause: unknown) =>
  new ToolError(
    'We could not download the cut-out model. Check your connection and try again.',
    'model-download',
    { cause },
  )

interface OpenModel {
  run: Runnable
  used: { device: Device; dtype: ModelDtype; megabytes: number }
}

/** Opens one model on one device. Tries the best build first, then smaller steps down (other precision, then the processor). */
async function openModel(key: ModelKey, preferred: Device, options: LoadOptions): Promise<OpenModel> {
  const spec: BackgroundModel = BACKGROUND_MODELS[key]
  const { AutoModel, env } = await import('@huggingface/transformers')
  env.allowLocalModels = false

  const attempts: { device: Device; dtype: ModelDtype; megabytes: number }[] = spec.variants[preferred].map(
    (variant) => ({ device: preferred, ...variant }),
  )
  if (preferred === 'webgpu') {
    attempts.push(...spec.variants.wasm.map((variant) => ({ device: 'wasm' as const, ...variant })))
  }

  let lastError: unknown
  for (const attempt of attempts) {
    options.signal?.throwIfAborted()
    try {
      const run = (await AutoModel.from_pretrained(spec.repo, {
        device: attempt.device,
        dtype: attempt.dtype,
        progress_callback: (info: { status: string; loaded?: number; total?: number; progress?: number }) => {
          if (info.status === 'progress_total' && info.total) {
            options.onDownload?.({
              loaded: info.loaded ?? 0,
              total: info.total,
              fraction: (info.progress ?? 0) / 100,
            })
          }
        },
      } as never)) as unknown as Runnable
      return { run, used: attempt }
    } catch (error) {
      lastError = error
    }
  }
  throw downloadError(lastError)
}

/**
 * Loads a model. The first time this downloads it; after that the browser cache serves it.
 *
 * Some graphics chips load a model but cannot run it (too many buffers, no memory). That fails on the first
 * picture, and the runtime cannot be used again afterwards, so a caller steps down with `nextFallback` in a
 * fresh worker.
 */
export async function loadSegmenter(options: LoadOptions = {}): Promise<Segmenter> {
  const preferred = options.device ?? (await detectDevice())
  const key = isModelKey(options.model) ? options.model : defaultModelFor(preferred)
  const spec: BackgroundModel = BACKGROUND_MODELS[key]
  const { Tensor } = await import('@huggingface/transformers')
  const { run, used } = await openModel(key, preferred, options)

  return {
    model: key,
    device: used.device,
    dtype: used.dtype,
    megabytes: used.megabytes,

    async segment(file, runOptions = {}) {
      const { signal, onProgress } = runOptions
      return withDecoded(
        file,
        async ({ bitmap, width, height }) => {
          const target = planModelInput(spec, width, height)
          const canvas = await renderBitmap(bitmap, { size: target })
          signal?.throwIfAborted()
          onProgress?.(0.15)
          const pixels = context2d(canvas).getImageData(0, 0, target.width, target.height).data
          const planar = rgbaToPlanar(pixels, target.width, target.height, spec.input.mean, spec.input.std)
          // Half-precision builds keep float32 inputs and outputs, so every model takes the same input.
          const input = new Tensor('float32', planar, [1, 3, target.height, target.width])

          let outputs: Awaited<ReturnType<Runnable>>
          try {
            outputs = await run({ [spec.input.name]: input })
          } catch (error) {
            throw runError(error)
          }
          signal?.throwIfAborted()
          onProgress?.(0.85)

          const result = Object.values(outputs)[0]
          if (!result) throw new ToolError('The cut-out model gave no result.', 'model-empty')
          const [outHeight = 0, outWidth = 0] = result.dims.slice(-2)
          const small = outputToMask(result.data, spec.logits)
          const size = fitInside({ width, height }, { width: MAX_MASK_SIDE, height: MAX_MASK_SIDE })
          const data = resizeMask(small, outWidth, outHeight, size.width, size.height)
          onProgress?.(1)
          return {
            data: data === small ? Uint8Array.from(data) : data,
            width: size.width,
            height: size.height,
          }
        },
        signal,
      )
    },

    async dispose() {
      await run.dispose?.()
    },
  }
}

const runError = (cause: unknown) =>
  new ToolError(
    'The cut-out model could not run on this device. Try the other quality setting.',
    'model-run',
    {
      cause,
    },
  )

/* ---------------------------------------------------------------------------------------------
 * Drawing
 * ------------------------------------------------------------------------------------------- */

const blurredCopy = async (base: Drawable, strength: number): Promise<OffscreenCanvas> => {
  const { small, radius } = planBlur(base, strength)
  const tiny = await renderBitmap(base, { size: small })
  const context = context2d(tiny)
  const pixels = context.getImageData(0, 0, small.width, small.height)
  const blurred = boxBlur(pixels.data, small.width, small.height, radius, 4, 3)
  context.putImageData(new ImageData(new Uint8ClampedArray(blurred), small.width, small.height), 0, 0)
  return tiny
}

/**
 * Cuts the subject out of `source` with `mask` and paints the chosen background behind it.
 * Returns a canvas. Pass a preview-sized `source` for live previews and the full picture for the download.
 */
export async function renderCutout(
  source: Drawable,
  mask: MaskImage,
  options: RenderOptions = {},
): Promise<OffscreenCanvas> {
  const background = checkBackground(options.background)
  const full = { width: source.width, height: source.height }
  const size = options.maxSide ? fitInside(full, { width: options.maxSide, height: options.maxSide }) : full

  const base = await renderBitmap(source, { size })
  const pixels = context2d(base).getImageData(0, 0, size.width, size.height)
  const fitted = resizeMask(mask.data, mask.width, mask.height, size.width, size.height)
  applyMaskToRgba(pixels.data, refineMask(fitted, size.width, size.height, options.refine))
  const cutout = createCanvas(size)
  context2d(cutout).putImageData(pixels, 0, 0)
  if (background.kind === 'transparent') return cutout

  const out = createCanvas(size)
  const context = context2d(out)
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = 'high'
  if (background.kind === 'color') {
    context.fillStyle = background.color
    context.fillRect(0, 0, size.width, size.height)
  } else if (background.kind === 'blur') {
    context.drawImage(await blurredCopy(base, background.strength), 0, 0, size.width, size.height)
  } else {
    const crop = coverRect(background.image, size)
    context.drawImage(
      background.image,
      crop.x,
      crop.y,
      crop.width,
      crop.height,
      0,
      0,
      size.width,
      size.height,
    )
  }
  context.drawImage(cutout, 0, 0)
  return out
}

/** Writes a finished canvas as PNG (lossless, keeps transparency) or WebP. */
export const encodeCutout = (canvas: OffscreenCanvas, options: ExportOptions = {}): Promise<Blob> => {
  const format = checkFormat(options.format)
  return encodeCanvas(canvas, { format, ...(options.quality !== undefined && { quality: options.quality }) })
}

/** Long side of the pictures used for live previews. */
export const PREVIEW_SIDE = 1200

/** A screen-sized copy of a picture (any format we can open), upright, for drawing live previews. */
export const makePreview = (file: Blob, signal?: AbortSignal): Promise<OffscreenCanvas> =>
  withDecoded(
    file,
    ({ bitmap, width, height }) =>
      renderBitmap(bitmap, {
        size: fitInside({ width, height }, { width: PREVIEW_SIDE, height: PREVIEW_SIDE }),
      }),
    signal,
  )

/** Opens a picture to use as a background. Free it with `.close()` when done. */
export const loadBackgroundPicture = async (file: Blob): Promise<ImageBitmap> =>
  (await decodeImage(file)).bitmap

export interface Cutout {
  blob: Blob
  width: number
  height: number
}

/** The finished file: opens the full-size picture, draws the cut-out with the chosen background and encodes it. */
export const exportCutout = (
  file: Blob,
  mask: MaskImage,
  options: RenderOptions & ExportOptions = {},
  signal?: AbortSignal,
): Promise<Cutout> =>
  withDecoded(
    file,
    async ({ bitmap }) => {
      const canvas = await renderCutout(bitmap, mask, options)
      return { blob: await encodeCutout(canvas, options), width: canvas.width, height: canvas.height }
    },
    signal,
  )

/* ---------------------------------------------------------------------------------------------
 * One call
 * ------------------------------------------------------------------------------------------- */

export interface RemoveBackgroundOptions extends RemoveOptions, RenderOptions, ExportOptions {
  /** Reuse a loaded model (needed to handle several pictures without loading it each time). */
  segmenter?: Segmenter
  /** Download progress, when the model is not loaded yet. */
  onDownload?: (progress: DownloadProgress) => void
}

export interface RemoveBackgroundResult {
  blob: Blob
  name: string
  width: number
  height: number
  mask: MaskImage
}

/** Removes the background of one picture: finds the subject, draws the result, encodes it. */
export async function removeBackground(
  file: Blob | File,
  options: RemoveBackgroundOptions = {},
): Promise<RemoveBackgroundResult> {
  const { segmenter: given, signal, onProgress, onDownload } = options
  const segmenter =
    given ??
    (await loadSegmenter({
      ...(options.model && { model: options.model }),
      ...(onDownload && { onDownload }),
      ...(signal && { signal }),
    }))
  try {
    const mask = await segmenter.segment(file, {
      ...(signal && { signal }),
      ...(onProgress && { onProgress: (fraction: number) => onProgress(fraction * 0.8) }),
    })
    const { blob, width, height } = await exportCutout(file, mask, options, signal)
    onProgress?.(1)
    return {
      blob,
      name: cutoutName('name' in file ? file.name : 'image', checkFormat(options.format), options.background),
      width,
      height,
      mask,
    }
  } finally {
    if (!given) await segmenter.dispose()
  }
}

/** Removes the background of many pictures one after another with one loaded model. */
export async function removeBackgrounds(
  files: readonly File[],
  options: RemoveBackgroundOptions = {},
): Promise<BatchItem<RemoveBackgroundResult>[]> {
  const { signal, onProgress, onDownload, ...rest } = options
  const segmenter =
    options.segmenter ??
    (await loadSegmenter({
      ...(options.model && { model: options.model }),
      ...(onDownload && { onDownload }),
      ...(signal && { signal }),
    }))
  try {
    return await runBatch(files, (file) => removeBackground(file, { ...rest, segmenter }), {
      ...(signal && { signal }),
      ...(onProgress && { onProgress }),
    })
  } finally {
    if (!options.segmenter) await segmenter.dispose()
  }
}

export type { BackgroundChoice }
