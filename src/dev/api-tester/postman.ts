/**
 * Postman Collection v2.0/v2.1 and Postman environment files, read and written as plain JSON following the published
 * schema (https://schema.postman.com/collection/json/v2.1.0/draft-07/docs/index.html). Scripts, examples and auth
 * types other than Bearer, Basic and API key are left out.
 */
import { ToolError } from '../../shared/errors'
import { paramsFromUrl } from './query'
import {
  type ApiRequest,
  emptyRequest,
  type FormField,
  type KeyValue,
  type RawLanguage,
  type RequestAuth,
} from './types'

export interface CollectionEntry {
  name: string
  /** Folder path inside the collection, as "Users / Admin". Empty at the top level. */
  folder: string
  request: ApiRequest
}

export interface ImportedCollection {
  name: string
  entries: CollectionEntry[]
  variables: KeyValue[]
}

const SCHEMA_21 = 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'

type Json = Record<string, unknown>
const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown): string =>
  typeof value === 'string' ? value : value === undefined || value === null ? '' : String(value)
const list = (value: unknown): Json[] => (Array.isArray(value) ? value.filter(isObject) : [])

const rows = (value: unknown): KeyValue[] =>
  list(value).map((row) => ({ key: text(row.key), value: text(row.value), enabled: row.disabled !== true }))

/** Auth parameters are a list of `{ key, value }` (v2.1) or an object (v2.0). */
const authParam = (block: unknown, key: string): string => {
  if (isObject(block)) return text(block[key])
  return text(list(block).find((row) => row.key === key)?.value)
}

function readAuth(auth: unknown): RequestAuth | undefined {
  if (!isObject(auth)) return undefined
  switch (auth.type) {
    case 'noauth':
      return { type: 'none' }
    case 'bearer':
      return { type: 'bearer', token: authParam(auth.bearer, 'token') }
    case 'basic':
      return {
        type: 'basic',
        username: authParam(auth.basic, 'username'),
        password: authParam(auth.basic, 'password'),
      }
    case 'apikey':
      return {
        type: 'api-key',
        key: authParam(auth.apikey, 'key'),
        value: authParam(auth.apikey, 'value'),
        placement: authParam(auth.apikey, 'in') === 'query' ? 'query' : 'header',
      }
    default:
      return { type: 'none' }
  }
}

function readUrl(url: unknown): string {
  if (typeof url === 'string') return url
  if (!isObject(url)) return ''
  if (typeof url.raw === 'string') return url.raw
  const host = Array.isArray(url.host) ? url.host.map(text).join('.') : text(url.host)
  const path = Array.isArray(url.path) ? url.path.map(text).join('/') : text(url.path)
  const query = list(url.query)
    .filter((row) => row.disabled !== true)
    .map((row) => `${text(row.key)}=${text(row.value)}`)
    .join('&')
  return `${url.protocol ? `${text(url.protocol)}://` : ''}${host}${path ? `/${path}` : ''}${query ? `?${query}` : ''}`
}

const LANGUAGES: Record<string, RawLanguage> = {
  json: 'json',
  xml: 'xml',
  html: 'html',
  text: 'text',
  javascript: 'text',
}

function readRequest(source: unknown, inheritedAuth: RequestAuth | undefined): ApiRequest {
  const request = emptyRequest()
  if (typeof source === 'string') {
    request.url = source
  } else if (isObject(source)) {
    request.method = text(source.method).toUpperCase() || 'GET'
    request.url = readUrl(source.url)
    request.headers = rows(source.header)
    const body = isObject(source.body) ? source.body : undefined
    if (body?.mode === 'raw') {
      const options = isObject(body.options) && isObject(body.options.raw) ? body.options.raw : {}
      request.body = {
        type: 'raw',
        language: LANGUAGES[text(options.language)] ?? 'text',
        text: text(body.raw),
      }
    } else if (body?.mode === 'urlencoded') {
      request.body = { type: 'urlencoded', fields: rows(body.urlencoded) }
    } else if (body?.mode === 'formdata') {
      request.body = {
        type: 'form-data',
        fields: list(body.formdata).map((row): FormField => {
          const enabled = row.disabled !== true
          if (row.type === 'file') {
            const src = Array.isArray(row.src) ? text(row.src[0]) : text(row.src)
            return {
              key: text(row.key),
              value: '',
              enabled,
              kind: 'file',
              fileName: src.split(/[\\/]/).pop() || 'file',
            }
          }
          return { key: text(row.key), value: text(row.value), enabled, kind: 'text' }
        }),
      }
    } else if (body?.mode === 'file') {
      const src = isObject(body.file) ? text(body.file.src) : ''
      request.body = { type: 'binary', fileName: src.split(/[\\/]/).pop() || 'file' }
    } else if (body?.mode === 'graphql' && isObject(body.graphql)) {
      let variables: unknown = {}
      try {
        variables = JSON.parse(text(body.graphql.variables) || '{}')
      } catch {
        variables = {}
      }
      request.body = {
        type: 'raw',
        language: 'json',
        text: JSON.stringify({ query: text(body.graphql.query), variables }, null, 2),
      }
    }
    request.auth = readAuth(source.auth) ?? inheritedAuth ?? { type: 'none' }
  }
  request.params = paramsFromUrl(request.url, [])
  return request
}

