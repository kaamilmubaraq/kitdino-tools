# media-convert

Changes a video or sound file into another format. The mode is the format to write (`mp4`, `webm`, `mov`, `mkv`, `m4a`, `ogg`, `wav`) or `mute`.
Audio formats drop the picture, which is how extract audio works. Copies untouched when the new format can hold the streams.

- `index.ts` options, mode parsing, validation (pure, tested)
- `web.ts` `convertMedia` (Mediabunny + WebCodecs)

See `../README.md` for libraries and limits.
