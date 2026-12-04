import { ToolError } from '../../shared/errors'
import { describeColor, requireColor } from '../color'

const round = (value: number, digits = 3) => Math.round(value * 10 ** digits) / 10 ** digits

/* ---------- box shadow ---------- */

export interface ShadowLayer {
  /** Horizontal offset in px. */
  x: number
  /** Vertical offset in px. */
  y: number
  /** Blur radius in px, 0 or more. */
  blur: number
  /** Spread in px. Default 0. */
  spread?: number
  /** Any CSS colour. Default black. */
  color?: string
  /** Draw inside the box. Default false. */
  inset?: boolean
}

/** `rgb()` text with alpha from any colour, so a shadow colour can be see-through. */
function withAlpha(color: string, opacity?: number): string {
  const { channels } = describeColor(requireColor(color, 'shadow colour'))
  const alpha = round(opacity ?? channels.alpha, 3)
  return `rgb(${channels.r} ${channels.g} ${channels.b} / ${alpha})`
}

/** The value for the CSS `box-shadow` property from one or more layers (first layer is on top). */
export function buildBoxShadow(layers: readonly ShadowLayer[]): string {
  if (layers.length === 0) return 'none'
  return layers
    .map(({ x, y, blur, spread = 0, color = '#000000', inset = false }) => {
      if (blur < 0) throw new ToolError('Blur cannot be negative.', 'shadow-blur')
      return `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${withAlpha(color)}`
    })
    .join(', ')
}

export interface SmoothShadowOptions {
  /** Number of layers, 2 to 8. Default 5. */
  layers?: number
  /** How far the shadow reaches down, in px. Default 24. */
  distance?: number
  /** Total softness in px. Default 48. */
  blur?: number
  /** Strength of the strongest layer, 0 to 1. Default 0.18. */
  opacity?: number
  color?: string
}

/** A natural-looking shadow made of layers that double in size, softer and more realistic than one big blur. */
export function buildSmoothShadow(options: SmoothShadowOptions = {}): string {
  const { layers = 5, distance = 24, blur = 48, opacity = 0.18, color = '#000000' } = options
  if (!Number.isInteger(layers) || layers < 2 || layers > 8)
    throw new ToolError('Choose from 2 to 8 layers.', 'shadow-layers')
  return Array.from({ length: layers }, (_, index) => {
    const share = 2 ** index / 2 ** (layers - 1)
    return `0px ${round(distance * share, 1)}px ${round(blur * share, 1)}px 0px ${withAlpha(color, (opacity / layers) * (1 + (1 - share)))}`
  }).join(', ')
}

/* ---------- glass ---------- */

export interface GlassOptions {
  /** Backdrop blur in px. Default 16. */
  blur?: number
  /** Fill opacity from 0 (clear) to 1. Default 0.2. */
  opacity?: number
  /** Fill colour. Default white. */
  color?: string
  /** Backdrop saturation in percent. Default 180. */
  saturation?: number
  /** Border opacity, 0 to 1. Default 0.3. */
  borderOpacity?: number
  /** Corner radius in px. Default 16. */
  radius?: number
}

export interface GlassStyle {
  background: string
  backdropFilter: string
  border: string
  borderRadius: string
  boxShadow: string
  /** All of the above as ready-to-paste CSS lines, with the `-webkit-` prefix Safari needs. */
  css: string
}

/** Frosted-glass card styles. */
export function buildGlassStyle(options: GlassOptions = {}): GlassStyle {
  const {
    blur = 16,
    opacity = 0.2,
    color = '#ffffff',
    saturation = 180,
    borderOpacity = 0.3,
    radius = 16,
  } = options
  if (blur < 0 || blur > 100) throw new ToolError('Blur must be from 0 to 100 px.', 'glass-blur')
  const style = {
    background: withAlpha(color, opacity),
    backdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
    border: `1px solid ${withAlpha(color, borderOpacity)}`,
    borderRadius: `${radius}px`,
    boxShadow: buildSmoothShadow({ layers: 3, distance: 8, blur: 24, opacity: 0.12 }),
  }
  const css = [
    `background: ${style.background};`,
    `-webkit-backdrop-filter: ${style.backdropFilter};`,
    `backdrop-filter: ${style.backdropFilter};`,
    `border: ${style.border};`,
    `border-radius: ${style.borderRadius};`,
    `box-shadow: ${style.boxShadow};`,
  ].join('\n')
  return { ...style, css }
}

/* ---------- units ---------- */

/** Converts px to rem. Default root size is 16 px. */
export function pxToRem(px: number, rootPx = 16): number {
  if (rootPx <= 0) throw new ToolError('The root font size must be more than 0.', 'unit-root')
  return round(px / rootPx, 4)
}

/** Converts rem to px. */
export function remToPx(rem: number, rootPx = 16): number {
  return round(rem * rootPx, 3)
}

/** Replaces every `12px` in CSS text with rem (values of 0 or 1px, and borders under 2px, stay in px). */
export function convertCssPxToRem(css: string, rootPx = 16): string {
  return css.replace(/(-?\d*\.?\d+)px\b/g, (whole, number: string) => {
    const px = Number(number)
    return px === 0 || Math.abs(px) < 2 ? whole : `${pxToRem(px, rootPx)}rem`
  })
}

/* ---------- type scale ---------- */

export const TYPE_SCALE_RATIOS: Record<string, number> = {
  'minor second': 1.067,
  'major second': 1.125,
  'minor third': 1.2,
  'major third': 1.25,
  'perfect fourth': 1.333,
  'augmented fourth': Math.SQRT2,
  'perfect fifth': 1.5,
  'golden ratio': 1.618,
}

export interface TypeScaleOptions {
  /** Body size in px. Default 16. */
  basePx?: number
  /** Multiplier between steps. Default 1.25 (major third). */
  ratio?: number
  /** Steps below the base. Default 2. */
  down?: number
  /** Steps above the base. Default 6. */
  up?: number
}

export interface TypeScaleStep {
  /** -2, -1, 0 (body), 1, 2... */
  step: number
  px: number
  rem: number
}

/** A modular type scale from small text to headings, largest last. */
export function buildTypeScale(options: TypeScaleOptions = {}): TypeScaleStep[] {
  const { basePx = 16, ratio = 1.25, down = 2, up = 6 } = options
  if (basePx <= 0 || ratio <= 1 || down < 0 || up < 0 || down + up > 20) {
    throw new ToolError('Use a base size above 0, a ratio above 1 and at most 20 steps.', 'type-scale')
  }
  return Array.from({ length: down + up + 1 }, (_, index) => {
    const step = index - down
    const px = basePx * ratio ** step
    return { step, px: round(px, 2), rem: pxToRem(px, 16) }
  })
}
