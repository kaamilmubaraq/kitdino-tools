import { ToolError } from '../../shared/errors'
import {
  type ApiRequest,
  classifyBody,
  emptyRequest,
  exportPostmanCollection,
  exportPostmanEnvironment,
  findVariables,
  generateCode,
  headersMayBeHidden,
  importPostmanCollection,
  importPostmanEnvironment,
  isLocalHost,
  paramsFromUrl,
  parseCurl,
  parseQuery,
  prepareRequest,
  responseFileName,
  sendWarnings,
  statusLine,
  statusTone,
  substitute,
  toCurl,
  variableMap,
  withQuery,
  withScheme,
} from './index'

const request = (patch: Partial<ApiRequest>): ApiRequest => ({ ...emptyRequest(), ...patch })
const on = (key: string, value: string) => ({ key, value, enabled: true })
const bytes = (text: string) => new TextEncoder().encode(text)

describe('query table', () => {
  it('parses and rebuilds the query, keeping variables', () => {
    const url = 'https://api.test/users?page=2&q=hello%20world&token={{token}}#top'
    expect(parseQuery(url)).toEqual([on('page', '2'), on('q', 'hello world'), on('token', '{{token}}')])
    expect(withQuery(url, [on('page', '3'), on('q', 'a&b'), on('token', '{{token}}')])).toBe(
      'https://api.test/users?page=3&q=a%26b&token={{token}}#top',
    )
  })

  it('keeps disabled rows that the URL no longer shows, and handles keys without values', () => {
    const previous = [{ key: 'debug', value: '1', enabled: false }]
    expect(paramsFromUrl('/x?flag&a=', previous)).toEqual([on('flag', ''), on('a', ''), previous[0]])
    expect(withQuery('/x?old=1', [on('flag', ''), { key: 'off', value: '1', enabled: false }])).toBe(
      '/x?flag',
    )
  })

  it('leaves a broken escape as typed', () => {
    expect(parseQuery('/x?discount=100%')).toEqual([on('discount', '100%')])
    expect(parseQuery('no query')).toEqual([])
  })
})

describe('variables', () => {
  const values = variableMap([
    on('host', 'api.test'),
    { key: 'off', value: 'x', enabled: false },
    on('id', '7'),
  ])

  it('fills in variables and lists missing ones', () => {
    expect(substitute('https://{{host}}/users/{{ id }}/{{off}}', values)).toEqual({
      text: 'https://api.test/users/7/{{off}}',
      missing: ['off'],
    })
    expect(findVariables('{{a}} {{b}} {{a}}')).toEqual(['a', 'b'])
  })

  it('fills dynamic values', () => {
    const now = new Date('2026-12-04T10:00:00Z')
    expect(substitute('{{$timestamp}}', values, now).text).toBe('1796378400')
    expect(substitute('{{$guid}}', values).text).toMatch(/^[0-9a-f-]{36}$/)
  })

  it('does not treat stray braces as variables', () => {
    expect(substitute('{ "a": {"b": 1} } {{}}', values)).toEqual({
      text: '{ "a": {"b": 1} } {{}}',
      missing: [],
    })
  })
})

