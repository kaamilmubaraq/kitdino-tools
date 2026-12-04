# password

Random passwords, passphrases and API keys. No library: only `crypto.getRandomValues`.

- `generatePassword(options)`: length 4-256, four character groups, optional look-alike and custom exclusions.
  Draws every character uniformly (rejection sampling, no modulo bias) and retries until each chosen group appears.
- `generatePassphrase(options)`: 3-20 words from a 1,100-word list written for kitdino (CC0).
- `generateToken(options)`: hex, base64, base64url or alphanumeric secrets with an optional prefix.
- `passwordEntropyBits` / `passphraseEntropyBits`: entropy shown next to the result.
- `secure-random.ts`: unbiased integer, shuffle and pick helpers, shared with the dice, wheel and id engines.

Nothing leaves the device and nothing is stored.
