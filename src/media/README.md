# media

Video and audio engines. Everything runs in the browser on the device: no upload, no WASM codec download.

| Engine           | Modes                                                                        | Entry            |
| ---------------- | ---------------------------------------------------------------------------- | ---------------- |
| `media-convert`  | the format to write: `mp4` `webm` `mov` `mkv` `m4a` `ogg` `wav`, or `mute`   | `convertMedia`   |
| `media-compress` | `quality` (preset), `target-size` (`size-10`, `size-25` open it with a size) | `compressVideo`  |
| `media-trim`     | `video`                                                                      | `trimMedia`      |
| `video-gif`      | one                                                                          | `videoToGif`     |
| `audio-trim`     | `trim`, `fade`                                                               | `trimAudio`      |
| `recorder`       | `voice`, `screen`, `webcam`                                                  | `startRecording` |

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
GIFs are capped at 30 s and 40 megapixel-frames in total.

Tests: option maths, bitrate planning, time parsing and the pure helpers run everywhere (`*.test.ts`). `shared/engine.test.ts` runs real
WAV files through Mediabunny in Node (trim by copy, convert, fade). The paths that need WebCodecs (video encode, GIF, recording)
are browser-only and are checked by hand in a browser.
