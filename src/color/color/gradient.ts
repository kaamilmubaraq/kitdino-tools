import { ToolError } from '../../shared/errors'
import { describeColor, requireColor } from './convert'

export interface GradientStop {
  /** Any CSS colour. */
  color: string
  /** 0 to 100. Leave out to space stops evenly. */
  position?: number
}

export interface GradientOptions {
  type: 'linear' | 'radial' | 'conic'
  stops: readonly GradientStop[]
  /** Linear: direction in degrees (0 is up, 90 is right). Conic: start angle. Default 90 for linear, 0 for conic. */
  angle?: number
  /** Radial shape. Default `circle`. */
  shape?: 'circle' | 'ellipse'
  /** Radial and conic centre, such as `center` or `30% 70%`. Default `center`. */
  center?: string
  /** Blend colours in a perceptual space for smoother mixes. Default none (browser default, sRGB). */
  interpolation?: 'oklab' | 'oklch' | 'lab' | 'srgb-linear'
  /** Repeat the stops instead of stretching them. Default false. */
  repeating?: boolean
}

const CENTER = /^(?:(?:center|left|right|top|bottom|\d+(?:\.\d+)?(?:%|px)?)(?: |$)){1,4}$/

/** Builds the CSS value for `background: ...`, with every colour checked and stops spaced evenly where unset. */
export function buildGradient(options: GradientOptions): string {
  const { type, stops, shape = 'circle', center = 'center', interpolation, repeating = false } = options
  if (stops.length < 2) throw new ToolError('A gradient needs at least two colours.', 'gradient-stops')
  if (stops.length > 20) throw new ToolError('A gradient can have at most 20 colours.', 'gradient-stops')
  if (!CENTER.test(`${center} `.replace(/ +$/, ' '))) {
    throw new ToolError('The centre must be like "center", "left top" or "30% 70%".', 'gradient-center')
  }
  const angle = options.angle ?? (type === 'linear' ? 90 : 0)
  if (!Number.isFinite(angle)) throw new ToolError('The angle must be a number.', 'gradient-angle')

  const list = stops.map((stop, index) => {
    const color = describeColor(requireColor(stop.color, `colour ${index + 1}`)).hex
    const position = stop.position ?? (index / (stops.length - 1)) * 100
    if (!Number.isFinite(position) || position < 0 || position > 100) {
      throw new ToolError('Stop positions must be from 0 to 100.', 'gradient-position')
    }
    return { color, position: Math.round(position * 10) / 10 }
  })
  // CSS wants positions that never go backwards.
  for (let index = 1; index < list.length; index++)
    list[index]!.position = Math.max(list[index]!.position, list[index - 1]!.position)
  const colorList = list.map((stop) => `${stop.color} ${stop.position}%`).join(', ')
  const space = interpolation ? ` in ${interpolation}` : ''
  const name = `${repeating ? 'repeating-' : ''}${type}-gradient`
  switch (type) {
    case 'linear':
      return `${name}(${angle}deg${space}, ${colorList})`
    case 'radial':
      return `${name}(${shape} at ${center}${space}, ${colorList})`
    case 'conic':
      return `${name}(from ${angle}deg at ${center}${space}, ${colorList})`
  }
}
