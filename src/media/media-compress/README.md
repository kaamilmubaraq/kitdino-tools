# media-compress

Makes a video smaller. Modes: `quality` (high, balanced, small, smallest: quality level plus a size cap) and `target-size`
(plans video and audio bitrates and a picture size to fit under a number of bytes, then corrects once if the encoder missed).
Returns the original when it cannot get smaller or is already under the target. `maxFrameRate` (0 = keep) drops frames to
save bytes; the target-size plan accounts for it.

- `index.ts` presets, options, page-mode parsing (pure, tested); `../shared/bitrate.ts` the bitrate maths (pure, tested)
- `web.ts` `compressVideo` (Mediabunny + WebCodecs)
