# api-tester

The logic behind the API Tester: everything about a request except sending it. Sending is the page's job (the
browser's `fetch`, or the desktop app's native HTTP client), because it depends on where the page runs.

| File           | What it does                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `types.ts`     | The request model: method, URL, params, headers, body (raw, form-data, url-encoded, binary), auth.                                         |
| `query.ts`     | URL query ⇄ parameter table, without `new URL()`, so half-typed URLs and `{{variables}}` survive.                                          |
| `variables.ts` | `{{name}}` substitution from an environment, plus `{{$timestamp}}`, `{{$isoTimestamp}}`, `{{$guid}}`, `{{$randomUUID}}`, `{{$randomInt}}`. |
| `prepare.ts`   | Fills variables, applies auth and Content-Type, and checks URL, header names and JSON before sending.                                      |
| `checks.ts`    | What a browser will block: mixed content, local-network targets, forbidden headers, GET with a body.                                       |
| `curl.ts`      | Reads a cURL command (bash, `$'…'` strings, Windows `^` and PowerShell backtick line breaks).                                              |
| `code.ts`      | Code snippets (cURL, fetch, axios, Python requests, Go, PHP, Java, C#, Ruby, Swift, PowerShell, HTTPie).                                   |
| `postman.ts`   | Postman Collection v2.0/v2.1 and environment files, in and out.                                                                            |
| `response.ts`  | Body kind (JSON, XML, HTML, image, text, binary), status line and tone, download name, hidden headers.                                     |

## Libraries, and why

| Library            | Licence | Used for                   | Why this one                                                                            |
| ------------------ | ------- | -------------------------- | --------------------------------------------------------------------------------------- |
| `shell-quote`      | MIT     | Splitting a cURL command   | Small, maintained, correct POSIX quoting. We only map curl's options on top.            |
| `httpsnippet-lite` | MIT     | Code snippets, cURL export | The browser build of HTTPSnippet: 20 languages from one HAR request, no Node built-ins. |

Both load with `await import()` on first use.

Considered and not used:

- **curlconverter** (MIT) parses cURL best, but loads two tree-sitter WASM files (about 1.5 MB) from the site root
  and needs a native Node module for tests. `shell-quote` plus an option table covers what people paste.
- **@readme/httpsnippet** (MIT) is the most active HTTPSnippet fork, but imports Node's `url` module, which the site's
  bundler does not polyfill. `httpsnippet-lite` has the same targets without it. Its JavaScript and C# targets paste
  form values between quotes unescaped, so `code.ts` escapes them first.
- **postman-collection** (Apache-2.0) pulls in faker, lodash, iconv-lite and Node's `Buffer`, several megabytes for
  what is a documented JSON format. `postman.ts` reads and writes the v2.1 schema directly.
- **Hoppscotch** (MIT) is a full app; its request and code-generation code is not published as separate packages.

## Limits

- Files referenced by path (`curl -F file=@cv.pdf`, Postman `src`) cannot be read by a web page. They import as
  empty file fields with the name, to pick again.
- Postman scripts, examples, cookies and auth types other than Bearer, Basic and API key are not imported.
- A cURL body sent with `-d` and no Content-Type that looks like JSON imports as a JSON body (curl itself would send
  it as `application/x-www-form-urlencoded`).
