/** The methods the method picker offers. Imported requests may carry any other token (`PROPFIND`, `PURGE`). */
export const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'] as const

/** One row of a key/value table (query parameters, headers, url-encoded fields, variables). */
export interface KeyValue {
  key: string
  value: string
  enabled: boolean
}

/** One multipart field: text, or a file the person picked (the file itself only lives in memory and IndexedDB). */
export interface FormField extends KeyValue {
  kind: 'text' | 'file'
  file?: Blob
  fileName?: string
}

export type RawLanguage = 'json' | 'text' | 'xml' | 'html'

export type RequestBody =
  | { type: 'none' }
  | { type: 'raw'; language: RawLanguage; text: string }
  | { type: 'form-data'; fields: FormField[] }
  | { type: 'urlencoded'; fields: KeyValue[] }
  | { type: 'binary'; file?: Blob; fileName?: string }

export type RequestAuth =
  | { type: 'none' }
  | { type: 'bearer'; token: string }
  | { type: 'basic'; username: string; password: string }
  | { type: 'api-key'; key: string; value: string; placement: 'header' | 'query' }

/**
 * A request as the person edits it. `url` holds the enabled query parameters; `params` also keeps the disabled
 * ones, so switching a parameter off and on again does not lose it.
 */
export interface ApiRequest {
  method: string
  url: string
  params: KeyValue[]
  headers: KeyValue[]
  body: RequestBody
  auth: RequestAuth
}

/** The body, ready for `fetch`: variables filled in, files attached. */
export type PreparedBody =
  | { kind: 'none' }
  | { kind: 'text'; text: string }
  | { kind: 'form'; fields: PreparedFormField[] }
  | { kind: 'blob'; blob: Blob; fileName?: string }

export type PreparedFormField =
  | { name: string; value: string }
  | { name: string; file: Blob | undefined; fileName: string; contentType?: string }

/** A request ready to send: absolute URL, final headers (auth applied), body. */
export interface PreparedRequest {
  method: string
  url: string
  headers: [name: string, value: string][]
  body: PreparedBody
}

/** A named set of `{{variables}}`. */
export interface Environment {
  id: string
  name: string
  variables: KeyValue[]
}

export const emptyRequest = (): ApiRequest => ({
  method: 'GET',
  url: '',
  params: [],
  headers: [],
  body: { type: 'none' },
  auth: { type: 'none' },
})
