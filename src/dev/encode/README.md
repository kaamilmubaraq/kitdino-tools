# encode

Text and byte encoders. No library: only `btoa`, `atob`, `TextEncoder` and the built-in URL functions.

| Mode     | Functions                                                                                                  |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| `base64` | `encodeBase64` (text or bytes), `decodeBase64` (to text), `base64ToBytes` (files, images), `bytesToBase64` |
| `url`    | `encodeUrl` (`component`, `full`, `form`), `decodeUrl`                                                     |
| `html`   | `encodeHtml`, `decodeHtml`                                                                                 |

- Base64 decoding accepts both alphabets, missing padding, line breaks and `data:` prefixes.
- HTML decoding knows the 5 XML entities, all Latin-1 names and about 40 common symbols; any other
  named entity is left untouched. Numeric entities always work.
