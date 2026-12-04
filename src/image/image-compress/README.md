# image-compress

Makes pictures smaller. Modes: `quality` (preset or 0-1) and `target-size` (best quality that fits, for example 100 KB).

- `index.ts` presets, option checks, `searchQuality` (bisection on quality), naming (pure, tested)
- `web.ts` `compressImage`, `compressImages` with before/after sizes (browser)
- `worker.ts` the same off the main thread

How: always re-encodes with the `smallest` engines (MozJPEG for JPG, libwebp, libavif, OxiPNG for PNG; jSquash, Apache-2.0).
PNG is lossless only, so it has no target-size mode. If a re-encode would make the file bigger, the original is returned
(`keptOriginal`). Re-encoding removes EXIF; use `image-edit` strip mode to remove metadata without re-encoding.
