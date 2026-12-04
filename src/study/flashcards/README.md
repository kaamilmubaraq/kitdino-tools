# flashcards

Spaced repetition scheduling and CSV deck import. Storage is the page's job.

## How it works

Wraps `DefaultScheduler` from ts-fsrs (FSRS). Cards hold dates as `Date`; use `reviveSchedule` after JSON. Papaparse reads CSV or tab-separated decks.

## Library

ts-fsrs (MIT), papaparse (MIT).

## Limits

Default parameters; no per-user optimisation.

Usage: `import { ... } from '@kitdino/tools/study'`. Tests sit next to the code.
