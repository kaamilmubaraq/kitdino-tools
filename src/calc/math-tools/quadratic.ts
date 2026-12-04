import { ToolError } from '../../shared/errors'
import { roundSignificant } from '../shared'

export interface ComplexNumber {
  re: number
  /** 0 for a real number. */
  im: number
}

export interface QuadraticResult {
  discriminant: number
  /** Two real roots, one repeated root, or a conjugate pair of complex roots. */
  kind: 'two-real' | 'one-real' | 'complex'
  roots: ComplexNumber[]
  /** The turning point of the parabola. */
  vertex: { x: number; y: number }
  /** The working, one line per step. */
  steps: string[]
}

const n = (value: number): string => String(roundSignificant(value, 10))
/** Negative numbers get brackets so that "-3^2" cannot be misread. */
const p = (value: number): string => (value < 0 ? `(${n(value)})` : n(value))

/** Solves ax^2 + bx + c = 0 with the quadratic formula and shows the steps. A zero `a` is solved as a linear equation. */
export const solveQuadratic = (a: number, b: number, c: number): QuadraticResult => {
  if (![a, b, c].every(Number.isFinite))
    throw new ToolError('Enter numbers for a, b and c.', 'quadratic-bad-number')
  if (a === 0) {
    if (b === 0)
      throw new ToolError(
        c === 0
          ? 'Every x is a solution: 0 = 0.'
          : 'There is no solution: the equation reduces to a false statement.',
        'quadratic-degenerate',
      )
    const x = roundSignificant(-c / b)
    return {
      discriminant: 0,
      kind: 'one-real',
      roots: [{ re: x, im: 0 }],
      vertex: { x, y: 0 },
      steps: [`a is 0, so this is linear: ${n(b)}x + ${n(c)} = 0`, `x = ${n(-c)} / ${n(b)} = ${n(x)}`],
    }
  }
  const discriminant = b * b - 4 * a * c
  const vertexX = -b / (2 * a)
  const vertex = {
    x: roundSignificant(vertexX),
    y: roundSignificant(a * vertexX * vertexX + b * vertexX + c),
  }
  const steps = [`Discriminant: b^2 - 4ac = ${p(b)}^2 - 4 x ${p(a)} x ${p(c)} = ${n(discriminant)}`]
  if (discriminant > 0) {
    const root = Math.sqrt(discriminant)
    const roots = [(-b + root) / (2 * a), (-b - root) / (2 * a)]
      .sort((x, y) => x - y)
      .map((re) => ({ re: roundSignificant(re), im: 0 }))
    steps.push(
      'The discriminant is positive, so there are two real roots.',
      `x = (-b +/- sqrt(${n(discriminant)})) / (2 x ${n(a)})`,
      `x = ${n(roots[0]!.re)} or x = ${n(roots[1]!.re)}`,
    )
    return { discriminant, kind: 'two-real', roots, vertex, steps }
  }
  if (discriminant === 0) {
    const re = roundSignificant(vertexX)
    steps.push('The discriminant is zero, so there is one repeated root.', `x = -b / (2a) = ${n(re)}`)
    return { discriminant, kind: 'one-real', roots: [{ re, im: 0 }], vertex, steps }
  }
  const re = roundSignificant(vertexX)
  const im = roundSignificant(Math.sqrt(-discriminant) / (2 * Math.abs(a)))
  steps.push('The discriminant is negative, so the roots are complex.', `x = ${n(re)} +/- ${n(im)}i`)
  return {
    discriminant,
    kind: 'complex',
    roots: [
      { re, im },
      { re, im: -im },
    ],
    vertex,
    steps,
  }
}

/** Solves a system of linear equations `A x = b` by Gaussian elimination with partial pivoting. */
export const solveLinearSystem = (
  matrix: readonly (readonly number[])[],
  constants: readonly number[],
): number[] => {
  const size = constants.length
  if (size === 0 || matrix.length !== size || matrix.some((row) => row.length !== size)) {
    throw new ToolError('The system must have as many equations as unknowns.', 'linear-shape')
  }
  const rows = matrix.map((row, i) => [...row, constants[i]!])
  for (let column = 0; column < size; column++) {
    let pivot = column
    for (let row = column + 1; row < size; row++)
      if (Math.abs(rows[row]![column]!) > Math.abs(rows[pivot]![column]!)) pivot = row
    if (Math.abs(rows[pivot]![column]!) < 1e-12) {
      throw new ToolError(
        'This system has no single solution (the equations are dependent or contradict each other).',
        'linear-singular',
      )
    }
    ;[rows[column], rows[pivot]] = [rows[pivot]!, rows[column]!]
    for (let row = column + 1; row < size; row++) {
      const factor = rows[row]![column]! / rows[column]![column]!
      for (let k = column; k <= size; k++) rows[row]![k]! -= factor * rows[column]![k]!
    }
  }
  const solution = new Array<number>(size).fill(0)
  for (let row = size - 1; row >= 0; row--) {
    let sum = rows[row]![size]!
    for (let k = row + 1; k < size; k++) sum -= rows[row]![k]! * solution[k]!
    solution[row] = roundSignificant(sum / rows[row]![row]!)
  }
  return solution
}
