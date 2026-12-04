# find-replace

Find and replace with plain text or regular expressions, case and whole-word options, match listing.

## How it works

Plain mode escapes the search and does not interpret `$` in the replacement.

## Library

None.

## Limits

Bad patterns throw a `ToolError`. Very slow patterns (catastrophic backtracking) are not guarded against.

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
