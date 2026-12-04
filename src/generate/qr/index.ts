import { ToolError } from '../../shared/errors'
import { buildQrPayload, type QrPayload } from './payload'

export type { QrPayload, VCardAddress } from './payload'
export { buildQrPayload, normalizeUrl } from './payload'

export type ErrorCorrection = 'L' | 'M' | 'Q' | 'H'
export type ModuleShape = 'square' | 'dots' | 'rounded'

export interface QrOptions {
  /** Damage the code can survive: L 7%, M 15%, Q 25%, H 30%. Default `M`. */
  errorCorrection?: ErrorCorrection
  /** Quiet zone around the code, in modules. Scanners want 4. Default 4. */
  margin?: number
  /** Dark module colour: `#rgb`, `#rrggbb`. Default `#000000`. */
  darkColor?: string
  /** Background: a hex colour or `transparent`. Default `#ffffff`. */
  lightColor?: string
  /** Look of the modules. The three corner squares always stay square so scanners find them. Default `square`. */
  shape?: ModuleShape
  /** Width and height of the SVG in px. Default: no fixed size, it scales to its container. */
  size?: number
}

export interface QrResult {
  /** A complete, self-contained SVG file as text. */
  svg: string
  /** The code as a grid of dark (`true`) and light modules, without the margin. */
  matrix: boolean[][]
  /** Modules per side, without the margin. */
  modules: number
  /** QR version 1-40 (bigger means more data). */
  version: number
  /** Things that may stop phones from scanning it. */
  warnings: string[]
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i

function luminance(hex: string): number {
  const full = hex.length === 4 ? [...hex.slice(1)].map((digit) => digit + digit).join('') : hex.slice(1)
  const [r, g, b] = [0, 2, 4].map((at) => {
    const channel = parseInt(full.slice(at, at + 2), 16) / 255
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Path for one module: a square, a circle or a rounded square. */
function modulePath(x: number, y: number, shape: ModuleShape, isFinder: boolean): string {
  if (shape === 'square' || isFinder) return `M${x} ${y}h1v1h-1z`
  if (shape === 'dots') return `M${x + 0.1} ${y + 0.5}a0.4 0.4 0 1 0 0.8 0a0.4 0.4 0 1 0-0.8 0z`
  const r = 0.3
  return `M${x + r} ${y}h${1 - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${1 - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${1 - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${1 - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}z`
}

/** Makes a QR code as an SVG string from text or a ready payload (URL, Wi-Fi, vCard, email, SMS...). */
export async function generateQr(input: string | QrPayload, options: QrOptions = {}): Promise<QrResult> {
  const {
    errorCorrection = 'M',
    margin = 4,
    darkColor = '#000000',
    lightColor = '#ffffff',
    shape = 'square',
    size,
  } = options
  const text =
    typeof input === 'string' ? buildQrPayload({ type: 'text', text: input }) : buildQrPayload(input)
  if (!HEX.test(darkColor) || !(HEX.test(lightColor) || lightColor === 'transparent')) {
    throw new ToolError(
      'Colours must be hex codes like #000000 (or "transparent" for the background).',
      'qr-color',
    )
  }
  if (!Number.isInteger(margin) || margin < 0 || margin > 20)
    throw new ToolError('The margin must be from 0 to 20 modules.', 'qr-margin')

  const { encode } = await import('uqr')
  let encoded: ReturnType<typeof encode>
  try {
    encoded = encode(text, { ecc: errorCorrection, border: 0 })
  } catch (cause) {
    throw new ToolError(
      'There is too much data for one QR code. Shorten the text, or lower the error correction to L.',
      'qr-too-long',
      { cause },
    )
  }
  const modules = encoded.size
  const total = modules + margin * 2
  const paths: string[] = []
  encoded.data.forEach((row, y) => {
    row.forEach((dark, x) => {
      if (dark) paths.push(modulePath(x + margin, y + margin, shape, encoded.types[y]![x] === 2))
    })
  })
  const dimensions = size ? ` width="${size}" height="${size}"` : ''
  const background =
    lightColor === 'transparent' ? '' : `<rect width="${total}" height="${total}" fill="${lightColor}"/>`
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}"${dimensions} shape-rendering="${shape === 'square' ? 'crispEdges' : 'geometricPrecision'}">` +
    `${background}<path fill="${darkColor}" d="${paths.join('')}"/></svg>`

  const warnings: string[] = []
  if (lightColor !== 'transparent') {
    const [dark, light] = [luminance(darkColor), luminance(lightColor)]
    if (dark > light)
      warnings.push(
        'The dark colour is lighter than the background. Many scanners cannot read inverted codes.',
      )
    else if ((light + 0.05) / (dark + 0.05) < 3)
      warnings.push('Low contrast between the colours. Pick a darker code or a lighter background.')
  }
  if (margin < 2)
    warnings.push('The empty border is very thin. Scanners need about 4 modules of space around the code.')
  return { svg, matrix: encoded.data, modules, version: encoded.version, warnings }
}
