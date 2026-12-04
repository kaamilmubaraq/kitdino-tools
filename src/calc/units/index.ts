/**
 * Unit converter. Each category lists its units with a factor to one base unit, so any unit
 * converts to any other in the same category. Factors are exact definitions (the international
 * foot is 0.3048 m by agreement) or standard values; US customary volumes are used for cups and gallons.
 */
import { ToolError } from '../../shared/errors'
import { roundSignificant } from '../shared'

export const UNIT_CATEGORY_IDS = [
  'length',
  'mass',
  'temperature',
  'area',
  'volume',
  'speed',
  'data',
  'pressure',
  'energy',
  'time',
  'angle',
  'power',
] as const

export type UnitCategory = (typeof UNIT_CATEGORY_IDS)[number]

export interface UnitDef {
  /** Unique across all categories. */
  id: string
  name: string
  symbol: string
  /** How many base units one of this unit is. Temperature does not use it. */
  factor: number
}

interface CategoryDef {
  name: string
  base: string
  units: readonly UnitDef[]
}

const unit = (id: string, name: string, symbol: string, factor: number): UnitDef => ({
  id,
  name,
  symbol,
  factor,
})

export const UNIT_CATEGORIES: Readonly<Record<UnitCategory, CategoryDef>> = {
  length: {
    name: 'Length',
    base: 'm',
    units: [
      unit('nm', 'Nanometre', 'nm', 1e-9),
      unit('um', 'Micrometre', 'µm', 1e-6),
      unit('mm', 'Millimetre', 'mm', 1e-3),
      unit('cm', 'Centimetre', 'cm', 1e-2),
      unit('m', 'Metre', 'm', 1),
      unit('km', 'Kilometre', 'km', 1000),
      unit('in', 'Inch', 'in', 0.0254),
      unit('ft', 'Foot', 'ft', 0.3048),
      unit('yd', 'Yard', 'yd', 0.9144),
      unit('mi', 'Mile', 'mi', 1609.344),
      unit('nmi', 'Nautical mile', 'nmi', 1852),
    ],
  },
  mass: {
    name: 'Weight and mass',
    base: 'kg',
    units: [
      unit('mg', 'Milligram', 'mg', 1e-6),
      unit('g', 'Gram', 'g', 1e-3),
      unit('kg', 'Kilogram', 'kg', 1),
      unit('t', 'Tonne (metric ton)', 't', 1000),
      unit('oz', 'Ounce', 'oz', 0.028349523125),
      unit('lb', 'Pound', 'lb', 0.45359237),
      unit('st', 'Stone', 'st', 6.35029318),
      unit('ton-us', 'US ton (short ton)', 'ton', 907.18474),
    ],
  },
  temperature: {
    name: 'Temperature',
    base: 'K',
    units: [
      unit('c', 'Celsius', '°C', 1),
      unit('f', 'Fahrenheit', '°F', 1),
      unit('k', 'Kelvin', 'K', 1),
      unit('r', 'Rankine', '°R', 1),
    ],
  },
  area: {
    name: 'Area',
    base: 'm²',
    units: [
      unit('mm2', 'Square millimetre', 'mm²', 1e-6),
      unit('cm2', 'Square centimetre', 'cm²', 1e-4),
      unit('m2', 'Square metre', 'm²', 1),
      unit('ha', 'Hectare', 'ha', 10_000),
      unit('km2', 'Square kilometre', 'km²', 1e6),
      unit('in2', 'Square inch', 'in²', 0.00064516),
      unit('ft2', 'Square foot', 'ft²', 0.09290304),
      unit('yd2', 'Square yard', 'yd²', 0.83612736),
      unit('ac', 'Acre', 'ac', 4046.8564224),
      unit('mi2', 'Square mile', 'mi²', 2_589_988.110336),
    ],
  },
  volume: {
    name: 'Volume',
    base: 'L',
    units: [
      unit('ml', 'Millilitre', 'mL', 1e-3),
      unit('l', 'Litre', 'L', 1),
      unit('m3', 'Cubic metre', 'm³', 1000),
      unit('tsp', 'Teaspoon (US)', 'tsp', 0.00492892159375),
      unit('tbsp', 'Tablespoon (US)', 'tbsp', 0.01478676478125),
      unit('floz', 'Fluid ounce (US)', 'fl oz', 0.0295735295625),
      unit('cup', 'Cup (US)', 'cup', 0.2365882365),
      unit('pt', 'Pint (US)', 'pt', 0.473176473),
      unit('qt', 'Quart (US)', 'qt', 0.946352946),
      unit('gal', 'Gallon (US)', 'gal', 3.785411784),
      unit('gal-uk', 'Gallon (UK)', 'imp gal', 4.54609),
      unit('in3', 'Cubic inch', 'in³', 0.016387064),
      unit('ft3', 'Cubic foot', 'ft³', 28.316846592),
    ],
  },
  speed: {
    name: 'Speed',
    base: 'm/s',
    units: [
      unit('mps', 'Metre per second', 'm/s', 1),
      unit('kmh', 'Kilometre per hour', 'km/h', 1 / 3.6),
      unit('mph', 'Mile per hour', 'mph', 0.44704),
      unit('kn', 'Knot', 'kn', 1852 / 3600),
      unit('fps', 'Foot per second', 'ft/s', 0.3048),
      unit('mach', 'Mach (at sea level, 15 °C)', 'Ma', 340.294),
    ],
  },
  data: {
    name: 'Data size',
    base: 'byte',
    units: [
      unit('bit', 'Bit', 'bit', 1 / 8),
      unit('byte', 'Byte', 'B', 1),
      unit('kb', 'Kilobyte (1000 B)', 'kB', 1e3),
      unit('mb', 'Megabyte', 'MB', 1e6),
      unit('gb', 'Gigabyte', 'GB', 1e9),
      unit('tb', 'Terabyte', 'TB', 1e12),
      unit('pb', 'Petabyte', 'PB', 1e15),
      unit('kib', 'Kibibyte (1024 B)', 'KiB', 1024),
      unit('mib', 'Mebibyte', 'MiB', 1024 ** 2),
      unit('gib', 'Gibibyte', 'GiB', 1024 ** 3),
      unit('tib', 'Tebibyte', 'TiB', 1024 ** 4),
    ],
  },
  pressure: {
    name: 'Pressure',
    base: 'Pa',
    units: [
      unit('pa', 'Pascal', 'Pa', 1),
      unit('kpa', 'Kilopascal', 'kPa', 1000),
      unit('bar', 'Bar', 'bar', 1e5),
      unit('mbar', 'Millibar', 'mbar', 100),
      unit('atm', 'Atmosphere', 'atm', 101_325),
      unit('psi', 'Pound per square inch', 'psi', 6894.757293168),
      unit('mmhg', 'Millimetre of mercury', 'mmHg', 133.322387415),
      unit('torr', 'Torr', 'Torr', 101_325 / 760),
    ],
  },
  energy: {
    name: 'Energy',
    base: 'J',
    units: [
      unit('j', 'Joule', 'J', 1),
      unit('kj', 'Kilojoule', 'kJ', 1000),
      unit('cal', 'Calorie (thermochemical)', 'cal', 4.184),
      unit('kcal', 'Kilocalorie (food Calorie)', 'kcal', 4184),
      unit('wh', 'Watt hour', 'Wh', 3600),
      unit('kwh', 'Kilowatt hour', 'kWh', 3.6e6),
      unit('btu', 'British thermal unit', 'BTU', 1055.05585262),
      unit('ftlb', 'Foot pound', 'ft·lb', 1.3558179483314003),
      unit('ev', 'Electronvolt', 'eV', 1.602176634e-19),
    ],
  },
  time: {
    name: 'Time',
    base: 's',
    units: [
      unit('ms', 'Millisecond', 'ms', 1e-3),
      unit('s', 'Second', 's', 1),
      unit('min', 'Minute', 'min', 60),
      unit('h', 'Hour', 'h', 3600),
      unit('d', 'Day', 'd', 86_400),
      unit('wk', 'Week', 'wk', 604_800),
      unit('mo', 'Month (average)', 'mo', 2_629_746),
      unit('yr', 'Year (365.2425 days)', 'yr', 31_556_952),
    ],
  },
  angle: {
    name: 'Angle',
    base: '°',
    units: [
      unit('deg', 'Degree', '°', 1),
      unit('rad', 'Radian', 'rad', 180 / Math.PI),
      unit('grad', 'Gradian', 'grad', 0.9),
      unit('arcmin', 'Arcminute', '′', 1 / 60),
      unit('arcsec', 'Arcsecond', '″', 1 / 3600),
      unit('turn', 'Turn', 'turn', 360),
    ],
  },
  power: {
    name: 'Power',
    base: 'W',
    units: [
      unit('w', 'Watt', 'W', 1),
      unit('kw', 'Kilowatt', 'kW', 1000),
      unit('mw', 'Megawatt', 'MW', 1e6),
      unit('hp', 'Horsepower (mechanical)', 'hp', 745.69987158227),
      unit('ps', 'Metric horsepower', 'PS', 735.49875),
      unit('btuh', 'BTU per hour', 'BTU/h', 0.29307107017),
    ],
  },
}

