# text-diff

Compare two texts by character, word, line or sentence; side-by-side rows; unified patch output.

## How it works

Wraps jsdiff and loads it on first use.

## Library

diff (jsdiff), BSD-3-Clause.

## Limits

Sentence mode has no ignore-case option (jsdiff does not offer it).

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
