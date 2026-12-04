# media

Video and audio engines. Everything runs in the browser on the device: no upload, no WASM codec download.

| Engine           | Modes                                                                                                                                                                   | Entry                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `media-convert`  | the format to write (`mp4` `webm` `mov` `mkv` `m4a` `ogg` `wav`) or `mute`; a focus opens an option group: `rotate` `crop` `resize` `speed` `volume` `normalize` `mono` | `convertMedia`                |
| `media-compress` | `quality` (preset), `target-size` (`size-10`, `size-25` open it with a size); also a frame-rate limit                                                                   | `compressVideo`               |
| `media-trim`     | `video`                                                                                                                                                                 | `trimMedia`                   |
| `video-gif`      | `gif` (default), `frames` (video to pictures: PNG, JPG or WebP, one or many, as a ZIP)                                                                                  | `videoToGif`, `videoToFrames` |
| `audio-trim`     | `trim`, `fade`; also volume (0-300%) and normalize                                                                                                                      | `trimAudio`                   |
| `recorder`       | `voice`, `screen`, `webcam`                                                                                                                                             | `startRecording`              |

`shared/audio.ts` holds the sound maths used by convert and trim: volume gain with a soft limiter (so a boost never clips flat),
peak scan and normalize to -1 dBFS, and speed change by interpolation. It works on plain `Float32Array` channels and is tested in Node.

Libraries (all lazy-imported when work starts):

- **Mediabunny** (MPL-2.0, used as an unmodified dependency): reads and writes MP4, MOV, WebM, MKV, WAV, OGG and more,
  copies streams untouched when it can, and uses the browser's WebCodecs to decode and encode. Picture and sound are
  copied (no quality loss) whenever nothing needs to change, for example MOV to MP4 or a keyframe-aligned trim.
- **modern-gif** (MIT): writes the GIF, in its own worker when the page passes `workerUrl`.
- Recording uses the native `MediaRecorder`; Chrome WebM recordings are remuxed (no re-encode) so they have a length and can be seeked.

Not offered, on purpose: **MP3 and FLAC output** (browsers cannot encode them; the LAME-based Mediabunny add-on is LGPL, so it
needs a decision first). MP3 and FLAC files can still be read, and trimmed by copying. **AVI/WMV input** is not supported by Mediabunny.
**No ffmpeg.wasm**: its stock core is GPL.

Limits: WebCodecs is needed to encode or decode (Chrome, Edge, Safari and Firefox on a computer; the UI says so when it is missing),
but WAV, plain copies and trims by copy work without it. Results are built in memory, so very large files (a few GB) can run out of it.
GIFs are capped at 30 s and 40 megapixel-frames in total. Video to pictures is capped at 200 pictures a run.
Speed (0.5x to 4x) changes the pitch with it, because sound is resampled, not time-stretched. Turning, flipping, cropping,
speed and frame-rate limits re-encode the picture (Chrome can write WebM; the others write MP4/MOV/MKV with whatever the
browser's encoder supports). Normalising lands slightly above the -1 dBFS target after a lossy AAC encode (about -0.5 dBFS); WAV is exact.

Tests: option maths, bitrate planning, time parsing and the pure helpers run everywhere (`*.test.ts`). `shared/engine.test.ts` runs real
WAV files through Mediabunny in Node (trim by copy, convert, fade, volume, normalize, speed). `shared/audio.test.ts` covers the sound maths. The paths that need WebCodecs (video encode, GIF, recording)
are browser-only and are checked by hand in a browser.