describe('prepareRequest', () => {
  it('applies variables, auth and the body content type', () => {
    const prepared = prepareRequest(
      request({
        method: 'post',
        url: '{{base}}/items',
        headers: [on('X-Trace', '{{trace}}'), { key: 'X-Off', value: '1', enabled: false }],
        body: { type: 'raw', language: 'json', text: '{"name":"{{name}}"}' },
        auth: { type: 'basic', username: 'zoë', password: 'p:w' },
      }),
      { variables: [on('base', 'https://api.test'), on('trace', 't1'), on('name', 'Kit')] },
    )
    expect(prepared.method).toBe('POST')
    expect(prepared.url).toBe('https://api.test/items')
    expect(prepared.headers).toEqual([
      ['X-Trace', 't1'],
      ['Authorization', `Basic ${Buffer.from('zoë:p:w').toString('base64')}`],
      ['Content-Type', 'application/json'],
    ])
    expect(prepared.body).toEqual({ kind: 'text', text: '{"name":"Kit"}' })
  })

  it('adds a scheme, puts an API key in the query and encodes url-encoded fields', () => {
    const prepared = prepareRequest(
      request({
        url: 'localhost:3000/a?x=1',
        auth: { type: 'api-key', key: 'api_key', value: 'a b', placement: 'query' },
        body: { type: 'urlencoded', fields: [on('q', 'a b&c'), on('', 'ignored')] },
      }),
    )
    expect(prepared.url).toBe('http://localhost:3000/a?x=1&api_key=a%20b')
    expect(prepared.body).toEqual({ kind: 'text', text: 'q=a+b%26c' })
    expect(withScheme('api.test')).toBe('https://api.test')
  })

  it('drops a hand-written multipart Content-Type so the browser can add the boundary', () => {
    const file = new Blob(['hi'], { type: 'text/plain' })
    const prepared = prepareRequest(
      request({
        method: 'POST',
        url: 'https://api.test/upload',
        headers: [on('Content-Type', 'multipart/form-data')],
        body: {
          type: 'form-data',
          fields: [
            { ...on('note', 'hi'), kind: 'text' },
            { ...on('doc', ''), kind: 'file', file, fileName: 'a.txt' },
          ],
        },
      }),
    )
    expect(prepared.headers).toEqual([])
    expect(prepared.body).toEqual({
      kind: 'form',
      fields: [
        { name: 'note', value: 'hi' },
        { name: 'doc', file, fileName: 'a.txt', contentType: 'text/plain' },
      ],
    })
  })

  it('rejects bad input with a message that says what to fix', () => {
    const fails = (patch: Partial<ApiRequest>, code: string, options = {}) => {
      try {
        prepareRequest(request(patch), options)
        throw new Error('expected a ToolError')
      } catch (error) {
        expect(error).toBeInstanceOf(ToolError)
        expect((error as ToolError).code).toBe(code)
      }
    }
    fails({ url: ' ' }, 'empty-url')
    fails({ url: 'https://exa mple.com' }, 'invalid-url')
    fails({ url: 'ftp://files.test' }, 'unsupported-scheme')
    fails({ url: 'https://{{host}}/x' }, 'missing-variable')
    fails({ url: 'https://a.test', headers: [on('Bad Header', '1')] }, 'invalid-header')
    fails({ url: 'https://a.test', body: { type: 'raw', language: 'json', text: '{"a":}' } }, 'invalid-json')
    expect(
      prepareRequest(request({ url: 'https://a.test', body: { type: 'raw', language: 'json', text: '{' } }), {
        checkJson: false,
      }).body,
    ).toEqual({ kind: 'text', text: '{' })
  })
})

describe('sendWarnings', () => {
  const page = 'https://kitdino.com/dev/api-tester'
  const prepared = (url: string, headers: [string, string][] = [], method = 'GET') =>
    prepareRequest(request({ url, method, headers: headers.map(([k, v]) => on(k, v)) }))

  it('warns about mixed content, local addresses and forbidden headers in the browser', () => {
    expect(sendWarnings(prepared('http://api.test'), 'browser', page).map((w) => w.code)).toEqual([
      'mixed-content',
    ])
    expect(sendWarnings(prepared('http://localhost:8080'), 'browser', page).map((w) => w.code)).toEqual([
      'local-network',
    ])
    expect(
      sendWarnings(
        prepared('https://a.test', [
          ['Cookie', 'a=1'],
          ['Sec-Fetch-Mode', 'x'],
        ]),
        'browser',
        page,
      ),
    ).toEqual([{ code: 'forbidden-headers', blocking: false, names: ['Cookie', 'Sec-Fetch-Mode'] }])
  })

  it('has nothing to say in the app, or for a plain https request', () => {
    expect(sendWarnings(prepared('http://192.168.1.4', [['Host', 'x']]), 'app', page)).toEqual([])
    expect(sendWarnings(prepared('https://a.test'), 'browser', page)).toEqual([])
  })

  it('blocks a body on GET in the browser and recognises private hosts', () => {
    const withBody = prepareRequest(
      request({ url: 'https://a.test', body: { type: 'raw', language: 'text', text: 'x' } }),
    )
    expect(sendWarnings(withBody, 'browser', page)).toEqual([{ code: 'body-not-allowed', blocking: true }])
    expect(['10.0.0.1', '172.20.1.1', '[::1]', 'printer.local'].every(isLocalHost)).toBe(true)
    expect(['172.32.0.1', '8.8.8.8', 'example.com', '999.1.1.1'].some(isLocalHost)).toBe(false)
  })
})

