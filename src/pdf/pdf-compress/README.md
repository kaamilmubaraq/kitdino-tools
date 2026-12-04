# pdf-compress

`compressPdf(bytes, { mode })` returns `{ bytes, before, after, saved, smaller, imagesRecompressed }`.
The returned bytes are never larger than the input.

- `lossless` (default): one qpdf pass (object streams, Flate level 9). Nothing visible changes. Keeps a password if the file has one.
- `strong`: first re-encodes embedded JPEG photos (`quality`, `maxDimension`), then runs the lossless pass.
  Only JPEGs in RGB or grey colour spaces are touched; CMYK and masked images are skipped. The output is not encrypted.
  The JPEG re-encoder is `canvasJpegRecoder` in `web.ts` (OffscreenCanvas, needs a browser); pass `recode` to use another.

`worker.ts` exposes `compressPdf` through Comlink; `onProgress` is the last argument, wrapped in `proxy()`. Libraries: qpdf-wasm (ISC), pdf-lib (MIT).
