# media-convert

Changes a video or sound file into another format. The mode is the format to write (`mp4`, `webm`, `mov`, `mkv`, `m4a`, `ogg`, `wav`) or `mute`,
optionally with a focus that opens one option group on the page: `rotate`, `crop`, `resize`, `speed`, `volume`, `normalize`, `mono`.
Audio formats drop the picture, which is how extract audio works. Copies untouched when the new format can hold the streams and nothing is changed.

Options (all optional, all Mediabunny `Conversion` features):

- picture: turn 0/90/180/270 clockwise, flip, centred crop to `1:1` `9:16` `16:9` `4:5` `4:3`, resize (`maxShortSide`), frame-rate limit
- speed 0.5x to 4x (picture timestamps and sound both change; pitch follows speed)
- sound: volume 0-300% (soft limiter, no hard clipping), normalize to about -1 dBFS (peak scan first), mono

- `index.ts` options, mode parsing, `planCrop`, `planFrameRate`, `planVideo`, validation (pure, tested)
- `web.ts` `convertMedia` (Mediabunny + WebCodecs); sound maths comes from `../shared/audio.ts`

See `../README.md` for libraries and limits.
