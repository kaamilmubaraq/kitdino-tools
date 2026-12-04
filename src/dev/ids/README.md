# ids

Unique id generator, one at a time or in bulk (up to 10,000).

- `generateIds(type, options)`: `uuid-v4`, `uuid-v7` (time-ordered), `ulid` (sortable, monotonic in a batch), `nanoid` (custom size and alphabet).
- UUID formatting: upper case, no hyphens, braces.
- `inspectUuid` reports validity, version and the creation time of a v7; `ulidTime` reads a ULID's time.
- Libraries: `uuid` (MIT), `ulid` (MIT). The NanoID-style generator is our own: uniform picks, no modulo bias.
