# timezones

Time in any zone, converting a time between zones, world clock, meeting planner.

## How it works

Uses the browser's Intl data (the IANA database). Handles daylight saving, including times that do not exist or happen twice.

## Library

None (browser `Intl`).

## Limits

Needs a runtime with `Intl.DateTimeFormat` time zone support.

Usage: `import { ... } from '@kitdino/tools/time'`. Tests sit next to the code.
