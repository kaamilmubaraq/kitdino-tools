import { buildExif, buildJpeg, exifSegment } from '../shared/test-fixtures'
import { formatExposure, formatValue, humanizeKey, mapUrlFor, readMetadata, summarizeMetadata } from './index'

describe('readMetadata', () => {
  it('reads the camera, rotation and GPS position from a real EXIF block', async () => {
    const file = buildJpeg([
      exifSegment(
        buildExif({ make: 'Canon', orientation: 6, gps: { latitude: 48.8584, longitude: -2.2945 } }),
      ),
    ])
    const meta = await readMetadata(file)
    expect(meta.format).toBe('jpeg')
    expect(meta.make).toBe('Canon')
    expect(meta.orientation).toBe(6)
    expect(meta.gps?.latitude).toBeCloseTo(48.8584, 3)
    expect(meta.gps?.longitude).toBeCloseTo(-2.2945, 3)
    expect(meta.gps?.mapUrl).toContain('openstreetmap.org')
    expect(meta.hasMetadata).toBe(true)
    expect(meta.groups.map((group) => group.name)).toContain('GPS')
  })

  it('works on a Blob and on a picture without metadata', async () => {
    const meta = await readMetadata(new Blob([buildJpeg([])]))
    expect(meta.gps).toBeUndefined()
    expect(meta.hasMetadata).toBe(false)
  })

  it('rejects something that is not a picture', async () => {
    await expect(readMetadata(new TextEncoder().encode('hello world, not a picture'))).rejects.toThrow(
      /does not look like a picture/,
    )
  })
})

describe('summarizeMetadata', () => {
  it('builds a readable summary and groups', () => {
    const meta = summarizeMetadata(
      {
        ifd0: { Make: 'FUJIFILM\0', Model: 'X100V', Orientation: 1, Software: 'v1.0' },
        exif: {
          DateTimeOriginal: new Date('2026-05-01T10:00:00Z'),
          ExposureTime: 0.004,
          FNumber: 2,
          ISO: 400,
          FocalLength: 23,
          LensModel: '23mm F2',
          MakerNote: new Uint8Array(100),
        },
        gps: { GPSAltitude: 35.5 },
      },
      { format: 'jpeg', gps: { latitude: 1, longitude: 2 } },
    )
    expect(meta).toMatchObject({
      make: 'FUJIFILM',
      model: 'X100V',
      lens: '23mm F2',
      takenAt: '2026-05-01T10:00:00.000Z',
      iso: 400,
      aperture: 'f/2',
      exposure: '1/250 s',
      focalLength: '23 mm',
    })
    expect(meta.gps).toMatchObject({ latitude: 1, longitude: 2, altitude: 35.5 })
    expect(meta.groups.flatMap((group) => group.rows.map((row) => row.label))).not.toContain('Maker Note')
  })

  it('handles empty input', () => {
    expect(summarizeMetadata({}, { format: 'png' })).toEqual({
      format: 'png',
      groups: [],
      hasMetadata: false,
    })
  })
})

describe('formatting helpers', () => {
  it('formats values for people', () => {
    expect(formatValue(1.23456789)).toBe('1.2346')
    expect(formatValue([1, 2, 3])).toBe('1, 2, 3')
    expect(formatValue('abc\0\0')).toBe('abc')
    expect(formatValue(new Uint8Array(5))).toBe('5 bytes of data')
    expect(formatValue(true)).toBe('Yes')
    expect(formatValue(undefined)).toBe('')
    expect(formatValue(new Date('invalid'))).toBe('')
  })

  it('formats exposure, keys and map links', () => {
    expect(formatExposure(0.5)).toBe('1/2 s')
    expect(formatExposure(2)).toBe('2 s')
    expect(humanizeKey('ExposureTime')).toBe('Exposure Time')
    expect(humanizeKey('GPSLatitudeRef')).toBe('GPS Latitude Ref')
    expect(mapUrlFor(1.5, -2.25)).toContain('mlat=1.500000&mlon=-2.250000')
  })
})