/** Where each unit id lives, built once on first use. */
let categoryOfUnit: Map<string, UnitCategory> | undefined

const findCategory = (id: string): UnitCategory => {
  if (!categoryOfUnit) {
    categoryOfUnit = new Map()
    for (const category of UNIT_CATEGORY_IDS)
      for (const def of UNIT_CATEGORIES[category].units) categoryOfUnit.set(def.id, category)
  }
  const category = categoryOfUnit.get(id)
  if (!category) throw new ToolError(`We do not know the unit "${id}".`, 'unit-unknown')
  return category
}

/** Temperature goes through Kelvin because the scales have different zero points. */
const toKelvin = (value: number, id: string): number => {
  switch (id) {
    case 'c':
      return value + 273.15
    case 'f':
      return ((value - 32) * 5) / 9 + 273.15
    case 'r':
      return (value * 5) / 9
    default:
      return value
  }
}

const fromKelvin = (kelvin: number, id: string): number => {
  switch (id) {
    case 'c':
      return kelvin - 273.15
    case 'f':
      return ((kelvin - 273.15) * 9) / 5 + 32
    case 'r':
      return (kelvin * 9) / 5
    default:
      return kelvin
  }
}

const factorOf = (category: UnitCategory, id: string): number =>
  UNIT_CATEGORIES[category].units.find((def) => def.id === id)!.factor

