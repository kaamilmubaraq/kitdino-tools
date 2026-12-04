# jwt

Decodes a JSON Web Token in the browser. The token never leaves the device.

- `decodeJwtToken(token)`: header, payload, signature text, labelled claims, and whether `exp`/`nbf` have passed.
- Uses `jose` (MIT) `decodeJwt` and `decodeProtectedHeader`, loaded on demand.
- **It does not verify signatures** and says so in every result (`signatureVerified: false`).
- Accepts a leading `Bearer `. Encrypted tokens (JWE) are rejected with a plain message.
