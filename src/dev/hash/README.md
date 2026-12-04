# hash

Checksums and HMAC for text, bytes and files.

- Algorithms: MD5, SHA-1, SHA-224/256/384/512, SHA-3 (224-512), BLAKE3, CRC32. HMAC for every block hash.
- Library: `hash-wasm` (MIT), each algorithm's WASM (3-30 KB) loads only when used.
  SHA-1/256/384/512 on in-memory data go through native `crypto.subtle` first.
- `hashFile` / `hashStream` feed 64 KB-style chunks into an incremental hasher with progress and `AbortSignal`,
  so a multi-GB file needs no extra memory.
- Output is lower-case hex or Base64. `hashesMatch` compares against a pasted checksum.
- MD5 and SHA-1 are broken for security. They stay because people need them to check downloads.
