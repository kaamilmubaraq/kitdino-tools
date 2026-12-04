# css-style

Small CSS helpers that need only maths and strings.

- `buildBoxShadow(layers)`, `buildSmoothShadow(options)`: the `box-shadow` value; the smooth one doubles each layer for a realistic soft shadow.
- `buildGlassStyle(options)`: frosted-glass card styles with the `-webkit-backdrop-filter` Safari needs.
- `pxToRem`, `remToPx`, `convertCssPxToRem`: unit conversion, also for whole stylesheets.
- `buildTypeScale({ basePx, ratio, down, up })`: modular type scale with named ratios in `TYPE_SCALE_RATIOS`.
- Colours are parsed by the `color` engine (`culori`).
