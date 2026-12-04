import { PDFDocument } from '@cantoo/pdf-lib'
import { ToolError } from '../../shared/errors'
import { readPdfInfo } from '../pdf-info'
import { protectPdf } from '../pdf-security'
import { makeJpegHeader, makeTextPdf, pageTexts } from '../testing/fixtures'
import type { JpegRecoder } from './images'
import { compressPdf } from './index'

/** A PDF with lots of repetitive text, which Flate squeezes well. */
const bulkyPdf = async () => {
  const doc = await PDFDocument.create({ updateMetadata: false })
  for (let page = 0; page < 20; page++)
    doc.addPage([300, 300]).drawText('compress me '.repeat(200), { x: 10, y: 10, size: 4 })
  return doc.save({ useObjectStreams: false })
}

/** A PDF holding one 40 KB "JPEG" (a real header, padding after it). */
const photoPdf = async () => {
  const doc = await PDFDocument.create({ updateMetadata: false })
  const photo = new Uint8Array(40_000)
  photo.set(makeJpegHeader(2000, 1000))
  const image = await doc.embedJpg(photo)
  doc.addPage([300, 200]).drawImage(image, { x: 0, y: 0, width: 300, height: 150 })
  return doc.save()
}

describe('compressPdf lossless', () => {
  it('shrinks a bulky file and reports before and after', async () => {
    const original = await bulkyPdf()
    const result = await compressPdf(original)
    expect(result.smaller).toBe(true)
    expect(result.before).toBe(original.length)
    expect(result.after).toBe(result.bytes.length)
    expect(result.saved).toBe(original.length - result.after)
    expect((await readPdfInfo(result.bytes)).pageCount).toBe(20)
  })

  it('never returns something bigger than the input', async () => {
    const tiny = await makeTextPdf(['a'])
    const once = await compressPdf(tiny)
    const twice = await compressPdf(once.bytes)
    expect(twice.after).toBeLessThanOrEqual(once.after)
    expect(twice.bytes.length).toBeLessThanOrEqual(once.bytes.length)
  })

  it('keeps the text', async () => {
    expect(await pageTexts((await compressPdf(await makeTextPdf(['hello', 'there']))).bytes)).toEqual([
      'hello',
      'there',
    ])
  })

  it('keeps a password on a protected file', async () => {
    const locked = await protectPdf(await bulkyPdf(), { password: 'pw' })
    const result = await compressPdf(locked, { password: 'pw' })
    expect((await readPdfInfo(result.bytes)).encrypted).toBe(true)
    await expect(compressPdf(locked)).rejects.toMatchObject({ code: 'pdf-encrypted' })
  })

  it('explains a file that is not a PDF', async () => {
    await expect(compressPdf(new Uint8Array([1, 2, 3]))).rejects.toBeInstanceOf(ToolError)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(compressPdf(await makeTextPdf(['a']), { signal: controller.signal })).rejects.toThrow()
  })
})

describe('compressPdf strong', () => {
  it('swaps in a smaller JPEG and passes the settings to the recoder', async () => {
    const requests: unknown[] = []
    const recode: JpegRecoder = async (_jpeg, request) => {
      requests.push(request)
      return { bytes: makeJpegHeader(1000, 500), width: 1000, height: 500 }
    }
    const original = await photoPdf()
    const result = await compressPdf(original, { mode: 'strong', quality: 0.4, maxDimension: 1000, recode })
    expect(requests).toEqual([{ width: 2000, height: 1000, quality: 0.4, maxDimension: 1000 }])
    expect(result.imagesRecompressed).toBe(1)
    expect(result.after).toBeLessThan(result.before)
  })

  it('leaves an image alone when the recoder cannot make it smaller', async () => {
    const result = await compressPdf(await photoPdf(), { mode: 'strong', recode: async () => undefined })
    expect(result.imagesRecompressed).toBe(0)
  })

  it('reports progress up to 1', async () => {
    const progress: number[] = []
    await compressPdf(await photoPdf(), {
      mode: 'strong',
      recode: async () => undefined,
      onProgress: (f) => progress.push(f),
    })
    expect(progress.at(-1)).toBe(1)
  })
})

describe('compressPdf target size and fast web view', () => {
  /** A recoder whose output size follows the quality, like a real JPEG encoder. */
  const sizedRecoder =
    (calls: number[] = []): JpegRecoder =>
    async (_jpeg, { quality }) => {
      calls.push(quality)
      return { bytes: new Uint8Array(Math.round(quality * 30_000)), width: 1000, height: 500 }
    }

  it('finds the best photo quality that fits the target', async () => {
    const result = await compressPdf(await photoPdf(), { targetBytes: 15_000, recode: sizedRecoder() })
    expect(result.reachedTarget).toBe(true)
    expect(result.after).toBeLessThanOrEqual(15_000)
    expect(result.quality).toBeGreaterThan(0.2)
    expect(result.quality).toBeLessThan(0.55)
  })

  it('says so when even the lowest quality is too big', async () => {
    const result = await compressPdf(await photoPdf(), { targetBytes: 1000, recode: sizedRecoder() })
    expect(result.reachedTarget).toBe(false)
    expect(result.quality).toBeCloseTo(0.2)
  })

  it('leaves photos alone when the file is already under the target', async () => {
    const calls: number[] = []
    const original = await photoPdf()
    const result = await compressPdf(original, {
      targetBytes: original.length + 1,
      recode: sizedRecoder(calls),
    })
    expect(calls).toEqual([])
    expect(result.reachedTarget).toBe(true)
  })

  it('lays the file out for fast web view when asked', async () => {
    const result = await compressPdf(await bulkyPdf(), { linearize: true })
    const text = new TextDecoder('latin1').decode(result.bytes.slice(0, 2000))
    expect(text).toContain('/Linearized')
  })
})
