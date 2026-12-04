# Writing a tool engine

Every tool on kitdino.com is an **engine** in this package plus one or more **registry entries**.
The website's UI is not in this package: engines never import UI code, styles or the design system.
The same engines run in the browser today and in the kitdino iOS app later.

## Layout

```
src/<category>/<engine>/
  index.ts          public API: pure, typed functions. No DOM, no Node APIs when avoidable.
  web.ts            only if the engine needs browser APIs (canvas, WebCodecs, OffscreenCanvas)
  worker.ts         only if the work can take more than ~50 ms: exposes index/web via Comlink
  <engine>.test.ts  Vitest tests with real fixtures (fixtures/ beside it, small files only)
  README.md         what it does, how, which library (with licence), limits
src/registry/tools/<category>.ts   the pages that open this engine
```

`src/<category>/index.ts` re-exports the category's engines so `@kitdino/tools/<category>` works.

## Rules

1. **Pure and typed.** Inputs and outputs are plain data: `string`, numbers, `Uint8Array`, `Blob`,
   plain objects. Options are one typed object with defaults. No classes unless the library needs one.
2. **Throw `ToolError`** (from `src/shared/errors.ts`) with a message a student understands
   ("This PDF is password protected. Enter the password to open it."), never a raw stack trace.
3. **Report progress** for long work through an optional `onProgress(fraction: number)` in options.
4. **Cancellable.** Long work takes an optional `signal: AbortSignal` and stops when it aborts.
5. **Lazy heavy code.** Import big libraries and WASM with `await import()` inside the function,
   never at the top of the file, so a page only downloads what its tool needs.
6. **Licences.** Only MIT, BSD, ISC, Apache-2.0, MPL-2.0 (as a dependency), Zlib, Unlicense or CC0.
   Never GPL, AGPL, LGPL (unless isolated and approved), SSPL, or any non-commercial licence, in code
   you copy or packages you add. The same goes for ML model weights, fonts and data files: they must allow
   commercial use. Copying permissive code? Keep its header and add a line to `NOTICE.md`.
   Prefer a well-known library with a commercial-safe licence (MIT, BSD, ISC, Apache-2.0, MPL-2.0, CC0) before adding a package.
7. **Tests before done.** Happy path, an edge case and a bad input per function. `pnpm test` green.
8. **Fast.** No work on import. Stream or chunk large files. Prefer native browser APIs
   (`crypto.subtle`, `CompressionStream`, `createImageBitmap`, WebCodecs) when they are faster.

## Registry entry

```ts
{
  slug: 'merge-pdf',               // URL: /pdf/merge-pdf
  category: 'pdf',
  engine: 'pdf-pages',             // folder src/pdf/pdf-pages
  mode: 'merge',                   // the engine mode this page opens
  name: 'Merge PDF',               // how people search for it
  summary: 'Combine PDFs into one file, in any order.', // ≤ 90 chars
  keywords: ['combine', 'join', 'append'],
  accepts: ['application/pdf', '.pdf'],
  tier: 'P0',
  status: 'live',
}
```

## On-device AI, camera and study engines

These engines load models or large WASM on first use, so their pages download nothing until the user starts. Each has
its own README with the model or library licences.

| Engine (`src/...`)          | What it does                                            |
| --------------------------- | ------------------------------------------------------- |
| `image/background-remove`   | Remove a photo background with an on-device model       |
| `image/ocr`                 | Read text from an image (Tesseract)                     |
| `media/speech-to-text`      | Transcribe audio on the device (Whisper)                |
| `pdf/pdf-ocr`               | Turn a scanned PDF into a searchable one                |
| `pdf/pdf-text-edit`         | Edit the words already in a PDF (PDFium)                |
| `pdf/pdf-to-word`           | PDF to an editable .docx                                |
| `pdf/word-to-pdf`           | .docx to PDF                                            |
| `pdf/document-scanner`      | Scan documents with the camera (OpenCV)                 |
| `privacy/password-strength` | Password strength estimate (zxcvbn-ts)                  |
| `generate/ics`              | Calendar event files                                    |
| `study/*`                   | Flashcards, grades and GPA, pages per word, typing test |
| `writing/citation`          | APA, MLA, Chicago and Harvard citations                 |
| `writing/summarize`         | Extractive text summaries                               |

Browser-only files are imported by path: `@kitdino/tools/<category>/<engine>/web` and `.../worker`.
