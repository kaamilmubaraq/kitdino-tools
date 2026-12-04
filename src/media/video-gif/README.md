# video-gif

Turns part of a video into an animated GIF (`videoToGif`), or into pictures (`videoToFrames`). GIF delays are whole hundredths of a
second, so frames are planned from the real delay and the GIF plays at the video's speed. Capped at 30 s and 40 megapixel-frames in memory.

`videoToFrames` saves one picture, several evenly spaced pictures, or one every N seconds, as PNG, JPG or WebP at a chosen width
(at most 200 pictures). The page packs more than one into a ZIP (fflate, level 0, since images are already compressed).

- `index.ts` frame planning, limits, `planFrames`, `frameName`, `zipFrames` (pure, tested)
- `web.ts` `videoToGif`: frames from Mediabunny's `CanvasSink`, encoding by modern-gif (MIT), in its worker when `workerUrl` is given;
  `videoToFrames`: the same `CanvasSink`, pictures written with `OffscreenCanvas.convertToBlob`
