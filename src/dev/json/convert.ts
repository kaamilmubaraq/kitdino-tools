import { ToolError } from '../../shared/errors'
import { formatJson, parseJson } from './format'

type Row = Record<string, unknown>

const isPlainObject = (value: unknown): value is Row =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Turns `{a: {b: 1}, c: [2]}` into `{'a.b': 1, 'c.0': 2}`. */
function flattenRow(value: unknown, prefix = '', output: Row = {}): Row {
  if (isPlainObject(value) && Object.keys(value).length > 0) {
    for (const [key, child] of Object.entries(value))
      flattenRow(child, prefix ? `${prefix}.${key}` : key, output)
  } else if (Array.isArray(value) && value.length > 0) {
    value.forEach((child, index) => {
      flattenRow(child, prefix ? `${prefix}.${index}` : String(index), output)
    })
  } else {
    output[prefix || 'value'] = value
  }
  return output
}

export interface JsonToCsvOptions {
  /** Default `,`. */
  delimiter?: string
  /** How to treat objects and arrays inside a row: spread into `a.b` columns, or keep as JSON text. Default `flatten`. */
  nested?: 'flatten' | 'json'
  /** Write the column names first. Default true. */
  header?: boolean
  /** Prefix cells that start with `= + - @` with `'`, so spreadsheets do not run them as formulas. Default false. */
  escapeFormulas?: boolean
}

/** Converts a JSON array of objects (or one object) to CSV text. */
export async function jsonToCsv(jsonText: string, options: JsonToCsvOptions = {}): Promise<string> {
  const { delimiter = ',', nested = 'flatten', header = true, escapeFormulas = false } = options
  const parsed = parseJson(jsonText)
  const items = Array.isArray(parsed) ? parsed : [parsed]
  if (items.length === 0)
    throw new ToolError('The list is empty, so there is nothing to put in a CSV.', 'json-csv-empty')
  const rows = items.map((item): Row => {
    if (nested === 'flatten') return flattenRow(item)
    if (!isPlainObject(item)) return { value: item }
    return Object.fromEntries(
      Object.entries(item).map(([key, cell]) => [
        key,
        typeof cell === 'object' && cell !== null ? JSON.stringify(cell) : cell,
      ]),
    )
  })
  const fields = [...new Set(rows.flatMap((row) => Object.keys(row)))]
  const { default: Papa } = await import('papaparse')
  return Papa.unparse(
    { fields, data: rows.map((row) => fields.map((field) => row[field] ?? '')) },
    { delimiter, header, escapeFormulae: escapeFormulas, newline: '\n' },
  )
}

export interface CsvToJsonOptions {
  /** The first row holds column names. Default true. */
  header?: boolean
  /** Delimiter, or leave out to detect it (comma, semicolon, tab, pipe). */
  delimiter?: string
  /** Turn `42`, `3.5`, `true` and `false` into numbers and booleans. Default true. */
  typed?: boolean
  /** Spaces per level in the JSON text. Default 2. */
  indent?: number | 'tab'
}

export interface CsvToJsonResult {
  /** The rows as pretty JSON text. */
  json: string
  rowCount: number
  /** The delimiter that was used. */
  delimiter: string
  /** Rows that had too many or too few cells, with their line numbers. */
  warnings: string[]
}

/** Converts CSV text to a JSON array. */
export async function csvToJson(csv: string, options: CsvToJsonOptions = {}): Promise<CsvToJsonResult> {
  const { header = true, delimiter, typed = true, indent = 2 } = options
  if (csv.trim() === '') throw new ToolError('There is no CSV here yet. Paste or type some.', 'csv-empty')
  const { default: Papa } = await import('papaparse')
  const result = Papa.parse<unknown>(csv, {
    header,
    dynamicTyping: typed,
    skipEmptyLines: 'greedy',
    ...(delimiter ? { delimiter } : {}),
  })
  const warnings = result.errors
    .filter((error) => error.code !== 'UndetectableDelimiter')
    .map((error) =>
      error.row === undefined ? error.message : `Row ${error.row + (header ? 2 : 1)}: ${error.message}`,
    )
  if (result.errors.some((error) => error.type === 'Quotes')) {
    throw new ToolError('A quoted cell in this CSV is never closed. Check the quotes (").', 'csv-quotes')
  }
  return {
    json: formatJson(JSON.stringify(result.data), { indent }),
    rowCount: result.data.length,
    delimiter: result.meta.delimiter,
    warnings,
  }
}

/** Converts JSON text to YAML. */
export async function jsonToYaml(jsonText: string, options: { indent?: number } = {}): Promise<string> {
  const { stringify } = await import('yaml')
  return stringify(parseJson(jsonText), { indent: options.indent ?? 2, lineWidth: 0 })
}

/** Converts YAML text (one or several `---` documents) to formatted JSON text. */
export async function yamlToJson(
  yamlText: string,
  options: { indent?: number | 'tab' } = {},
): Promise<string> {
  if (yamlText.trim() === '')
    throw new ToolError('There is no YAML here yet. Paste or type some.', 'yaml-empty')
  const { parseAllDocuments } = await import('yaml')
  const documents = parseAllDocuments(yamlText)
  for (const document of documents) {
    const problem = document.errors[0]
    if (problem) {
      const where = problem.linePos?.[0]
      throw new ToolError(
        `${where ? `Line ${where.line}, column ${where.col}: ` : ''}${problem.message.split('\n')[0]}`,
        'yaml-syntax',
        { cause: problem },
      )
    }
  }
  const values = documents.map((document) => document.toJS() as unknown)
  const value = values.length === 1 ? values[0] : values
  return formatJson(JSON.stringify(value ?? null), { indent: options.indent ?? 2 })
}
