/** Number helpers shared by the calculators. */

/** Rounds to `places` decimals without floating point noise (1.005 becomes 1.01). */
export const roundTo = (value: number, places = 2): number => {
  const factor = 10 ** places
  return Math.round((value + Number.EPSILON * Math.sign(value)) * factor) / factor
}

/** Rounds to `digits` significant digits, to hide noise such as 0.30000000000000004. */
export const roundSignificant = (value: number, digits = 12): number =>
  value === 0 ? 0 : !Number.isFinite(value) ? value : Number(value.toPrecision(digits))
