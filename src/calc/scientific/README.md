# scientific

Scientific calculator and function sampler for graphs.

## How it works

mathjs with the dangerous functions (`import`, `createUnit`, `evaluate`, `parse`, `simplify`, `derivative`, `resolve`) disabled. Radians, degrees and gradians swap in unit-aware trig. Open brackets are closed for you, and keypad names (`nCr`, `nPr`, `ln`, `rand`) are added.

## Library

mathjs (Apache-2.0).

## Limits

Expressions are limited to 1000 characters. mathjs is large; it loads on first use.

Usage: `import { ... } from '@kitdino/tools/calc'`. Tests sit next to the code.
