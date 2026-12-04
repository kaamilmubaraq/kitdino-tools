import { type Color, converter, formatHex, formatHex8, inGamut, parse, type Rgb, toGamut } from 'culori'
import { ToolError } from '../../shared/errors'

const toRgb = converter('rgb')
const toHsl = converter('hsl')
const toHwb = converter('hwb')
const toLab = converter('lab')
const toLch = converter('lch')
const toOklab = converter('oklab')
const toOklch = converter('oklch')
const mapToSrgb = toGamut('rgb', 'oklch')
const isInSrgb = inGamut('rgb')

/** Rounds to a number of decimals and drops trailing zeros: `fixed(0.2000001, 3)` is `0.2`. */
const fixed = (value: number | undefined, digits = 2) =>
  String(Math.round((value ?? 0) * 10 ** digits) / 10 ** digits)

/** Reads any CSS colour: HEX (with or without #), names, rgb(), hsl(), hwb(), lab(), lch(), oklab(), oklch(). */
export function parseColor(text: string): Color | undefined {
  const value = text.trim()
  if (value === '') return undefined
  return parse(value) ?? (/^[0-9a-f]{3,8}$/i.test(value) ? parse(`#${value}`) : undefined)
}

/** Like `parseColor` but throws a `ToolError` that tells the person what to type. */
export function requireColor(text: string, label = 'colour'): Color {
  const color = parseColor(text)
  if (!color) {
    throw new ToolError(
      `Could not read this ${label}. Try a HEX code like #3b82f6, a name like tomato, or rgb(59 130 246).`,
      'color-invalid',
    )
  }
  return color
}

export interface ColorInfo {
  /** `#RRGGBB`, or `#RRGGBBAA` when the colour is see-through. Colours outside sRGB are mapped to the closest one. */
  hex: string
  rgb: string
  hsl: string
  hwb: string
  lab: string
  lch: string
  oklab: string
  oklch: string
  /** Numbers behind the strings, for sliders. */
  channels: {
    r: number
    g: number
    b: number
    /** 0-360 */
    h: number
    /** 0-100 */
    s: number
    /** 0-100 */
    l: number
    /** 0-1 */
    alpha: number
  }
  /** True when the colour fits in sRGB. False for wide-gamut colours such as `oklch(70% 0.35 150)`. */
  inSrgb: boolean
}

/** Converts one colour to every common format. */
export function describeColor(input: string | Color): ColorInfo {
  const color = typeof input === 'string' ? requireColor(input) : input
  const inSrgb = isInSrgb(color)
  const rgb = inSrgb ? toRgb(color) : mapToSrgb(color)
  const alpha = rgb.alpha ?? 1
  const hsl = toHsl(rgb)
  const hwb = toHwb(rgb)
  const lab = toLab(rgb)
  const lch = toLch(rgb)
  const oklab = toOklab(rgb)
  const oklch = toOklch(rgb)
  const slash = alpha < 1 ? ` / ${fixed(alpha, 2)}` : ''
  const r = Math.round(rgb.r * 255)
  const g = Math.round(rgb.g * 255)
  const b = Math.round(rgb.b * 255)
  const hue = (value: number | undefined) => fixed(value ?? 0, 1)
  return {
    hex: (alpha < 1 ? formatHex8(rgb) : formatHex(rgb)).toUpperCase(),
    rgb: `rgb(${r} ${g} ${b}${slash})`,
    hsl: `hsl(${hue(hsl.h)} ${fixed(hsl.s * 100, 1)}% ${fixed(hsl.l * 100, 1)}%${slash})`,
    hwb: `hwb(${hue(hwb.h)} ${fixed(hwb.w * 100, 1)}% ${fixed(hwb.b * 100, 1)}%${slash})`,
    lab: `lab(${fixed(lab.l, 2)}% ${fixed(lab.a, 2)} ${fixed(lab.b, 2)}${slash})`,
    lch: `lch(${fixed(lch.l, 2)}% ${fixed(lch.c, 2)} ${hue(lch.h)}${slash})`,
    oklab: `oklab(${fixed(oklab.l * 100, 2)}% ${fixed(oklab.a, 4)} ${fixed(oklab.b, 4)}${slash})`,
    oklch: `oklch(${fixed(oklch.l * 100, 2)}% ${fixed(oklch.c, 4)} ${hue(oklch.h)}${slash})`,
    channels: { r, g, b, h: hsl.h ?? 0, s: hsl.s * 100, l: hsl.l * 100, alpha },
    inSrgb,
  }
}

/** Makes a colour from RGB channels (0-255). */
export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (value: number) => Math.min(Math.max(Math.round(value), 0), 255) / 255
  return formatHex({ mode: 'rgb', r: clamp(r), g: clamp(g), b: clamp(b) }).toUpperCase()
}

export type { Color, Rgb }
