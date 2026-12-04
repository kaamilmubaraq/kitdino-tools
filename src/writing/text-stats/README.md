# text-stats

Word, character, sentence and paragraph counts, reading and speaking time, platform character limits, readability scores (Flesch, Flesch-Kincaid, Gunning fog, Coleman-Liau, ARI, SMOG), passive voice hints and keyword density.

## How it works

Words and characters come from `Intl.Segmenter`, so emoji and Chinese are counted correctly. Sentences use our own splitter that knows abbreviations. Syllables are estimated with a vowel-group heuristic.

## Library

None (browser `Intl`).

## Limits

Readability formulas are for English. Syllable counts are within a few percent of a dictionary.

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
