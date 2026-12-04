/**
 * Code snippets for a request (cURL, fetch, Python requests, …) through `httpsnippet-lite` (MIT), a browser build of
 * HTTPSnippet. The request becomes a HAR request first, the format HTTPSnippet reads.
 */
import type { HarRequest } from 'httpsnippet-lite'
import { ToolError } from '../../shared/errors'
import type { PreparedRequest } from './types'

export interface CodeTarget {
  id: string
  label: string
  target: string
  client: string
}

/** The snippet languages offered, most asked-for first. */
export const CODE_TARGETS = [
  { id: 'curl', label: 'cURL', target: 'shell', client: 'curl' },
  { id: 'fetch', label: 'JavaScript fetch', target: 'javascript', client: 'fetch' },
  { id: 'axios', label: 'Node.js axios', target: 'node', client: 'axios' },
  { id: 'python', label: 'Python requests', target: 'python', client: 'requests' },
  { id: 'go', label: 'Go', target: 'go', client: 'native' },
  { id: 'php', label: 'PHP cURL', target: 'php', client: 'curl' },
  { id: 'java', label: 'Java OkHttp', target: 'java', client: 'okhttp' },
  { id: 'csharp', label: 'C# HttpClient', target: 'csharp', client: 'httpclient' },
  { id: 'ruby', label: 'Ruby', target: 'ruby', client: 'native' },
  { id: 'swift', label: 'Swift', target: 'swift', client: 'nsurlsession' },
  { id: 'powershell', label: 'PowerShell', target: 'powershell', client: 'restmethod' },
  { id: 'httpie', label: 'HTTPie', target: 'shell', client: 'httpie' },
] as const satisfies readonly CodeTarget[]

export type CodeTargetId = (typeof CODE_TARGETS)[number]['id']

/** The request as a HAR 1.2 request. Picked files are named, not embedded. */
export function toHar(request: PreparedRequest): HarRequest {
  const headers = request.headers.map(([name, value]) => ({ name, value }))
  const contentType =
    request.headers.find(([name]) => name.toLowerCase() === 'content-type')?.[1] ?? 'application/octet-stream'
  const har: HarRequest = {
    method: request.method,
    url: request.url,
    httpVersion: 'HTTP/1.1',
    headers,
    queryString: [],
    cookies: [],
    headersSize: -1,
    bodySize: -1,
  }
  const { body } = request
  if (body.kind === 'text') {
    har.postData = /x-www-form-urlencoded/i.test(contentType)
      ? {
          mimeType: 'application/x-www-form-urlencoded',
          params: [...new URLSearchParams(body.text)].map(([name, value]) => ({ name, value })),
        }
      : { mimeType: contentType, text: body.text }
  } else if (body.kind === 'form') {
    har.postData = {
      mimeType: 'multipart/form-data',
      params: body.fields.map((field) =>
        'value' in field
          ? { name: field.name, value: field.value }
          : {
              name: field.name,
              fileName: field.fileName,
              ...(field.contentType ? { contentType: field.contentType } : {}),
            },
      ),
    }
  } else if (body.kind === 'blob') {
    // curl reads `@name` as "the contents of this file", the closest a snippet can get to an attached file.
    har.postData = { mimeType: contentType, text: `@${body.fileName ?? 'file'}` }
  }
  return har
}

/** JavaScript-family and C# snippets paste form values between quotes without escaping them. */
function escapeFormValues(har: HarRequest, target: string): HarRequest {
  const quote =
    target === 'csharp' ? /(["\\])/g : target === 'javascript' || target === 'node' ? /(['\\])/g : undefined
  if (!quote || !har.postData?.params) return har
  const escapeQuotes = (text: string | undefined) => text?.replace(quote, '\\$1')
  return {
    ...har,
    postData: {
      ...har.postData,
      params: har.postData.params.map((param) => ({
        ...param,
        name: escapeQuotes(param.name) ?? '',
        ...(param.value === undefined ? {} : { value: escapeQuotes(param.value) ?? '' }),
      })),
    },
  }
}

/** A code snippet that sends `request` in the chosen language. */
export async function generateCode(request: PreparedRequest, targetId: CodeTargetId): Promise<string> {
  const target = CODE_TARGETS.find((item) => item.id === targetId)
  if (!target) throw new ToolError('Pick a language for the code.', 'unknown-target')
  const { HTTPSnippet } = await import('httpsnippet-lite')
  const snippet = new HTTPSnippet(escapeFormValues(toHar(request), target.target))
  const code = await snippet.convert(target.target as never, target.client as never)
  if (code === null) throw new ToolError('This request cannot be written in that language.', 'no-snippet')
  return Array.isArray(code) ? code.join('\n\n') : code
}

/** The request as a cURL command. */
export const toCurl = (request: PreparedRequest): Promise<string> => generateCode(request, 'curl')
