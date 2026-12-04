# regex

Regex tester with a plain-English explainer.

- `testRegex(pattern, flags, text)`: every match with offsets, line and column, numbered and named capture groups.
  Caps matches (1000) and checks a time budget between matches.
- `replaceRegex`: `$1`, `$<name>` and `$&` replacements.
- `explainRegex(pattern)`: token-by-token explanation, indented by group depth.
- `findBacktrackingRisk(pattern)`: warns about shapes like `(a+)+`.
- `web.ts` > `testRegexSafely`: runs the matcher in a Web Worker (`worker.ts`, Comlink) and **terminates it after a hard time limit**.
  A regex stuck backtracking cannot be interrupted any other way. The UI should use this one for live typing.
- Uses the browser's own `RegExp` (no library), so results match what the person's JavaScript will do.
