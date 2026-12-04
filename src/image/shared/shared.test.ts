import { buildIco, encodeBmp, readIcoDirectory } from './containers'
import {
  detectFormat,
  formatBytes,
  formatFromMime,
  formatFromName,
  normalizeQuality,
  parseHexColor,
  renameForFormat,
} from './formats'
import {
  assertRenderable,
  centeredRectForRatio,
  clampRect,
  fitInside,
  MAX_SIDE,
  rotatedBounds,
} from './geometry'
import { buildJpeg, buildPng, buildWebp, concatBytes } from './test-fixtures'

const bytes = (...values: number[]) => Uint8Array.from(values)
const ascii = (text: string) => Uint8Array.from([...text].map((char) => char.charCodeAt(0)))
const ftyp = (brand: string, ...compatible: string[]) => {
  const body = concatBytes(ascii('ftyp'), ascii(brand), bytes(0, 0, 0, 0), ...compatible.map(ascii))
  return concatBytes(bytes(0, 0, 0, body.length + 4), body)
}

describe('detectFormat', () => {
  it('recognises formats by their first bytes', () => {
    expect(detectFormat(buildJpeg([]))).toBe('jpeg')
    expect(detectFormat(buildPng([]))).toBe('png')
    expect(detectFormat(buildWebp({}))).toBe('webp')
    expect(detectFormat(ascii('GIF89a......'))).toBe('gif')
    expect(detectFormat(bytes(0, 0, 1, 0, 1, 0))).toBe('ico')
    expect(detectFormat(ascii('<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"/>'))).toBe('svg')
  })

  it('tells HEIC from AVIF using the brand list', () => {
    expect(detectFormat(ftyp('heic', 'mif1'))).toBe('heic')
    expect(detectFormat(ftyp('avif', 'mif1'))).toBe('avif')
    expect(detectFormat(ftyp('mif1', 'heic'))).toBe('heic')
    expect(detectFormat(ftyp('mif1', 'avif'))).toBe('avif')
  })

  it('recognises a BMP only when the header size is valid', () => {
    const bmp = encodeBmp({ width: 1, height: 1, data: bytes(1, 2, 3, 255) })
    expect(detectFormat(bmp)).toBe('bmp')
    expect(detectFormat(concatBytes(ascii('BM'), new Uint8Array(40)))).toBeUndefined()
  })

  it('returns undefined for unknown or empty input', () => {
    expect(detectFormat(new Uint8Array())).toBeUndefined()
    expect(detectFormat(bytes(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12))).toBeUndefined()
    expect(detectFormat(ftyp('isom'))).toBeUndefined()
  })
})

describe('names and units', () => {
  it('maps mime types and file names to formats', () => {
    expect(formatFromMime('image/jpg')).toBe('jpeg')
    expect(formatFromMime('IMAGE/PNG; charset=x')).toBe('png')
    expect(formatFromMime('image/heif')).toBe('heic')
    expect(formatFromMime('text/plain')).toBeUndefined()
    expect(formatFromName('IMG_0042.HEIC')).toBe('heic')
    expect(formatFromName('no-extension')).toBeUndefined()
  })

  it('renames for a new format', () => {
    expect(renameForFormat('IMG_0042.HEIC', 'jpeg')).toBe('IMG_0042.jpg')
    expect(renameForFormat('C:\\pics\\a.b.png', 'webp', '-small')).toBe('a.b-small.webp')
    expect(renameForFormat('.hidden', 'png')).toBe('.hidden.png')
    expect(renameForFormat('', 'png')).toBe('image.png')
  })

  it('formats byte counts', () => {
    expect(formatBytes(512)).toBe('512 B')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(5 * 1024 * 1024)).toBe('5.0 MB')
  })

  it('normalises quality and colours', () => {
    expect(normalizeQuality(0.8, 0.5)).toBe(0.8)
    expect(normalizeQuality(80, 0.5)).toBe(0.8)
    expect(normalizeQuality(undefined, 0.5)).toBe(0.5)
    expect(normalizeQuality(-3, 0.5)).toBe(0.5)
    expect(normalizeQuality(Number.NaN, 0.5)).toBe(0.5)
    expect(parseHexColor('#fff')).toEqual([255, 255, 255])
    expect(parseHexColor('#0a141e')).toEqual([10, 20, 30])
    expect(parseHexColor('red')).toBeUndefined()
  })
})

