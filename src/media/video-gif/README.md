# video-gif

Turns part of a video into an animated GIF. GIF delays are whole hundredths of a second, so frames are planned from the real delay
and the GIF plays at the video's speed. Capped at 30 s and 40 megapixel-frames in memory.

- `index.ts` frame planning, limits (pure, tested)
- `web.ts` `videoToGif`: frames from Mediabunny's `CanvasSink`, encoding by modern-gif (MIT), in its worker when `workerUrl` is given
