# qr

QR codes as SVG, for URL, text, Wi-Fi, vCard, email, SMS, phone and map location.

- `buildQrPayload(payload)`: the exact text for each type (`WIFI:T:WPA;S:...;;`, vCard 3.0, `mailto:`, `SMSTO:`, `geo:`) with the escaping each format needs.
- `generateQr(textOrPayload, options)`: error correction L/M/Q/H, margin, colours, square / dots / rounded modules, optional size.
  Returns the SVG string, the module matrix, the version and scan-safety warnings (low contrast, inverted colours, thin margin).
- Library: `uqr` (MIT) makes the matrix; the SVG is written here as one `<path>`, so files stay small. Loaded on demand.
- PNG: rasterise the SVG on a canvas in the page.
- Corner squares always stay square, whatever the shape, so phones lock on quickly.
