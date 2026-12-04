# color

Colour conversion, contrast, palettes and gradients with `culori` (MIT).

| Mode            | Functions                                                                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `convert`       | `describeColor` (HEX, RGB, HSL, HWB, LAB, LCH, OKLAB, OKLCH; wide-gamut colours are mapped into sRGB the CSS Color 4 way), `parseColor`, `rgbToHex` |
| `contrast`      | `checkContrast` (WCAG 2.2 AA/AAA, text, large text, UI), `suggestAccessibleColor`                                                                   |
| `palette`       | `generatePalette` (complementary, analogous, triadic, tetradic, split-complementary, monochromatic), `generateScale` (50-950), `randomColor`        |
| `image-palette` | `extractPalette(rgbaPixels)`: median cut; the page reads pixels from a canvas and passes them in                                                    |
| `gradient`      | `buildGradient`: linear, radial, conic, repeating, optional `in oklab` mixing                                                                       |

- Contrast ratios are cut, not rounded up, to 2 decimals, so 4.499 never shows as a pass.
- Everything is pure data in, strings out. No DOM.
