# pdf-info

- `readPdfInfo(bytes, { password? })`: page count, first page size, title, author, subject, keywords, creator, producer, dates, encrypted flag.
- `updatePdfInfo(bytes, { title, author, ... }, { removeAll? })`: edit fields (empty string removes one) or wipe all metadata, including the XMP packet.

An encrypted file read without its password reports `encrypted: true` and no metadata.
Library: `@cantoo/pdf-lib` (MIT).
