# pdf-security

- `unlockPdf(bytes, { password? })`: removes encryption. Works without a password when the file only restricts printing, copying or editing.
- `protectPdf(bytes, { password, ownerPassword?, allow })`: AES-256 password, optional limits on printing, copying and editing.

Library: `@neslinesli93/qpdf-wasm` (ISC; qpdf is Apache-2.0), loaded lazily, a fresh instance per call.
In a browser call `configureQpdf({ wasmUrl })` once with the URL of `qpdf.wasm`.
Wrong or missing passwords give `pdf-wrong-password` / `pdf-encrypted` errors.

Note: permission limits are a request to viewers, not strong protection; only the open password truly locks the file.
