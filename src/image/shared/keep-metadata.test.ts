import { copyJpegMetadata } from './keep-metadata'
import {
  buildExif,
  buildJpeg,
  concatBytes,
  exifSegment,
  iccSegment,
  jpegSegment,
  xmpSegment,
} from './test-fixtures'

const text = (bytes: Uint8Array) => String.fromCharCode(...bytes)
const ascii = (value: string) => Uint8Array.from([...value].map((char) => char.charCodeAt(0)))

/** A big-endian TIFF block: rotation 6 in the first directory, and a second directory pointing at a preview. */
const tiffWithPreview = () => {
  const preview = ascii('PREVIEW-PICTURE')
  const out: number[] = [0x4d, 0x4d, 0, 0x2a, 0, 0, 0, 8]
  const u16 = (n: number) => out.push((n >> 8) & 0xff, n & 0xff)
  const u32 = (n: number) => out.push((n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff)
  // first directory at 8: one entry (18 bytes with count and link), second directory at 26
  u16(1)
  u16(0x0112)
  u16(3)
  u32(1)
  u16(6)
  u16(0)
  u32(26)
  // second directory: two entries (offset, length), then the preview bytes at 26 + 2 + 24 + 4 = 56
  u16(2)
  u16(0x0201)
  u16(4)
  u32(1)
  u32(56)
  u16(0x0202)
  u16(4)
  u32(1)
  u32(preview.length)
  u32(0)
  return Uint8Array.from([...out, ...preview])
}

const original = buildJpeg([exifSegment(tiffWithPreview()), xmpSegment(), iccSegment()])
const canvasJpeg = buildJpeg([]) // a plain JPEG with a JFIF header, like a browser writes

describe('copyJpegMetadata', () => {
  it('copies the EXIF block and the colour profile, but not XMP', () => {
    const result = text(copyJpegMetadata(original, canvasJpeg))
    expect(result).toContain('Exif')
    expect(result).toContain('ICC_PROFILE')
    expect(result).not.toContain('xmpmeta')
  })

  it('puts the new segments after the JFIF header and keeps the picture bytes', () => {
    const result = copyJpegMetadata(original, canvasJpeg)
    expect(text(result.subarray(6, 10))).toBe('JFIF')
    const exifAt = result.indexOf(0x45, 20)
    expect(text(result.subarray(exifAt, exifAt + 4))).toBe('Exif')
    expect([...result.subarray(-9)]).toEqual([0x12, 0xff, 0x00, 0x34, 0xff, 0xd0, 0x56, 0xff, 0xd9])
  })

  it('sets the rotation to upright, because the picture was already turned', () => {
    const result = copyJpegMetadata(original, canvasJpeg)
    const tiff = result.indexOf(0x4d, text(result).indexOf('Exif'))
    // the rotation value sits 8 + 2 + 8 bytes into the TIFF block
    expect((result[tiff + 18]! << 8) | result[tiff + 19]!).toBe(1)
  })

  it('erases the embedded preview picture, which would still show the uncropped photo', () => {
    expect(text(original)).toContain('PREVIEW-PICTURE')
    expect(text(copyJpegMetadata(original, canvasJpeg))).not.toContain('PREVIEW-PICTURE')
  })

  it('keeps the GPS location when the original has one', () => {
    const withGps = buildJpeg([
      exifSegment(buildExif({ make: 'Canon', gps: { latitude: 48.8, longitude: 2.3 } })),
    ])
    const result = copyJpegMetadata(withGps, canvasJpeg)
    expect(text(result)).toContain('Canon')
    expect(result.length).toBeGreaterThan(canvasJpeg.length)
  })

  it('does not change the input arrays', () => {
    const before = original.slice()
    copyJpegMetadata(original, canvasJpeg)
    expect(original).toEqual(before)
  })

  it('returns the encoded file untouched when the original has nothing to keep', () => {
    const plain = buildJpeg([xmpSegment(), jpegSegment(0xfe, ascii('a note'))])
    expect(copyJpegMetadata(plain, canvasJpeg)).toBe(canvasJpeg)
  })

  it('returns the encoded file untouched when either side is not a JPEG', () => {
    const png = Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
    expect(copyJpegMetadata(png, canvasJpeg)).toBe(canvasJpeg)
    expect(copyJpegMetadata(original, png)).toBe(png)
    expect(copyJpegMetadata(new Uint8Array(), canvasJpeg)).toBe(canvasJpeg)
  })

  it('returns the encoded file untouched when the original is cut off', () => {
    const broken = concatBytes(Uint8Array.of(0xff, 0xd8, 0xff, 0xe1, 0xff, 0xff), ascii('Exif'))
    expect(copyJpegMetadata(broken, canvasJpeg)).toBe(canvasJpeg)
  })
})
