import { type Color, converter, formatHex, type Oklch, toGamut, wcagContrast } from 'culori'
import { requireColor } from './convert'

const toOklch = converter('oklch')
const toRgb = converter('rgb')
const mapToSrgb = toGamut('rgb', 'oklch')

export interface ContrastResult {
  /** Contrast ratio from 1 to 21, cut (not rounded up) to 2 decimals, for example `4.49`. */
  ratio: number
  /** WCAG 2.2 level AA. */
  aa: { normalText: boolean; largeText: boolean; uiComponents: boolean }
  /** WCAG 2.2 level AAA. */
  aaa: { normalText: boolean; largeText: boolean }
}

/** Puts a see-through colour on top of a background, as the eye sees it. */
function flatten(foreground: Color, background: Color): Color {
  const fg = toRgb(foreground)
  const bg = toRgb(background)
  const alpha = fg.alpha ?? 1
  if (alpha >= 1) return fg
  return {
    mode: 'rgb',
    r: fg.r * alpha + bg.r * (1 - alpha),
    g: fg.g * alpha + bg.g * (1 - alpha),
    b: fg.b * alpha + bg.b * (1 - alpha),
  }
}

/** The WCAG contrast ratio of text colour on a background, with AA and AAA results. */
export function checkContrast(foreground: string, background: string): ContrastResult {
  const bg = requireColor(background, 'background colour')
  const fg = flatten(requireColor(foreground, 'text colour'), bg)
  const exact = wcagContrast(fg, flatten(bg, { mode: 'rgb', r: 1, g: 1, b: 1 }))
  return {
    ratio: Math.floor(exact * 100) / 100,
    aa: { normalText: exact >= 4.5, largeText: exact >= 3, uiComponents: exact >= 3 },
    aaa: { normalText: exact >= 7, largeText: exact >= 4.5 },
  }
}

/**
 * Nudges the text colour (keeping its hue) until it reaches the target ratio on the background.
 * Returns `undefined` when even black or white cannot reach it.
 */
export function suggestAccessibleColor(
  foreground: string,
  background: string,
  target = 4.5,
): string | undefined {
  const bg = flatten(requireColor(background, 'background colour'), { mode: 'rgb', r: 1, g: 1, b: 1 })
  const start = toOklch(flatten(requireColor(foreground, 'text colour'), bg))
  // Measure the real, gamut-mapped colour, since that is what ends up on screen.
  const candidate = (lightness: number) => formatHex(mapToSrgb({ ...start, l: lightness } satisfies Oklch))
  const ratioAt = (lightness: number) => wcagContrast(candidate(lightness), bg)
  if (wcagContrast(start, bg) >= target) return formatHex(mapToSrgb(start)).toUpperCase()
  // Go towards whichever end of the lightness range has more contrast with the background.
  const goal = ratioAt(0) >= ratioAt(1) ? 0 : 1
  if (ratioAt(goal) < target) return undefined
  let near = start.l
  let far = goal
  for (let step = 0; step < 24; step++) {
    const middle = (near + far) / 2
    if (ratioAt(middle) >= target) far = middle
    else near = middle
  }
  return candidate(far).toUpperCase()
}
