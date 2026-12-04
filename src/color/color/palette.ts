import { type Color, converter, formatHex, type Hsl, inGamut, type Oklch, toGamut } from 'culori'
import { ToolError } from '../../shared/errors'
import { requireColor } from './convert'

const toHsl = converter('hsl')
const toOklch = converter('oklch')
const mapToSrgb = toGamut('rgb', 'oklch')

export type Harmony =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'tetradic'
  | 'split-complementary'
  | 'monochromatic'

/** Hue steps in degrees from the base colour, for each hue-based harmony. */
const HUE_STEPS: Record<Exclude<Harmony, 'monochromatic'>, number[]> = {
  complementary: [0, 180],
  analogous: [-30, 0, 30],
  triadic: [0, 120, 240],
  tetradic: [0, 90, 180, 270],
  'split-complementary': [0, 150, 210],
}

export const HARMONIES = [...Object.keys(HUE_STEPS), 'monochromatic'] as readonly Harmony[]

const isInSrgb = inGamut('rgb')
const hex = (color: Color) => formatHex(isInSrgb(color) ? color : mapToSrgb(color)).toUpperCase()

/** Colours that go well with a base colour, as HEX codes. The first one is always the base. */
export function generatePalette(base: string, harmony: Harmony): string[] {
  const start = toHsl(requireColor(base, 'base colour'))
  if (harmony === 'monochromatic') {
    return [0.15, 0.3, 0.5, 0.7, 0.88].map((lightness) =>
      hex({ ...start, mode: 'hsl', l: lightness } satisfies Hsl),
    )
  }
  const steps = HUE_STEPS[harmony]
  if (!steps) throw new ToolError(`"${harmony}" is not a colour harmony.`, 'palette-harmony')
  const colors = steps.map((degrees) =>
    hex({ ...start, mode: 'hsl', h: ((((start.h ?? 0) + degrees) % 360) + 360) % 360 }),
  )
  // Put the base colour first, whatever its position in the harmony.
  const baseIndex = steps.indexOf(0)
  return [colors[baseIndex]!, ...colors.filter((_, index) => index !== baseIndex)]
}

export const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

const SCALE_LIGHTNESS = [0.97, 0.93, 0.86, 0.77, 0.68, 0.59, 0.5, 0.42, 0.35, 0.28, 0.21]

/** A light-to-dark scale (50 to 950, like a design system) with the same hue as the base colour. */
export function generateScale(base: string): { step: number; hex: string }[] {
  const start = toOklch(requireColor(base, 'base colour'))
  const chroma = start.c ?? 0
  return SCALE_STEPS.map((step, index) => {
    const lightness = SCALE_LIGHTNESS[index]!
    // Pale and very dark steps carry less colour, so they do not look neon.
    const fade = 1 - Math.abs(lightness - 0.6) * 1.1
    return {
      step,
      hex: hex({ ...start, mode: 'oklch', l: lightness, c: chroma * Math.max(fade, 0.15) } satisfies Oklch),
    }
  })
}

/** A random but pleasant colour: even lightness and chroma, any hue. `random` is a 0-1 source, to keep it testable. */
export function randomColor(random: () => number = Math.random): string {
  return hex({ mode: 'oklch', l: 0.6 + random() * 0.25, c: 0.1 + random() * 0.12, h: random() * 360 })
}
