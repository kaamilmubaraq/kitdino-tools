import { ToolError } from '../../shared/errors'
import { buildQrPayload, generateQr, normalizeUrl } from './index'

describe('buildQrPayload', () => {
  it('builds Wi-Fi text with escaping', () => {
    expect(buildQrPayload({ type: 'wifi', ssid: 'My;Net', password: 'p:a"ss' })).toBe(
      'WIFI:T:WPA;S:My\\;Net;P:p\\:a\\"ss;;',
    )
    expect(buildQrPayload({ type: 'wifi', ssid: 'Cafe', security: 'nopass', hidden: true })).toBe(
      'WIFI:T:nopass;S:Cafe;H:true;;',
    )
    expect(() => buildQrPayload({ type: 'wifi', ssid: 'x', security: 'WPA' })).toThrowError(ToolError)
    expect(() => buildQrPayload({ type: 'wifi', ssid: ' ' })).toThrowError(ToolError)
  })

  it('builds a vCard 3.0 with escaped text', () => {
    const card = buildQrPayload({
      type: 'vcard',
      firstName: 'Ada',
      lastName: 'Lovelace',
      organization: 'Analytical, Inc.',
      phone: '+44 20 7946 0000',
      email: 'ada@example.com',
      address: { city: 'London', country: 'UK' },
      note: 'Line1\nLine2',
    })
    expect(card.split('\n')).toEqual([
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Lovelace;Ada;;;',
      'FN:Ada Lovelace',
      'ORG:Analytical\\, Inc.',
      'TEL;TYPE=CELL:+44 20 7946 0000',
      'EMAIL:ada@example.com',
      'ADR;TYPE=WORK:;;;London;;;UK',
      'NOTE:Line1\\nLine2',
      'END:VCARD',
    ])
    expect(() => buildQrPayload({ type: 'vcard' })).toThrowError(ToolError)
  })

  it('builds email, SMS, phone and geo', () => {
    expect(buildQrPayload({ type: 'email', to: 'a@b.co', subject: 'Hi there', body: 'x&y' })).toBe(
      'mailto:a@b.co?subject=Hi%20there&body=x%26y',
    )
    expect(buildQrPayload({ type: 'email', to: 'a@b.co' })).toBe('mailto:a@b.co')
    expect(() => buildQrPayload({ type: 'email', to: 'nope' })).toThrowError(ToolError)
    expect(buildQrPayload({ type: 'sms', phone: '+1 (555) 123-4567', message: 'Hello' })).toBe(
      'SMSTO:+15551234567:Hello',
    )
    expect(buildQrPayload({ type: 'phone', phone: '555 1234' })).toBe('tel:5551234')
    expect(buildQrPayload({ type: 'geo', latitude: 51.5, longitude: -0.12 })).toBe('geo:51.5,-0.12')
    expect(() => buildQrPayload({ type: 'geo', latitude: 91, longitude: 0 })).toThrowError(ToolError)
  })

  it('adds https to bare addresses and keeps real schemes', () => {
    expect(normalizeUrl('example.com/a b')).toBe('https://example.com/a%20b')
    expect(normalizeUrl('http://example.com')).toBe('http://example.com/')
    expect(normalizeUrl('localhost:3000')).toBe('https://localhost:3000/')
    expect(normalizeUrl('mailto:a@b.co')).toBe('mailto:a@b.co')
    expect(() => normalizeUrl('')).toThrowError(ToolError)
    expect(() => normalizeUrl('http://')).toThrowError(ToolError)
  })
})

describe('generateQr', () => {
  it('makes an SVG and a matrix of the right size', async () => {
    const result = await generateQr('hello')
    expect(result.version).toBe(1)
    expect(result.modules).toBe(21)
    expect(result.matrix).toHaveLength(21)
    expect(result.svg).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 29 29"/)
    expect(result.svg).toContain('fill="#ffffff"')
    expect(result.warnings).toEqual([])
  })

  it('has finder patterns in the three corners', async () => {
    const { matrix } = await generateQr('hello')
    for (const [row, column] of [
      [0, 0],
      [0, 14],
      [14, 0],
    ] as const) {
      expect(matrix[row]![column]).toBe(true)
      expect(matrix[row + 3]![column + 3]).toBe(true)
      expect(matrix[row + 1]![column + 1]).toBe(false)
    }
  })

  it('takes a payload, colours, a transparent background and a size', async () => {
    const result = await generateQr(
      { type: 'url', url: 'example.com' },
      { darkColor: '#123', lightColor: 'transparent', size: 256, margin: 2 },
    )
    expect(result.svg).toContain('width="256" height="256"')
    expect(result.svg).toContain('fill="#123"')
    expect(result.svg).not.toContain('<rect')
  })

  it('draws dots and rounded modules but keeps the corner squares', async () => {
    const dots = await generateQr('hello', { shape: 'dots' })
    expect(dots.svg).toContain('a0.4 0.4')
    expect(dots.svg).toContain('h1v1h-1z')
    expect((await generateQr('hello', { shape: 'rounded' })).svg).toContain('a0.3 0.3')
  })

  it('uses a higher version for more data and stronger error correction', async () => {
    const small = await generateQr('hello', { errorCorrection: 'L' })
    const strong = await generateQr('hello world, this is longer', { errorCorrection: 'H' })
    expect(strong.version).toBeGreaterThan(small.version)
  })

  it('warns about unscannable looks', async () => {
    expect((await generateQr('x', { darkColor: '#ffffff', lightColor: '#000000' })).warnings[0]).toMatch(
      /inverted|lighter/,
    )
    expect((await generateQr('x', { darkColor: '#999999', lightColor: '#aaaaaa' })).warnings[0]).toMatch(
      /contrast/,
    )
    expect((await generateQr('x', { margin: 0 })).warnings[0]).toMatch(/border/)
  })

  it('rejects bad colours (no CSS injection), margins and huge data', async () => {
    await expect(generateQr('x', { darkColor: 'red" onload="x' })).rejects.toThrowError(ToolError)
    await expect(generateQr('x', { margin: 99 })).rejects.toThrowError(ToolError)
    await expect(generateQr('x'.repeat(5000), { errorCorrection: 'H' })).rejects.toThrowError(/too much data/)
    await expect(generateQr('')).rejects.toThrowError(ToolError)
  })
})