describe('parseCurl', () => {
  it('reads a Chrome-style command', async () => {
    const { request: imported, ignored } = await parseCurl(
      `curl 'https://api.test/items?limit=5' \\
  -H 'accept: application/json' \\
  -H $'x-note: it\\'s' \\
  --data-raw '{"name":"Kit"}' \\
  --compressed --proxy http://p:1`,
    )
    expect(imported.method).toBe('POST')
    expect(imported.url).toBe('https://api.test/items?limit=5')
    expect(imported.params).toEqual([on('limit', '5')])
    expect(imported.headers).toEqual([on('accept', 'application/json'), on('x-note', "it's")])
    expect(imported.body).toEqual({ type: 'raw', language: 'json', text: '{"name":"Kit"}' })
    expect(ignored).toEqual(['--proxy'])
  })

  it('reads forms, basic auth, combined flags, -G and Windows line breaks', async () => {
    const form = await parseCurl(
      'curl -sSL -u ana:secret -F "file=@C:\\\\docs\\\\cv.pdf" -F note=hi https://u.test',
    )
    expect(form.request.method).toBe('POST')
    expect(form.request.auth).toEqual({ type: 'basic', username: 'ana', password: 'secret' })
    expect(form.request.body).toEqual({
      type: 'form-data',
      fields: [
        { key: 'file', value: '', enabled: true, kind: 'file', fileName: 'cv.pdf' },
        { key: 'note', value: 'hi', enabled: true, kind: 'text' },
      ],
    })
    const get = await parseCurl('curl -G https://s.test ^\n -d q=kit -XGET')
    expect(get.request.method).toBe('GET')
    expect(get.request.url).toBe('https://s.test?q=kit')
    const urlencoded = await parseCurl("curl https://f.test -d 'a=1&b=two%20words'")
    expect(urlencoded.request.body).toEqual({
      type: 'urlencoded',
      fields: [on('a', '1'), on('b', 'two words')],
    })
  })

  it('rejects text that is not a curl command', async () => {
    await expect(parseCurl('wget https://a.test')).rejects.toMatchObject({ code: 'not-curl' })
    await expect(parseCurl('curl -H "a: b"')).rejects.toMatchObject({ code: 'curl-no-url' })
    await expect(parseCurl('curl https://a.test -X')).rejects.toMatchObject({ code: 'curl-missing-value' })
  })
})

describe('code snippets', () => {
  const prepared = prepareRequest(
    request({
      method: 'PUT',
      url: 'https://api.test/items/1?draft=true',
      headers: [on('X-Id', '7')],
      body: { type: 'raw', language: 'json', text: '{"a":1}' },
      auth: { type: 'bearer', token: 'abc' },
    }),
  )

  it('round-trips through cURL', async () => {
    const curl = await toCurl(prepared)
    const back = prepareRequest((await parseCurl(curl)).request)
    expect(back.method).toBe('PUT')
    expect(back.url).toBe(prepared.url)
    expect(back.body).toEqual(prepared.body)
    expect(new Map(back.headers.map(([k, v]) => [k.toLowerCase(), v]))).toEqual(
      new Map(prepared.headers.map(([k, v]) => [k.toLowerCase(), v])),
    )
  })

  it('writes other languages and escapes quotes in form values', async () => {
    expect(await generateCode(prepared, 'python')).toContain('requests.put')
    const form = prepareRequest(
      request({
        method: 'POST',
        url: 'https://api.test',
        body: { type: 'form-data', fields: [{ ...on('note', "it's"), kind: 'text' }] },
      }),
    )
    expect(await generateCode(form, 'fetch')).toContain("form.append('note', 'it\\'s')")
  })

  it('rejects an unknown language', async () => {
    await expect(generateCode(prepared, 'cobol' as never)).rejects.toMatchObject({ code: 'unknown-target' })
  })
})

