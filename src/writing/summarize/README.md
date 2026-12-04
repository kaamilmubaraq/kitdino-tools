# summarize

Extractive summary: picks the most central sentences.

## How it works

TextRank (Mihalcea and Tarau, 2004): sentences are nodes, word overlap is the edge weight, PageRank picks the winners.

## Library

None.

## Limits

Does not rewrite anything. Best on 5 or more sentences of plain prose.

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
