export type { CsvToJsonOptions, CsvToJsonResult, JsonToCsvOptions } from './convert'
export { csvToJson, jsonToCsv, jsonToYaml, yamlToJson } from './convert'
export type { FormatJsonOptions } from './format'
export { formatJson, minifyJson, parseJson } from './format'
export type { JsonNode, JsonSyntaxIssue } from './parse'
export { findJsonError, locate, parseJsonTree } from './parse'
export type { JsonToTypeScriptOptions } from './typescript'
export { jsonToTypeScript } from './typescript'

import { findJsonError, type JsonSyntaxIssue } from './parse'

export type JsonValidation = { valid: true } | { valid: false; error: JsonSyntaxIssue }

/** Checks JSON text and reports the first mistake with its line and column. */
export function validateJson(text: string): JsonValidation {
  const error = findJsonError(text)
  return error ? { valid: false, error } : { valid: true }
}
