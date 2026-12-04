import { ensureSvgSize, parseSvgSize, planSvgRaster } from './index'

describe('parseSvgSize', () => {
  it('reads width and height with units', () => {
    expect(parseSvgSize('<svg width="100" height="50"></svg>')).toEqual({ width: 100, height: 50 })
    expect(parseSvgSize('<svg width="1in" height="72pt" xmlns="x"/>')).toEqual({ width: 96, height: 96 })
    expect(parseSvgSize("<svg width='10mm' height='10mm'/>")!.width).toBeCloseTo(37.795, 2)
  })

  it('falls back to the viewBox', () => {
    expect(parseSvgSize('<svg viewBox="0 0 24 12"></svg>')).toEqual({ width: 24, height: 12 })
    expect(parseSvgSize('<svg viewBox="0,0,24,12" width="48"></svg>')).toEqual({ width: 48, height: 24 })
    expect(parseSvgSize('<svg viewBox="0 0 24 12" height="6"></svg>')).toEqual({ width: 12, height: 6 })
  })

  it('does not mistake other attributes for the size, and gives up on percentages', () => {
    expect(parseSvgSize('<svg stroke-width="9" viewBox="0 0 8 8"></svg>')).toEqual({ width: 8, height: 8 })
    expect(parseSvgSize('<svg width="100%" height="100%"></svg>')).toBeUndefined()
    expect(parseSvgSize('<svg></svg>')).toBeUndefined()
    expect(parseSvgSize('not svg')).toBeUndefined()
  })
})

describe('ensureSvgSize', () => {
  it('adds the namespace and a pixel size, replacing percentages', () => {
    const fixed = ensureSvgSize('<svg width="100%" viewBox="0 0 4 2"><rect/></svg>', {
      width: 40,
      height: 20,
    })
    expect(fixed).toBe(
      '<svg viewBox="0 0 4 2" xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect/></svg>',
    )
  })

  it('keeps an existing namespace and handles a self-closing root', () => {
    expect(ensureSvgSize('<svg xmlns="http://www.w3.org/2000/svg"/>', { width: 5, height: 5 })).toBe(
      '<svg xmlns="http://www.w3.org/2000/svg" width="5" height="5"/>',
    )
  })

  it('rejects text that is not an SVG', () => {
    expect(() => ensureSvgSize('hello', { width: 1, height: 1 })).toThrow(/does not look like an SVG/)
  })
})

describe('planSvgRaster', () => {
  const svg = { width: 100, height: 50 }

  it('scales, or fits one side', () => {
    expect(planSvgRaster(svg, {}).size).toEqual(svg)
    expect(planSvgRaster(svg, { scale: 4 }).size).toEqual({ width: 400, height: 200 })
    expect(planSvgRaster(svg, { width: 1000 }).size).toEqual({ width: 1000, height: 500 })
    expect(planSvgRaster(svg, { height: 500 }).size).toEqual({ width: 1000, height: 500 })
  })

  it('centres the picture when both sides are given', () => {
    const plan = planSvgRaster(svg, { width: 200, height: 200 })
    expect(plan.size).toEqual({ width: 200, height: 200 })
    expect(plan.draw).toEqual({ x: 0, y: 50, width: 200, height: 100 })
  })

  it('needs a size when the SVG has none, and refuses huge or silly sizes', () => {
    expect(() => planSvgRaster(undefined, {})).toThrow(/Enter a width/)
    expect(planSvgRaster(undefined, { width: 64 }).size).toEqual({ width: 64, height: 64 })
    expect(() => planSvgRaster(svg, { scale: 0 })).toThrow(/more than zero/)
    expect(() => planSvgRaster(svg, { scale: 10_000 })).toThrow(/too large/)
  })
})
