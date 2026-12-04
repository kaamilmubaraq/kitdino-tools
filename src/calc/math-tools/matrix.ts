import { ToolError } from '../../shared/errors'
import { roundSignificant } from '../shared'

export type Matrix = number[][]

const checkMatrix = (matrix: Matrix, name: string) => {
  const width = matrix[0]?.length ?? 0
  if (
    matrix.length === 0 ||
    width === 0 ||
    matrix.some((row) => row.length !== width || row.some((cell) => !Number.isFinite(cell)))
  ) {
    throw new ToolError(
      `Matrix ${name} must be a grid of numbers with the same number of columns in every row.`,
      'matrix-shape',
    )
  }
}

const requireSquare = (matrix: Matrix, name: string) => {
  checkMatrix(matrix, name)
  if (matrix.length !== matrix[0]!.length)
    throw new ToolError(
      `Matrix ${name} must be square (same number of rows and columns).`,
      'matrix-not-square',
    )
}

const tidy = (matrix: Matrix): Matrix =>
  matrix.map((row) => row.map((cell) => roundSignificant(cell, 12) + 0))

export const addMatrices = (a: Matrix, b: Matrix): Matrix => {
  checkMatrix(a, 'A')
  checkMatrix(b, 'B')
  if (a.length !== b.length || a[0]!.length !== b[0]!.length)
    throw new ToolError('To add matrices they must be the same size.', 'matrix-size')
  return tidy(a.map((row, i) => row.map((cell, j) => cell + b[i]![j]!)))
}

export const multiplyMatrices = (a: Matrix, b: Matrix): Matrix => {
  checkMatrix(a, 'A')
  checkMatrix(b, 'B')
  if (a[0]!.length !== b.length)
    throw new ToolError('To multiply, the columns of A must equal the rows of B.', 'matrix-size')
  return tidy(a.map((row) => b[0]!.map((_, j) => row.reduce((sum, cell, k) => sum + cell * b[k]![j]!, 0))))
}

export const transpose = (a: Matrix): Matrix => {
  checkMatrix(a, 'A')
  return a[0]!.map((_, j) => a.map((row) => row[j]!))
}

/** Determinant by elimination with partial pivoting. */
export const determinant = (a: Matrix): number => {
  requireSquare(a, 'A')
  const rows = a.map((row) => [...row])
  let result = 1
  for (let column = 0; column < rows.length; column++) {
    let pivot = column
    for (let row = column + 1; row < rows.length; row++)
      if (Math.abs(rows[row]![column]!) > Math.abs(rows[pivot]![column]!)) pivot = row
    if (Math.abs(rows[pivot]![column]!) < 1e-12) return 0
    if (pivot !== column) {
      ;[rows[pivot], rows[column]] = [rows[column]!, rows[pivot]!]
      result = -result
    }
    result *= rows[column]![column]!
    for (let row = column + 1; row < rows.length; row++) {
      const factor = rows[row]![column]! / rows[column]![column]!
      for (let k = column; k < rows.length; k++) rows[row]![k]! -= factor * rows[column]![k]!
    }
  }
  return roundSignificant(result, 12) + 0
}

/** Inverse by Gauss-Jordan elimination. Throws a `ToolError` for a matrix with no inverse. */
export const inverse = (a: Matrix): Matrix => {
  requireSquare(a, 'A')
  const size = a.length
  const rows = a.map((row, i) => [...row, ...Array.from({ length: size }, (_, j) => (i === j ? 1 : 0))])
  for (let column = 0; column < size; column++) {
    let pivot = column
    for (let row = column + 1; row < size; row++)
      if (Math.abs(rows[row]![column]!) > Math.abs(rows[pivot]![column]!)) pivot = row
    if (Math.abs(rows[pivot]![column]!) < 1e-12)
      throw new ToolError('This matrix has no inverse because its determinant is 0.', 'matrix-singular')
    ;[rows[column], rows[pivot]] = [rows[pivot]!, rows[column]!]
    const divisor = rows[column]![column]!
    rows[column] = rows[column]!.map((cell) => cell / divisor)
    for (let row = 0; row < size; row++) {
      if (row === column) continue
      const factor = rows[row]![column]!
      rows[row] = rows[row]!.map((cell, k) => cell - factor * rows[column]![k]!)
    }
  }
  return tidy(rows.map((row) => row.slice(size)))
}
