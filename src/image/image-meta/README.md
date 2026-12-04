# image-meta

Reads the hidden data of a picture: camera, lens, date taken, exposure settings and GPS location, plus a grouped table of
every tag. `readMetadata(file)` accepts a `Blob` or `Uint8Array` and runs anywhere (Node too).

How: `exifr` (MIT) loaded on first use; `summarizeMetadata` turns its output into a clean summary. The map link points to
OpenStreetMap and nothing is requested until a person opens it. The file is only read, never sent anywhere.