describe('encodeBmp', () => {
  it('writes a bottom-up 24-bit file and blends transparency onto the background', () => {
    // top row: opaque red, half-transparent blue. bottom row: opaque green, fully transparent.
    const data = Uint8ClampedArray.from([255, 0, 0, 255, 0, 0, 255, 128, 0, 255, 0, 255, 9, 9, 9, 0])
    const bmp = encodeBmp({ width: 2, height: 2, data })
    const view = new DataView(bmp.buffer)
    expect(view.getUint32(2, true)).toBe(bmp.length)
    expect(view.getInt32(18, true)).toBe(2)
    expect(bmp.length).toBe(54 + 8 * 2) // each row: 6 bytes padded to 8
    expect([...bmp.subarray(54, 57)]).toEqual([0, 255, 0]) // bottom-left green, stored as BGR
    expect([...bmp.subarray(57, 60)]).toEqual([255, 255, 255]) // bottom-right: transparent shows the white background
    expect([...bmp.subarray(60, 62)]).toEqual([0, 0]) // row padding stays zero
    expect([...bmp.subarray(62, 65)]).toEqual([0, 0, 255]) // top-left red
    expect([...bmp.subarray(65, 68)]).toEqual([255, 127, 127]) // half-transparent blue mixed with white
  })

  it('rejects an empty picture', () => {
    expect(() => encodeBmp({ width: 0, height: 0, data: new Uint8Array() })).toThrow(/no pixels/)
  })
})

describe('ico', () => {
  const png = (size: number) => concatBytes(bytes(0x89, 0x50, 0x4e, 0x47), new Uint8Array(size))

  it('builds a file that reads back, with 256 stored as 0', () => {
    const ico = buildIco([
      { width: 16, height: 16, png: png(10) },
      { width: 256, height: 256, png: png(20) },
    ])
    const entries = readIcoDirectory(ico)
    expect(entries.map((entry) => [entry.width, entry.height, entry.bytes])).toEqual([
      [16, 16, 14],
      [256, 256, 24],
    ])
    expect(ico[6 + 16]).toBe(0)
    expect(ico.subarray(entries[1]!.offset, entries[1]!.offset + 4)).toEqual(bytes(0x89, 0x50, 0x4e, 0x47))
    expect(detectFormat(ico)).toBe('ico')
  })

  it('rejects no images, oversized images and bad files', () => {
    expect(() => buildIco([])).toThrow(/at least one size/)
    expect(() => buildIco([{ width: 300, height: 300, png: png(1) }])).toThrow(/between 1 and 256/)
    expect(() => readIcoDirectory(bytes(1, 2, 3))).toThrow(/not a valid ICO/)
    expect(() => readIcoDirectory(bytes(0, 0, 1, 0, 5, 0))).toThrow(/cut off/)
  })
})

describe('geometry', () => {
  it('fits inside a box without enlarging by default', () => {
    expect(fitInside({ width: 4000, height: 3000 }, { width: 1000 })).toEqual({ width: 1000, height: 750 })
    expect(fitInside({ width: 4000, height: 3000 }, { width: 1000, height: 500 })).toEqual({
      width: 667,
      height: 500,
    })
    expect(fitInside({ width: 100, height: 50 }, { width: 1000 })).toEqual({ width: 100, height: 50 })
    expect(fitInside({ width: 100, height: 50 }, { width: 1000 }, true)).toEqual({ width: 1000, height: 500 })
    expect(fitInside({ width: 100, height: 50 }, {})).toEqual({ width: 100, height: 50 })
  })

  it('finds the biggest centred rectangle for a ratio', () => {
    expect(centeredRectForRatio({ width: 4000, height: 3000 }, 1)).toEqual({
      x: 500,
      y: 0,
      width: 3000,
      height: 3000,
    })
    expect(centeredRectForRatio({ width: 1000, height: 1000 }, 16 / 9)).toEqual({
      x: 0,
      y: 219,
      width: 1000,
      height: 563,
    })
    expect(() => centeredRectForRatio({ width: 10, height: 10 }, 0)).toThrow(/above zero/)
  })

  it('clamps rectangles inside the picture', () => {
    expect(clampRect({ x: -5, y: 90, width: 50, height: 50 }, { width: 100, height: 100 })).toEqual({
      x: 0,
      y: 90,
      width: 50,
      height: 10,
    })
    expect(clampRect({ x: 500, y: 500, width: 5, height: 5 }, { width: 100, height: 100 })).toEqual({
      x: 99,
      y: 99,
      width: 1,
      height: 1,
    })
  })

  it('works out rotated bounds exactly for right angles', () => {
    expect(rotatedBounds({ width: 400, height: 300 }, 90)).toEqual({ width: 300, height: 400 })
    expect(rotatedBounds({ width: 400, height: 300 }, 180)).toEqual({ width: 400, height: 300 })
    expect(rotatedBounds({ width: 100, height: 100 }, 45)).toEqual({ width: 141, height: 141 })
  })

  it('refuses sizes a browser cannot draw', () => {
    expect(() => assertRenderable({ width: 0, height: 10 })).toThrow(/at least 1/)
    expect(() => assertRenderable({ width: Number.NaN, height: 10 })).toThrow(/at least 1/)
    expect(() => assertRenderable({ width: MAX_SIDE + 1, height: 10 })).toThrow(/too large/)
    expect(() => assertRenderable({ width: 12000, height: 12000 })).toThrow(/too large/)
    expect(() => assertRenderable({ width: 4000, height: 3000 })).not.toThrow()
  })
})
