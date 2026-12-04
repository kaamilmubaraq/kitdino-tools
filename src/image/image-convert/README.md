# image-convert

Converts a picture to JPG, PNG, WebP, AVIF, BMP or ICO. The mode is the format you convert **to**
(`jpeg`, `png`, `webp`, `avif`, `bmp`, `ico`); entry pages such as `heic-to-jpg` and `png-to-jpg` open the same mode.
Reads JPG, PNG, WebP, AVIF, GIF (first frame), BMP, ICO, SVG and HEIC.

- `index.ts` options, defaults, validation, file naming (pure, tested)
- `web.ts` `convertImage`, `convertImages` (browser: `createImageBitmap` + `OffscreenCanvas`)
- `worker.ts` the same functions off the main thread, through Comlink

How: the browser decodes (fast, in a worker) and its canvas encodes; the `smallest` engine uses
jSquash codecs (MozJPEG, libwebp, libavif, OxiPNG; Apache-2.0) for smaller files. HEIC and AVIF fall back to
WebAssembly decoders when the browser cannot read them. The HEIC decoder (libheif, **LGPL-3.0**) is isolated in
`../shared/lgpl/` and loaded only when needed. Transparent pictures get a background colour when saved as JPG or BMP.

Limits: 100 megapixels or 16384 px a side; animated GIF/WebP keep only the first frame; AVIF encoding is slow.

Options: `targetBytes` (JPG, WebP, AVIF) finds the best quality that fits a size, using the same bisection as
image-compress; `keepMetadata` (JPG to JPG) keeps EXIF and the colour profile, see `../shared/keep-metadata.ts`.
