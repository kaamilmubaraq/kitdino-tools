import { ToolError } from '../../shared/errors'
import {
  buildBoxShadow,
  buildGlassStyle,
  buildSmoothShadow,
  buildTypeScale,
  convertCssPxToRem,
  pxToRem,
  remToPx,
  TYPE_SCALE_RATIOS,
} from './index'

describe('box shadow', () => {
  it('joins layers, with inset and see-through colours', () => {
    expect(
      buildBoxShadow([
        { x: 0, y: 4, blur: 8, color: '#00000040' },
        { x: 2, y: 2, blur: 0, spread: 1, color: 'red', inset: true },
      ]),
    ).toBe('0px 4px 8px 0px rgb(0 0 0 / 0.251), inset 2px 2px 0px 1px rgb(255 0 0 / 1)')
    expect(buildBoxShadow([])).toBe('none')
  })

  it('rejects negative blur and bad colours', () => {
    expect(() => buildBoxShadow([{ x: 0, y: 0, blur: -1 }])).toThrowError(ToolError)
    expect(() => buildBoxShadow([{ x: 0, y: 0, blur: 1, color: 'nope' }])).toThrowError(ToolError)
  })

  it('makes a smooth shadow whose layers grow', () => {
    const layers = buildSmoothShadow({ layers: 4 }).split('), ')
    expect(layers).toHaveLength(4)
    const blurs = layers.map((layer) => Number(/ (\d+(?:\.\d+)?)px 0px rgb/.exec(layer)![1]))
    expect([...blurs].sort((a, b) => a - b)).toEqual(blurs)
    expect(() => buildSmoothShadow({ layers: 1 })).toThrowError(ToolError)
  })
})

describe('glass', () => {
  it('builds the styles and CSS text with the Safari prefix', () => {
    const glass = buildGlassStyle({ blur: 10, opacity: 0.25 })
    expect(glass.background).toBe('rgb(255 255 255 / 0.25)')
    expect(glass.backdropFilter).toBe('blur(10px) saturate(180%)')
    expect(glass.css).toContain('-webkit-backdrop-filter: blur(10px) saturate(180%);')
    expect(() => buildGlassStyle({ blur: 500 })).toThrowError(ToolError)
  })
})

describe('units', () => {
  it('converts px and rem both ways', () => {
    expect(pxToRem(24)).toBe(1.5)
    expect(pxToRem(10, 10)).toBe(1)
    expect(remToPx(1.25)).toBe(20)
    expect(() => pxToRem(1, 0)).toThrowError(ToolError)
  })

  it('converts a stylesheet but leaves hairlines alone', () => {
    expect(convertCssPxToRem('a { margin: 0 16px -8px; border: 1px solid; font-size: 14.4px; }')).toBe(
      'a { margin: 0 1rem -0.5rem; border: 1px solid; font-size: 0.9rem; }',
    )
  })
})

describe('type scale', () => {
  it('builds steps around the body size', () => {
    const scale = buildTypeScale({ basePx: 16, ratio: 1.25, down: 1, up: 2 })
    expect(scale).toEqual([
      { step: -1, px: 12.8, rem: 0.8 },
      { step: 0, px: 16, rem: 1 },
      { step: 1, px: 20, rem: 1.25 },
      { step: 2, px: 25, rem: 1.5625 },
    ])
    expect(TYPE_SCALE_RATIOS['golden ratio']).toBe(1.618)
  })

  it('rejects ratios that do not grow', () => {
    expect(() => buildTypeScale({ ratio: 1 })).toThrowError(ToolError)
    expect(() => buildTypeScale({ basePx: 0 })).toThrowError(ToolError)
  })
})