/**
 * Converts `value` from one unit id to another, for example `convertUnit(5, 'km', 'mi')`.
 * The result is rounded to 12 significant digits. Throws a `ToolError` for unknown units or mixed categories.
 */
export const convertUnit = (value: number, from: string, to: string): number => {
  if (!Number.isFinite(value)) throw new ToolError('Enter a number to convert.', 'unit-bad-number')
  const category = findCategory(from)
  if (findCategory(to) !== category) {
    throw new ToolError(
      `You cannot convert ${UNIT_CATEGORIES[category].name.toLowerCase()} to ${UNIT_CATEGORIES[findCategory(to)].name.toLowerCase()}.`,
      'unit-mismatch',
    )
  }
  if (category === 'temperature') return roundSignificant(fromKelvin(toKelvin(value, from), to))
  return roundSignificant((value * factorOf(category, from)) / factorOf(category, to))
}

/** The same value in every unit of the category, for a conversion table. */
export const convertToAll = (value: number, from: string): { unit: UnitDef; value: number }[] => {
  const category = findCategory(from)
  return UNIT_CATEGORIES[category].units.map((def) => ({
    unit: def,
    value: convertUnit(value, from, def.id),
  }))
}

/** The units of a category. */
export const unitsOf = (category: UnitCategory): readonly UnitDef[] => UNIT_CATEGORIES[category].units
