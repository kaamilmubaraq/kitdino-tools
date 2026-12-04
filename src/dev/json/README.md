# json

Format, minify, validate and convert JSON.

| Mode                            | Functions                                                            | Library           |
| ------------------------------- | -------------------------------------------------------------------- | ----------------- |
| `format`, `minify`, `sort-keys` | `formatJson`, `minifyJson`                                           | none              |
| `validate`                      | `validateJson`, `findJsonError` (line, column, plain-English reason) | none              |
| `json-to-csv`, `csv-to-json`    | `jsonToCsv`, `csvToJson`                                             | `papaparse` (MIT) |
| `json-to-yaml`, `yaml-to-json`  | `jsonToYaml`, `yamlToJson`                                           | `yaml` (ISC)      |
| `to-typescript`                 | `jsonToTypeScript`                                                   | none              |

- `parse.ts` is a small strict JSON parser. It gives the same friendly error in every browser
  and keeps numbers and strings exactly as written, so formatting never rounds `12345678901234567890`.
- Heavy libraries are loaded with `import()` only when a conversion runs.
- CSV cells that start with `= + - @` can be prefixed with `'` (`escapeFormulas`) to stop spreadsheet formula injection.
- Limits: duplicate keys are kept by the formatter but only the last one survives in conversions.