/** Reads a Postman Collection (v2.0 or v2.1) export. Folders become a path such as "Users / Admin". */
export function importPostmanCollection(json: unknown): ImportedCollection {
  const info = isObject(json) && isObject(json.info) ? json.info : undefined
  if (!info || !/v2\.[01]\.\d/.test(text(info.schema)))
    throw new ToolError(
      'This file is not a Postman collection in format v2.0 or v2.1. In Postman, export the collection as "Collection v2.1".',
      'not-a-collection',
    )
  const entries: CollectionEntry[] = []
  const walk = (items: unknown, folder: string, auth: RequestAuth | undefined) => {
    for (const item of list(items)) {
      if (Array.isArray(item.item)) {
        const name = text(item.name) || 'Folder'
        walk(item.item, folder ? `${folder} / ${name}` : name, readAuth(item.auth) ?? auth)
      } else if (item.request !== undefined) {
        entries.push({ name: text(item.name) || 'Request', folder, request: readRequest(item.request, auth) })
      }
    }
  }
  const root = json as Json
  walk(root.item, '', readAuth(root.auth))
  return { name: text(info.name) || 'Imported collection', entries, variables: rows(root.variable) }
}

const authBlock = (auth: RequestAuth): Json | undefined => {
  const pairs = (values: Record<string, string>) =>
    Object.entries(values).map(([key, value]) => ({ key, value, type: 'string' }))
  switch (auth.type) {
    case 'none':
      return undefined
    case 'bearer':
      return { type: 'bearer', bearer: pairs({ token: auth.token }) }
    case 'basic':
      return { type: 'basic', basic: pairs({ username: auth.username, password: auth.password }) }
    case 'api-key':
      return { type: 'apikey', apikey: pairs({ key: auth.key, value: auth.value, in: auth.placement }) }
  }
}

const exportRows = (values: readonly KeyValue[]) =>
  values.map((row) => ({ key: row.key, value: row.value, ...(row.enabled ? {} : { disabled: true }) }))

function exportRequest(request: ApiRequest): Json {
  const out: Json = {
    method: request.method,
    header: exportRows(request.headers),
    url: { raw: request.url, query: exportRows(request.params) },
  }
  const auth = authBlock(request.auth)
  if (auth) out.auth = auth
  const { body } = request
  if (body.type === 'raw')
    out.body = { mode: 'raw', raw: body.text, options: { raw: { language: body.language } } }
  else if (body.type === 'urlencoded') out.body = { mode: 'urlencoded', urlencoded: exportRows(body.fields) }
  else if (body.type === 'form-data')
    out.body = {
      mode: 'formdata',
      formdata: body.fields.map((field) =>
        field.kind === 'file'
          ? {
              key: field.key,
              type: 'file',
              src: field.fileName ?? '',
              ...(field.enabled ? {} : { disabled: true }),
            }
          : {
              key: field.key,
              value: field.value,
              type: 'text',
              ...(field.enabled ? {} : { disabled: true }),
            },
      ),
    }
  else if (body.type === 'binary') out.body = { mode: 'file', file: { src: body.fileName ?? '' } }
  return out
}

/** Writes a Postman Collection v2.1. Folder paths become nested folders. Picked files are named, not included. */
export function exportPostmanCollection(collection: ImportedCollection): Json {
  const root: Json[] = []
  const folderItems = (path: string): Json[] => {
    let items = root
    for (const name of path.split(' / ').filter(Boolean)) {
      let folder = items.find((item) => item.name === name && Array.isArray(item.item))
      if (!folder) {
        folder = { name, item: [] }
        items.push(folder)
      }
      items = folder.item as Json[]
    }
    return items
  }
  for (const entry of collection.entries)
    folderItems(entry.folder).push({ name: entry.name, request: exportRequest(entry.request) })
  return {
    info: { name: collection.name, schema: SCHEMA_21 },
    item: root,
    ...(collection.variables.length > 0 ? { variable: exportRows(collection.variables) } : {}),
  }
}

/** Reads a Postman environment export (`{ name, values: [{ key, value, enabled }] }`). */
export function importPostmanEnvironment(json: unknown): { name: string; variables: KeyValue[] } {
  if (!isObject(json) || !Array.isArray(json.values))
    throw new ToolError(
      'This file is not a Postman environment. In Postman, export the environment as JSON.',
      'not-an-environment',
    )
  return {
    name: text(json.name) || 'Imported environment',
    variables: list(json.values).map((row) => ({
      key: text(row.key),
      value: text(row.value),
      enabled: row.enabled !== false,
    })),
  }
}

/** Writes a Postman environment file. */
export const exportPostmanEnvironment = (name: string, variables: readonly KeyValue[]): Json => ({
  name,
  values: variables.map((row) => ({ key: row.key, value: row.value, enabled: row.enabled, type: 'default' })),
  _postman_variable_scope: 'environment',
})
