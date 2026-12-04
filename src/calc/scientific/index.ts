/**
 * Scientific calculator on mathjs (Apache-2.0), locked down: expressions cannot import code,
 * define units or call `evaluate`/`parse` themselves, so pasted input cannot run anything harmful.
 * mathjs loads on first use.
 */
import { ToolError } from '../../shared/errors'

export type AngleMode = 'rad' | 'deg'

export interface EvaluateOptions {
  /** How sin, cos and tan read their input. Default `rad`. */
  angle?: AngleMode
  /** Digits kept in the answer. Default 14. */
  precision?: number
  /** Extra variables, for example `{ ans: 42 }` for the last answer. */
  scope?: Record<string, number>
}

export interface Evaluation {
  /** The answer as text, ready to show. */
  text: string
  /** The answer when it is a plain real number. */
  value?: number
}

type MathInstance = Awaited<ReturnType<typeof createSafeMath>>['math']

const MAX_LENGTH = 1000

/** Builds a mathjs instance and keeps private copies of `evaluate` and `parse` before locking the public ones. */
const createSafeMath = async () => {
  const { create, all } = await import('mathjs')
  const math = create(all!)
  const evaluate = math.evaluate.bind(math)
  const parse = math.parse.bind(math)
  const blocked = () => {
    throw new Error('Function not available')
  }
  math.import(
    {
      import: blocked,
      createUnit: blocked,
      reviver: blocked,
      evaluate: blocked,
      parse: blocked,
      simplify: blocked,
      derivative: blocked,
      resolve: blocked,
    },
    { override: true },
  )
  return { math, evaluate, parse }
}

let instance: ReturnType<typeof createSafeMath> | undefined
const getMath = () => (instance ??= createSafeMath())

/** Turns the symbols people type or paste into ones mathjs reads. */
export const normalizeExpression = (input: string): string =>
  input
    .replaceAll('×', '*')
    .replaceAll('÷', '/')
    .replaceAll('−', '-')
    .replaceAll('π', 'pi')
    .replace(/√\s*\(/gu, 'sqrt(')
    .replace(/√\s*(\d+(?:\.\d+)?|[a-z]\w*)/giu, 'sqrt($1)')
    .replace(/(\d+(?:\.\d+)?)\s*%(?!\s*[\d(])/gu, '($1/100)')

const toRadians = (value: number) => (value * Math.PI) / 180
const toDegrees = (value: number) => (value * 180) / Math.PI

/** Degree-mode versions of the trig functions. Anything that is not a plain number goes to mathjs unchanged. */
const degreeFunctions = (math: MathInstance): Record<string, (x: unknown) => unknown> => {
  const wrap = (name: string, convert: (x: number) => number) => (x: unknown) =>
    typeof x === 'number'
      ? convert(x)
      : (math as unknown as Record<string, (x: unknown) => unknown>)[name]!(x)
  return {
    sin: wrap('sin', (x) => Math.sin(toRadians(x))),
    cos: wrap('cos', (x) => Math.cos(toRadians(x))),
    tan: wrap('tan', (x) => Math.tan(toRadians(x))),
    asin: wrap('asin', (x) => toDegrees(Math.asin(x))),
    acos: wrap('acos', (x) => toDegrees(Math.acos(x))),
    atan: wrap('atan', (x) => toDegrees(Math.atan(x))),
  }
}

/** Keeps mathjs error text short and readable. */
const friendlyMessage = (error: unknown): string => {
  const message = error instanceof Error ? error.message : String(error)
  if (/Undefined symbol (\w+)/u.test(message))
    return `"${/Undefined symbol (\w+)/u.exec(message)![1]}" is not a known name.`
  if (/Unexpected end of expression|Parenthesis \) expected/u.test(message))
    return 'The expression looks unfinished. Check the brackets.'
  if (/Unexpected type of argument|Too (few|many) arguments/u.test(message))
    return 'A function was given the wrong kind or number of values.'
  return message.replace(/\s*\(char \d+\)/u, '')
}

/** Evaluates a maths expression. Throws a `ToolError` with a readable message when it cannot be calculated. */
export const evaluateExpression = async (
  expression: string,
  options: EvaluateOptions = {},
): Promise<Evaluation> => {
  const { angle = 'rad', precision = 14, scope = {} } = options
  if (expression.trim() === '') throw new ToolError('Type something to calculate.', 'calc-empty')
  if (expression.length > MAX_LENGTH) throw new ToolError('That expression is too long.', 'calc-too-long')
  const { math, evaluate } = await getMath()
  try {
    const fullScope = angle === 'deg' ? { ...degreeFunctions(math), ...scope } : { ...scope }
    const result = evaluate(normalizeExpression(expression), fullScope)
    if (typeof result === 'function' || result === undefined) throw new Error('That does not give a value.')
    if (typeof result === 'number' && !Number.isFinite(result)) {
      throw new ToolError(
        Number.isNaN(result)
          ? 'That is not a number (for example 0/0).'
          : 'The result is infinite (division by zero?).',
        'calc-not-finite',
      )
    }
    return {
      text: math.format(result, { precision }),
      ...(typeof result === 'number' ? { value: result } : {}),
    }
  } catch (error) {
    if (error instanceof ToolError) throw error
    throw new ToolError(`Cannot calculate that: ${friendlyMessage(error)}`, 'calc-failed', { cause: error })
  }
}

export interface PlotOptions {
  /** Left edge of the graph. Default -10. */
  xMin?: number
  xMax?: number
  /** How many x values to sample, 2 to 5000. Default 400. */
  points?: number
  angle?: AngleMode
  /** Extra variables, such as slider values `{ a: 2 }`. */
  scope?: Record<string, number>
}

export interface PlotPoint {
  x: number
  /** `null` where the function has no real value (a gap in the line). */
  y: number | null
}

/** Samples `expression` as a function of `x` for drawing a graph, for example `sin(x) * a`. */
export const plotFunction = async (expression: string, options: PlotOptions = {}): Promise<PlotPoint[]> => {
  const { xMin = -10, xMax = 10, points = 400, angle = 'rad', scope = {} } = options
  if (!(xMax > xMin) || points < 2 || points > 5000)
    throw new ToolError('Choose a range where the right edge is larger than the left.', 'plot-range')
  const { math, parse } = await getMath()
  try {
    const code = parse(normalizeExpression(expression)).compile()
    const trig = angle === 'deg' ? degreeFunctions(math) : {}
    return Array.from({ length: points }, (_, i) => {
      const x = xMin + ((xMax - xMin) * i) / (points - 1)
      const y: unknown = code.evaluate({ ...trig, ...scope, x })
      return { x, y: typeof y === 'number' && Number.isFinite(y) ? y : null }
    })
  } catch (error) {
    throw new ToolError(`Cannot draw that: ${friendlyMessage(error)}`, 'plot-failed', { cause: error })
  }
}
