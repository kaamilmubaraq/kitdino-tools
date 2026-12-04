# timestamp

Unix timestamp to date and back, in any time zone.

- `convertTimestamp(input, { timeZone, unit, now })`: accepts seconds, milliseconds, microseconds or nanoseconds
  (auto-detected from size) and date text (ISO 8601, or anything `Date.parse` reads). A date with no zone is read
  on the wall clock of `timeZone`, including daylight-saving changes.
- Returns ISO, UTC, local time in the chosen zone, offset and a "3 days ago" phrase.
- `currentTimestamp`, `listTimeZones` for the live clock and the zone picker.
- No library: only `Intl`.
