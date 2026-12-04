# crypto

Encrypt text or files with a password, entirely on the device. No library: only Web Crypto.

- PBKDF2-SHA-256 (600,000 rounds by default, stored in the file) derives an AES-256-GCM key; a fresh random salt and IV are used every time.
- `encryptText` / `decryptText` use Base64 so the result can be pasted anywhere. `encryptBytes` / `decryptBytes` work on files.
- GCM detects wrong passwords and tampering; the error says so plainly.
- Limit: the whole file is held in memory (fine up to a few hundred MB). A lost password cannot be recovered.