describe('Postman files', () => {
  const collection = {
    info: { name: 'Shop', schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json' },
    auth: { type: 'bearer', bearer: [{ key: 'token', value: '{{token}}' }] },
    variable: [{ key: 'base', value: 'https://shop.test' }],
    item: [
      {
        name: 'Users',
        item: [
          {
            name: 'List users',
            request: { method: 'GET', url: { raw: '{{base}}/users?page=1', host: ['{{base}}'] } },
          },
          {
            name: 'Create',
            request: {
              method: 'POST',
              url: '{{base}}/users',
              auth: { type: 'noauth' },
              header: [{ key: 'X-Off', value: '1', disabled: true }],
              body: { mode: 'raw', raw: '{"a":1}', options: { raw: { language: 'json' } } },
            },
          },
        ],
      },
      { name: 'Ping', request: 'https://shop.test/ping' },
    ],
  }

  it('imports folders, inherited auth, bodies and variables', () => {
    const imported = importPostmanCollection(collection)
    expect(imported.name).toBe('Shop')
    expect(imported.variables).toEqual([on('base', 'https://shop.test')])
    expect(imported.entries.map((entry) => [entry.folder, entry.name])).toEqual([
      ['Users', 'List users'],
      ['Users', 'Create'],
      ['', 'Ping'],
    ])
    expect(imported.entries[0]?.request.auth).toEqual({ type: 'bearer', token: '{{token}}' })
    expect(imported.entries[0]?.request.params).toEqual([on('page', '1')])
    expect(imported.entries[1]?.request.auth).toEqual({ type: 'none' })
    expect(imported.entries[1]?.request.headers).toEqual([{ key: 'X-Off', value: '1', enabled: false }])
    expect(imported.entries[1]?.request.body).toEqual({ type: 'raw', language: 'json', text: '{"a":1}' })
  })

  it('exports v2.1 that imports back the same', () => {
    const imported = importPostmanCollection(collection)
    const again = importPostmanCollection(exportPostmanCollection(imported))
    expect(again.entries.map((entry) => entry.folder)).toEqual(['Users', 'Users', ''])
    expect(again.entries[1]?.request).toEqual(imported.entries[1]?.request)
    const env = importPostmanEnvironment(exportPostmanEnvironment('Dev', [on('token', 't')]))
    expect(env).toEqual({ name: 'Dev', variables: [on('token', 't')] })
  })

  it('rejects files that are not Postman exports', () => {
    expect(() => importPostmanCollection({ info: { schema: 'v1' } })).toThrow(ToolError)
    expect(() => importPostmanCollection('nope')).toThrow(/Collection v2.1/)
    expect(() => importPostmanEnvironment({ name: 'x' })).toThrow(ToolError)
  })
})

describe('responses', () => {
  it('reads status lines and tones', () => {
    expect(statusLine(404)).toBe('404 Not Found')
    expect(statusLine(200, 'Fine')).toBe('200 Fine')
    expect(statusLine(299)).toBe('299')
    expect([101, 204, 302, 418, 503].map(statusTone)).toEqual([
      'info',
      'success',
      'redirect',
      'client-error',
      'server-error',
    ])
  })

  it('classifies bodies by type and by content', () => {
    expect(classifyBody('application/problem+json; charset=utf-8', bytes('{}'))).toBe('json')
    expect(classifyBody('image/svg+xml', bytes('<svg/>'))).toBe('image')
    expect(classifyBody('', bytes(' [1,2]'))).toBe('json')
    expect(classifyBody('text/plain', bytes('<!DOCTYPE html><p>'))).toBe('html')
    expect(classifyBody('application/octet-stream', new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0]))).toBe(
      'binary',
    )
    expect(classifyBody('application/octet-stream', bytes('plain words, café'))).toBe('text')
    // A multi-byte character cut off at the end of the sample is still text.
    expect(classifyBody('', bytes('é').subarray(0, 1))).toBe('text')
  })

  it('names downloads and spots headers the browser may hide', () => {
    expect(responseFileName('https://a.test/files/report.pdf?x=1', 'application/pdf')).toBe('report.pdf')
    expect(responseFileName('https://a.test/users', 'application/json; charset=utf-8')).toBe('users.json')
    expect(responseFileName('not a url', 'weird/type')).toBe('response.bin')
    const page = 'https://kitdino.com/dev/api-tester'
    expect(headersMayBeHidden([], 'https://api.test/x', page)).toBe(true)
    expect(headersMayBeHidden([['Access-Control-Expose-Headers', '*']], 'https://api.test/x', page)).toBe(
      false,
    )
    expect(headersMayBeHidden([], 'https://kitdino.com/x', page)).toBe(false)
  })
})
