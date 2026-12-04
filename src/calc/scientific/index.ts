/**
 * Scientific calculator on mathjs (Apache-2.0), locked down: expressions cannot import code,
 * define units or call `evaluate`/`parse` themselves, so pasted input cannot run anything harmful.
 * mathjs loads on first use.
 */
import { ToolError } from '../../shared/errors'

export type AngleMode = 'rad' | 'deg' | 'grad'

export interface EvaluateOptions {
  /** How sin, cos and tan read their input: radians, degrees or gradians. Default `rad`. */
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

/** Radians per angle unit. */
const RADIANS_PER_UNIT = { rad: 1, deg: Math.PI / 180, grad: Math.PI / 200 } as const

/** Degree and gradian versions of the trig functions. Anything that is not a plain number goes to mathjs unchanged. */
const angleFunctions = (math: MathInstance, angle: AngleMode): Record<string, (x: unknown) => unknown> => {
  const unit = RADIANS_PER_UNIT[angle]
  const wrap = (name: string, convert: (x: number) => number) => (x: unknown) =>
    typeof x === 'number'
      ? convert(x)
      : (math as unknown as Record<string, (x: unknown) => unknown>)[name]!(x)
  return {
    sin: wrap('sin', (x) => Math.sin(x * unit)),
    cos: wrap('cos', (x) => Math.cos(x * unit)),
    tan: wrap('tan', (x) => Math.tan(x * unit)),
    asin: wrap('asin', (x) => Math.asin(x) / unit),
    acos: wrap('acos', (x) => Math.acos(x) / unit),
    atan: wrap('atan', (x) => Math.atan(x) / unit),
  }
}

/** Functions a calculator keypad offers that mathjs spells differently or does not have. */
const keypadFunctions = (math: MathInstance): Record<string, (...args: never[]) => unknown> => {
  const call = math as unknown as Record<string, (...args: unknown[]) => unknown>
  return {
    nCr: (n: unknown, k: unknown) => call.combinations!(n, k),
    nPr: (n: unknown, k: unknown) => call.permutations!(n, k),
    ln: (x: unknown) => call.log!(x),
    rand: () => Math.random(),
  } as Record<string, (...args: never[]) => unknown>
}

/** Closes brackets the person left open, so `2 * (3 + 4` works. Too many closing brackets is a mistake. */
const closeBrackets = (expression: string): string => {
  let open = 0
  for (const char of expression) {
    if (char === '(') open += 1
    else if (char === ')') open -= 1
    if (open < 0) throw new ToolError('There is a closing bracket without an opening one.', 'calc-brackets')
  }
  return expression + ')'.repeat(open)
}

/** Keeps mathjs error text short and readable. */
const friendlyMessage = (error: unknown): string => {
  const message = error instanceof Error ? error.message : String(error)
  if (/Undefined symbol (\w+)/u.test(message))
    return `"${/Undefined symbol (\w+)/u.exec(message)![1]}" is not a known name.`
  if (/Unexpected end of expression|Parenthesis \) expected|Value expected/u.test(message))
    return 'The expression looks unfinished. Add a number after the last operator.'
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
    const fullScope = {
      ...keypadFunctions(math),
      ...(angle === 'rad' ? {} : angleFunctions(math, angle)),
      ...scope,
    }
    const result = evaluate(closeBrackets(normalizeExpression(expression)), fullScope)
    if (typeof result === 'function' || result === undefined) throw new Error('That does not give a value.')
    if (typeof result === 'number' && !Number.isFinite(result)) {
      throw new ToolError(
        Number.isNaN(result)
          ? 'That is not a number (for example 0/0).'
          : 'Division by zero, or a result too large to show.',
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
    const trig = angle === 'rad' ? {} : angleFunctions(math, angle)
    return Array.from({ length: points }, (_, i) => {
      const x = xMin + ((xMax - xMin) * i) / (points - 1)
      const y: unknown = code.evaluate({ ...keypadFunctions(math), ...trig, ...scope, x })
      return { x, y: typeof y === 'number' && Number.isFinite(y) ? y : null }
    })
  } catch (error) {
    throw new ToolError(`Cannot draw that: ${friendlyMessage(error)}`, 'plot-failed', { cause: error })
  }
}
