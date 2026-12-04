# archive

Modes: `zip` (create), `extract` (list and unpack), `gzip`, `gunzip`.

- `index.ts` byte-level API: `createZip`, `zipToChunks`, `listZip`, `extractZip`, `gzipBytes`, `gunzipBytes` (tested in Node)
- `web.ts` the same for `File`/`Blob`: `zipFiles` streams each file in 1 MiB pieces; folders keep their paths
- `worker.ts` off the main thread

How: ZIP uses fflate (MIT) in streaming mode; photos, video, PDFs and other already-compressed types are stored rather
than deflated (much faster). gzip uses the browser's native `CompressionStream`. Paths are cleaned on the way in and out
(no `..`, no drive letters: "zip slip"). Extraction refuses archives that would unpack past 2 GiB.

Limits: ZIP extraction reads the whole archive into memory; password-protected ZIPs and 7z/RAR are not supported.
