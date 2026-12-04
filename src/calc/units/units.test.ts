import { ToolError } from '../../shared/errors'
import { convertToAll, convertUnit, UNIT_CATEGORIES, UNIT_CATEGORY_IDS, unitsOf } from './index'

describe('convertUnit', () => {
  it.each([
    [1, 'mi', 'km', 1.609344],
    [100, 'cm', 'in', 39.3700787402],
    [5, 'ft', 'm', 1.524],
    [1, 'lb', 'kg', 0.45359237],
    [1, 'kg', 'lb', 2.20462262185],
    [1, 'gal', 'l', 3.785411784],
    [60, 'mph', 'kmh', 96.56064],
    [1, 'gib', 'mib', 1024],
    [1, 'gb', 'mb', 1000],
    [1, 'atm', 'psi', 14.6959487755],
    [1, 'kwh', 'kcal', 860.420650096],
    [180, 'deg', 'rad', 3.14159265359],
    [2, 'h', 'min', 120],
    [1, 'ha', 'ac', 2.47105381467],
  ])('%s %s = %s %s', (value, from, to, expected) => {
    expect(convertUnit(value, from, to)).toBeCloseTo(expected, 8)
  })

  it('converts temperatures with their offsets', () => {
    expect(convertUnit(100, 'c', 'f')).toBe(212)
    expect(convertUnit(32, 'f', 'c')).toBe(0)
    expect(convertUnit(0, 'c', 'k')).toBe(273.15)
    expect(convertUnit(-40, 'c', 'f')).toBe(-40)
    expect(convertUnit(0, 'k', 'c')).toBe(-273.15)
  })

  it('has no floating point noise', () => {
    expect(convertUnit(0.1, 'm', 'cm')).toBe(10)
    expect(convertUnit(0, 'km', 'mi')).toBe(0)
  })

  it('refuses unknown units, mixed categories and non numbers', () => {
    expect(() => convertUnit(1, 'foo', 'm')).toThrow(ToolError)
    expect(() => convertUnit(1, 'm', 'kg')).toThrow(/cannot convert length to weight/iu)
    expect(() => convertUnit(Number.NaN, 'm', 'km')).toThrow(ToolError)
  })

  it('lists a value in every unit of the category', () => {
    const all = convertToAll(1, 'km')
    expect(all).toHaveLength(unitsOf('length').length)
    expect(all.find((entry) => entry.unit.id === 'm')?.value).toBe(1000)
  })

  it('has globally unique unit ids and a positive factor everywhere', () => {
    const ids = UNIT_CATEGORY_IDS.flatMap((category) =>
      UNIT_CATEGORIES[category].units.map((unit) => unit.id),
    )
    expect(new Set(ids).size).toBe(ids.length)
    for (const category of UNIT_CATEGORY_IDS)
      for (const unit of UNIT_CATEGORIES[category].units) expect(unit.factor).toBeGreaterThan(0)
  })
})
