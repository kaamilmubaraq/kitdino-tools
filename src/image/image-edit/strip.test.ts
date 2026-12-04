import {
  buildExif,
  buildJpeg,
  buildPng,
  buildWebp,
  exifSegment,
  iccSegment,
  jpegSegment,
  xmpSegment,
} from '../shared/test-fixtures'
import { hasGpsData, readOrientation, stripMetadata } from './strip'

const gps = { latitude: 48.8584, longitude: -2.2945 }
const text = (bytes: Uint8Array) => String.fromCharCode(...bytes)
const ascii = (value: string) => Uint8Array.from([...value].map((char) => char.charCodeAt(0)))

describe('stripMetadata: JPEG', () => {
  const original = buildJpeg([
    exifSegment(buildExif({ make: 'Canon', orientation: 6, gps })),
    xmpSegment(),
    iccSegment(),
    jpegSegment(0xed, ascii('Photoshop 3.0\0')),
    jpegSegment(0xfe, ascii('shot by me')),
    jpegSegment(0xee, ascii('Adobe\0')),
  ])

  it('removes EXIF, GPS, XMP, IPTC and comments but keeps the picture data and colour profile', () => {
    const result = stripMetadata(original)
    expect(result.format).toBe('jpeg')
    expect(result.removed).toEqual(
      expect.arrayContaining([
        'Camera details (EXIF)',
        'GPS location',
        'XMP data',
        'IPTC / Photoshop data',
        'Comments',
      ]),
    )
    const out = text(result.bytes)
    expect(out).not.toContain('Canon')
    expect(out).not.toContain('xmpmeta')
    expect(out).not.toContain('shot by me')
    expect(out).toContain('ICC_PROFILE')
    expect(out).toContain('Adobe')
    expect(result.bytes.length).toBeLessThan(original.length)
  })

  it('leaves the compressed picture bytes untouched, including stuffed 0xFF and restart markers', () => {
    const result = stripMetadata(original)
    const tail = [0x12, 0xff, 0x00, 0x34, 0xff, 0xd0, 0x56, 0xff, 0xd9]
    expect([...result.bytes.subarray(-tail.length)]).toEqual(tail)
  })

  it('keeps only the rotation, in a clean EXIF block', () => {
    const result = stripMetadata(original)
    const exif = result.bytes.indexOf(0x45, 2) // "E" of "Exif"
    expect(text(result.bytes.subarray(exif, exif + 4))).toBe('Exif')
    const tiff = result.bytes.subarray(exif + 6)
    expect(readOrientation(tiff)).toBe(6)
    expect(hasGpsData(tiff)).toBe(false)
  })

  it('can drop the rotation and the colour profile too', () => {
    const result = stripMetadata(original, { keepOrientation: false, keepColorProfile: false })
    expect(text(result.bytes)).not.toContain('Exif')
    expect(text(result.bytes)).not.toContain('ICC_PROFILE')
    expect(result.removed).toContain('Colour profile')
  })

  it('does not add EXIF to an upright photo, and cuts trailing data after the end marker', () => {
    const upright = buildJpeg([exifSegment(buildExif({ orientation: 1 }))], ascii('SECOND-IMAGE-OR-JUNK'))
    const result = stripMetadata(upright)
    expect(text(result.bytes)).not.toContain('Exif')
    expect(text(result.bytes)).not.toContain('JUNK')
    expect([...result.bytes.subarray(-2)]).toEqual([0xff, 0xd9])
  })

  it('reports nothing removed for a clean file', () => {
    expect(stripMetadata(buildJpeg([])).removed).toEqual([])
  })

  it('rejects a damaged file', () => {
    expect(() => stripMetadata(Uint8Array.of(0xff, 0xd8, 0xff, 0xe1, 0xff, 0xff, 1, 2))).toThrow(/damaged/)
    expect(() => stripMetadata(Uint8Array.of(0xff, 0xd8, 0xff, 0xe1, 0x00, 0x01))).toThrow(/damaged/)
  })
})

describe('stripMetadata: PNG', () => {
  const original = buildPng([
    { type: 'iCCP', data: ascii('profile') },
    { type: 'tEXt', data: ascii('Author\0Me') },
    { type: 'iTXt', data: ascii('XML:com.adobe.xmp\0\0\0\0\0<x/>') },
    { type: 'tIME', data: new Uint8Array(7) },
    { type: 'eXIf', data: buildExif({ make: 'Nikon', gps }) },
  ])

  it('removes text, XMP, time and EXIF chunks and keeps the rest', () => {
    const result = stripMetadata(original)
    expect(result.removed).toEqual(
      expect.arrayContaining([
        'Text notes',
        'XMP data',
        'Edit time',
        'Camera details (EXIF)',
        'GPS location',
      ]),
    )
    const out = text(result.bytes)
    for (const gone of ['tEXt', 'iTXt', 'tIME', 'eXIf', 'Nikon']) expect(out).not.toContain(gone)
    for (const kept of ['IHDR', 'iCCP', 'IDAT', 'IEND']) expect(out).toContain(kept)
  })

  it('rejects a cut-off file', () => {
    expect(() => stripMetadata(original.subarray(0, original.length - 20))).toThrow(/damaged/)
  })
})

describe('stripMetadata: WebP', () => {
  it('removes EXIF and XMP chunks, fixes the sizes and clears the header flags', () => {
    const original = buildWebp({ exif: buildExif({ make: 'Sony', gps }), xmp: true })
    const result = stripMetadata(original)
    expect(result.removed).toEqual(
      expect.arrayContaining(['Camera details (EXIF)', 'XMP data', 'GPS location']),
    )
    const out = text(result.bytes)
    expect(out).not.toContain('EXIF')
    expect(out).not.toContain('XMP ')
    expect(out).toContain('VP8L')
    expect(new DataView(result.bytes.buffer).getUint32(4, true)).toBe(result.bytes.length - 8)
    expect(result.bytes[20]! & 0x0c).toBe(0)
  })
})

describe('stripMetadata: other formats', () => {
  it('asks for a re-save instead of guessing', () => {
    expect(() => stripMetadata(ascii('GIF89a-not-supported'))).toThrow(/JPG, PNG and WebP/)
    expect(() => stripMetadata(new Uint8Array(4))).toThrow(/JPG, PNG and WebP/)
  })
})
