import { ToolError } from '../../shared/errors'
import {
  csvToJson,
  findJsonError,
  formatJson,
  jsonToCsv,
  jsonToTypeScript,
  jsonToYaml,
  minifyJson,
  validateJson,
  yamlToJson,
} from './index'

describe('formatJson / minifyJson', () => {
  it('pretty-prints with the chosen indent', () => {
    expect(formatJson('{"a":[1,2],"b":{}}')).toBe('{\n  "a": [\n    1,\n    2\n  ],\n  "b": {}\n}')
    expect(formatJson('[1]', { indent: 'tab' })).toBe('[\n\t1\n]')
  })

  it('keeps big numbers and escapes exactly as written', () => {
    expect(minifyJson('{ "n": 12345678901234567890, "s": "a\\u00e9\\n", "f": 1.50e+3 }')).toBe(
      '{"n":12345678901234567890,"s":"a\\u00e9\\n","f":1.50e+3}',
    )
  })

  it('sorts keys at every level', () => {
    expect(minifyJson('{"b":1,"a":{"d":1,"c":2}}', { sortKeys: true })).toBe('{"a":{"c":2,"d":1},"b":1}')
  })

  it('accepts a byte-order mark and surrounding whitespace', () => {
    expect(minifyJson('﻿  [1, 2]\n')).toBe('[1,2]')
  })

  it('throws a ToolError naming line and column for bad input', () => {
    expect(() => formatJson('{\n  "a": 1,\n  "b": }')).toThrowError(/Line 3, column 8/)
    expect(() => formatJson('{"a":1,}')).toThrowError(ToolError)
  })
})

describe('validateJson', () => {
  it('accepts valid JSON', () => {
    expect(validateJson('{"ok":[true,false,null,-0.5e2]}')).toEqual({ valid: true })
  })

  it.each([
    ["{'a':1}", 'double quotes'],
    ['{"a":1,}', 'comma is not allowed'],
    ['[1,2,]', 'comma is not allowed'],
    ['{"a":01}', 'leading zeros'],
    ['{"a":"x', 'never closed'],
    ['{"a":1} extra', 'after the end'],
    ['{"a": undefined}', 'undefined'],
    ['// hi\n{}', 'comments'],
    ['', 'no JSON'],
    ['{"a":"line\nbreak"}', 'raw line break'],
  ])('explains %j', (text, reason) => {
    const result = validateJson(text)
    expect(result.valid).toBe(false)
    if (!result.valid) expect(result.error.message).toContain(reason)
  })

  it('reports where the mistake is', () => {
    expect(findJsonError('[\n  1,\n  x\n]')).toMatchObject({ line: 3, column: 3 })
  })

  it('refuses absurd nesting without crashing', () => {
    expect(validateJson('['.repeat(5000)).valid).toBe(false)
  })
})

describe('JSON and CSV', () => {
  it('converts an array of objects, flattening nested values', async () => {
    const csv = await jsonToCsv(
      '[{"id":1,"user":{"name":"Ada"},"tags":["x","y"]},{"id":2,"extra":"e, with comma"}]',
    )
    expect(csv).toBe('id,user.name,tags.0,tags.1,extra\n1,Ada,x,y,\n2,,,,"e, with comma"')
  })

  it('keeps nested values as JSON text on request', async () => {
    const csv = await jsonToCsv('[{"a":{"b":1}}]', { nested: 'json' })
    expect(csv).toBe('a\n"{""b"":1}"')
  })

  it('protects against spreadsheet formulas when asked', async () => {
    expect(await jsonToCsv('[{"a":"=1+1"}]', { escapeFormulas: true })).toBe('a\n"\'=1+1"')
  })

  it('rejects an empty list', async () => {
    await expect(jsonToCsv('[]')).rejects.toThrowError(ToolError)
  })

  it('reads CSV into typed rows, detecting the delimiter', async () => {
    const result = await csvToJson('name;age;ok\nAda;36;true\nBob;;false\n')
    expect(result.delimiter).toBe(';')
    expect(JSON.parse(result.json)).toEqual([
      { name: 'Ada', age: 36, ok: true },
      { name: 'Bob', age: null, ok: false },
    ])
  })

  it('can leave values as text and skip the header', async () => {
    const result = await csvToJson('1,2\n3,4', { header: false, typed: false })
    expect(JSON.parse(result.json)).toEqual([
      ['1', '2'],
      ['3', '4'],
    ])
  })

  it('warns about ragged rows and rejects empty input', async () => {
    const result = await csvToJson('a,b\n1,2,3\n')
    expect(result.warnings.length).toBeGreaterThan(0)
    await expect(csvToJson('  ')).rejects.toThrowError(ToolError)
  })
})

describe('JSON and YAML', () => {
  it('converts both ways', async () => {
    const yaml = await jsonToYaml('{"name":"kit","list":[1,2],"nested":{"ok":true}}')
    expect(yaml).toBe('name: kit\nlist:\n  - 1\n  - 2\nnested:\n  ok: true\n')
    expect(JSON.parse(await yamlToJson(yaml))).toEqual({ name: 'kit', list: [1, 2], nested: { ok: true } })
  })

  it('turns several YAML documents into a list', async () => {
    expect(JSON.parse(await yamlToJson('a: 1\n---\nb: 2\n'))).toEqual([{ a: 1 }, { b: 2 }])
  })

  it('reports the line of a YAML mistake', async () => {
    await expect(yamlToJson('a: 1\nb: [1, 2\n')).rejects.toThrowError(/Line \d+/)
    await expect(yamlToJson('')).rejects.toThrowError(ToolError)
  })
})

describe('jsonToTypeScript', () => {
  it('infers types and optional keys across array items', () => {
    const types = jsonToTypeScript(
      '{"users":[{"id":1,"name":"A","tags":["x"]},{"id":2,"email":null}],"total":2}',
      { rootName: 'Response' },
    )
    expect(types).toBe(
      [
        'export interface Response {',
        '  users: {',
        '    id: number',
        '    name?: string',
        '    tags?: string[]',
        '    email?: null',
        '  }[]',
        '  total: number',
        '}',
        '',
      ].join('\n'),
    )
  })

  it('handles non-object roots, unions and odd key names', () => {
    expect(jsonToTypeScript('[1,"a",null]')).toBe('export type Root = (number | string | null)[]\n')
    expect(jsonToTypeScript('{"a-b":[]}', { style: 'type' })).toBe(
      'export type Root = {\n  "a-b": unknown[]\n}\n',
    )
  })

  it('rejects bad JSON', () => {
    expect(() => jsonToTypeScript('{')).toThrowError(ToolError)
  })
})
