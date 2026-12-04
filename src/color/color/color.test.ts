import { ToolError } from '../../shared/errors'
import {
  buildGradient,
  checkContrast,
  describeColor,
  extractPalette,
  generatePalette,
  generateScale,
  HARMONIES,
  parseColor,
  randomColor,
  requireColor,
  rgbToHex,
  suggestAccessibleColor,
} from './index'

describe('describeColor', () => {
  it('converts a HEX colour to every format', () => {
    const info = describeColor('#3b82f6')
    expect(info.hex).toBe('#3B82F6')
    expect(info.rgb).toBe('rgb(59 130 246)')
    expect(info.hsl).toBe('hsl(217.2 91.2% 59.8%)')
    expect(info.oklch).toBe('oklch(62.31% 0.188 259.8)')
    expect(info.inSrgb).toBe(true)
    expect(info.channels).toMatchObject({ r: 59, g: 130, b: 246, alpha: 1 })
  })

  it('reads names, hex without #, short hex and functions', () => {
    expect(describeColor('tomato').hex).toBe('#FF6347')
    expect(describeColor('f80').hex).toBe('#FF8800')
    expect(describeColor('hsl(120 100% 25%)').hex).toBe('#008000')
    expect(describeColor('oklch(70% 0.2 30)').hex).toBe('#FF614D')
  })

  it('keeps transparency', () => {
    const info = describeColor('#ff000080')
    expect(info.hex).toBe('#FF000080')
    expect(info.rgb).toBe('rgb(255 0 0 / 0.5)')
  })

  it('maps colours outside sRGB into range and says so', () => {
    const info = describeColor('oklch(70% 0.35 150)')
    expect(info.inSrgb).toBe(false)
    expect(info.hex).toMatch(/^#[0-9A-F]{6}$/)
  })

  it('rejects text that is not a colour', () => {
    expect(parseColor('banana')).toBeUndefined()
    expect(parseColor('')).toBeUndefined()
    expect(() => requireColor('banana')).toThrowError(ToolError)
    expect(() => describeColor('#12')).toThrowError(/HEX/)
  })

  it('builds HEX from channels, clamping', () => {
    expect(rgbToHex(255, 0, 128)).toBe('#FF0080')
    expect(rgbToHex(300, -5, 0.4)).toBe('#FF0000')
  })
})

describe('checkContrast', () => {
  it('gives the WCAG ratio for black on white', () => {
    expect(checkContrast('#000', '#fff')).toEqual({
      ratio: 21,
      aa: { normalText: true, largeText: true, uiComponents: true },
      aaa: { normalText: true, largeText: true },
    })
  })

  it('does not round a failing ratio up to a pass', () => {
    const result = checkContrast('#777777', '#ffffff') // exactly 4.478
    expect(result.ratio).toBe(4.47)
    expect(result.aa.normalText).toBe(false)
    expect(result.aa.largeText).toBe(true)
    expect(checkContrast('#767676', '#ffffff').aa.normalText).toBe(true)
  })

  it('treats a see-through text colour as laid over the background', () => {
    expect(checkContrast('#00000000', '#ffffff').ratio).toBe(1)
  })

  it('suggests a passing colour with the same hue', () => {
    const fixed = suggestAccessibleColor('#7aa7ff', '#ffffff', 4.5)!
    expect(checkContrast(fixed, '#ffffff').aa.normalText).toBe(true)
    expect(suggestAccessibleColor('#000', '#fff')).toBe('#000000')
    expect(suggestAccessibleColor('#888', '#777', 21)).toBeUndefined()
  })
})

describe('palettes', () => {
  it('generates every harmony with the base colour first', () => {
    for (const harmony of HARMONIES) {
      const palette = generatePalette('#3b82f6', harmony)
      expect(palette.length).toBeGreaterThanOrEqual(2)
      for (const hex of palette) expect(hex).toMatch(/^#[0-9A-F]{6}$/)
    }
    expect(generatePalette('#ff0000', 'complementary')).toEqual(['#FF0000', '#00FFFF'])
    expect(generatePalette('#ff0000', 'triadic')).toEqual(['#FF0000', '#00FF00', '#0000FF'])
    expect(generatePalette('#ff0000', 'analogous')[0]).toBe('#FF0000')
  })

  it('rejects an unknown harmony or bad colour', () => {
    expect(() => generatePalette('#fff', 'nope' as never)).toThrowError(ToolError)
    expect(() => generatePalette('nope', 'triadic')).toThrowError(ToolError)
  })

  it('builds a 50-950 scale that darkens step by step', () => {
    const scale = generateScale('#3b82f6')
    expect(scale.map((entry) => entry.step)).toEqual([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950])
    const ratios = scale.map((entry) => checkContrast(entry.hex, '#ffffff').ratio)
    expect([...ratios].sort((a, b) => a - b)).toEqual(ratios)
  })

  it('makes a valid random colour', () => {
    expect(randomColor()).toMatch(/^#[0-9A-F]{6}$/)
    expect(randomColor(() => 0.5)).toBe(randomColor(() => 0.5))
  })
})

describe('extractPalette', () => {
  const pixels = (...blocks: [number[], number][]) =>
    Uint8ClampedArray.from(
      blocks.flatMap(([rgba, count]) => Array.from({ length: count }).flatMap(() => rgba)),
    )

  it('finds the dominant colours with their share', () => {
    const palette = extractPalette(pixels([[255, 0, 0, 255], 75], [[0, 0, 255, 255], 25]), { count: 2 })
    expect(palette).toEqual([
      { hex: '#FF0000', share: 0.75 },
      { hex: '#0000FF', share: 0.25 },
    ])
  })

  it('ignores transparent pixels and bad counts', () => {
    expect(extractPalette(pixels([[10, 10, 10, 0], 50], [[0, 255, 0, 255], 10]), { count: 2 })[0]?.hex).toBe(
      '#00FF00',
    )
    expect(() => extractPalette(pixels([[0, 0, 0, 0], 4]))).toThrowError(ToolError)
    expect(() => extractPalette(pixels([[0, 0, 0, 255], 4]), { count: 1 })).toThrowError(ToolError)
  })
})

describe('buildGradient', () => {
  it('builds a linear gradient and spaces stops evenly', () => {
    expect(
      buildGradient({
        type: 'linear',
        angle: 45,
        stops: [{ color: 'red' }, { color: '#00f' }, { color: 'lime', position: 100 }],
      }),
    ).toBe('linear-gradient(45deg, #FF0000 0%, #0000FF 50%, #00FF00 100%)')
  })

  it('builds radial and conic gradients, repeating, with a mixing space', () => {
    const stops = [{ color: '#fff' }, { color: '#000' }]
    expect(buildGradient({ type: 'radial', shape: 'ellipse', center: '30% 70%', stops })).toBe(
      'radial-gradient(ellipse at 30% 70%, #FFFFFF 0%, #000000 100%)',
    )
    expect(buildGradient({ type: 'conic', angle: 90, interpolation: 'oklch', stops })).toBe(
      'conic-gradient(from 90deg at center in oklch, #FFFFFF 0%, #000000 100%)',
    )
    expect(buildGradient({ type: 'linear', repeating: true, stops })).toMatch(
      /^repeating-linear-gradient\(90deg/,
    )
  })

  it('never lets stop positions go backwards', () => {
    const css = buildGradient({
      type: 'linear',
      stops: [
        { color: 'red', position: 60 },
        { color: 'blue', position: 20 },
      ],
    })
    expect(css).toContain('#FF0000 60%, #0000FF 60%')
  })

  it('rejects too few stops, bad colours and unsafe centres', () => {
    expect(() => buildGradient({ type: 'linear', stops: [{ color: 'red' }] })).toThrowError(ToolError)
    expect(() =>
      buildGradient({ type: 'linear', stops: [{ color: 'red' }, { color: 'nope' }] }),
    ).toThrowError(ToolError)
    expect(() =>
      buildGradient({ type: 'radial', center: 'red); evil(', stops: [{ color: 'red' }, { color: 'blue' }] }),
    ).toThrowError(ToolError)
    expect(() =>
      buildGradient({ type: 'linear', stops: [{ color: 'red', position: 120 }, { color: 'blue' }] }),
    ).toThrowError(ToolError)
  })
})
