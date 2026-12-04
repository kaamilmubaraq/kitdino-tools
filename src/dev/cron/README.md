# cron

Explains a cron expression in words and lists when it runs next.

- `analyzeCron(expression, { count, from, timeZone })`: description plus the next runs, or `{ valid: false, message }`.
- `describeCron`: just the sentence, throws `ToolError` when invalid.
- `CRON_PRESETS`: common schedules for example buttons.
- Libraries: `cron-parser` (MIT) for the schedule, `cronstrue` (MIT) for the sentence. Both load on demand.
- Supports 5 fields and 6 (leading seconds), `*/n`, ranges, lists, `L`, `#` and names like `MON`, as cron-parser does.
