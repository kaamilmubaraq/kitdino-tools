# text-lines

Remove duplicate lines, sort (A-Z, numeric, length), reverse, shuffle, remove empty lines and number lines.

## How it works

Plain string work. Sorting uses `Intl.Collator` with numeric awareness.

## Library

None.

## Limits

Whole text is held in memory.

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
