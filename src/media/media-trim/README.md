# media-trim

Cuts a video or sound to a start and end, keeping its format. `reencode: 'auto'` copies untouched when a keyframe lies within
0.5 s before the start (no quality loss) and encodes again otherwise; `'always'` is exact to the frame.

- `index.ts` options, range check (pure, tested)
- `web.ts` `trimMedia` (Mediabunny)
