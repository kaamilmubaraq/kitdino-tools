import { ToolError } from '../../shared/errors'
import { makeTextPdf } from '../testing/fixtures'
import {
  CHANGED_RGB,
  comparePdfText,
  compareTexts,
  countWords,
  diffImages,
  diffPixels,
  letterbox,
  type RgbaImage,
} from './index'

/** A solid grey picture, with optional black blocks. */
function picture(width: number, height: number, blocks: [number, number, number, number][] = []): RgbaImage {
  const data = new Uint8ClampedArray(width * height * 4).fill(255)
  for (const [x0, y0, w, h] of blocks) {
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) data.set([0, 0, 0, 255], (y * width + x) * 4)
    }
  }
  return { data, width, height }
}

describe('countWords', () => {
  it('counts words and ignores extra spaces', () => {
    expect(countWords('  one   two\nthree ')).toBe(3)
    expect(countWords('   ')).toBe(0)
  })
})

describe('comparePdfText', () => {
  it('finds nothing in two identical PDFs', async () => {
    const pdf = await makeTextPdf(['alpha beta', 'gamma delta'])
    const result = await comparePdfText(pdf, pdf)
    expect(result.identical).toBe(true)
    expect(result.changedPages).toEqual([])
    expect(result.wordsAdded + result.wordsRemoved).toBe(0)
    expect(result.wordsSame).toBe(4)
    expect(result.pages.every((page) => page.status === 'same')).toBe(true)
  })

  it('reports a changed word as one removal and one addition on the right page', async () => {
    const before = await makeTextPdf(['hello world', 'second page here'])
    const after = await makeTextPdf(['hello world', 'second page there'])
    const result = await comparePdfText(before, after)
    expect(result.changedPages).toEqual([2])
    expect(result.wordsAdded).toBe(1)
    expect(result.wordsRemoved).toBe(1)
    const page = result.pages[1]
    expect(page?.status).toBe('changed')
    expect(page?.parts.filter((part) => part.type === 'removed').map((part) => part.value.trim())).toEqual([
      'here',
    ])
    expect(page?.parts.filter((part) => part.type === 'added').map((part) => part.value.trim())).toEqual([
      'there',
    ])
    expect(result.pages[0]?.status).toBe('same')
  })

  it('reports pages that exist in only one file', async () => {
    const short = await makeTextPdf(['one two'])
    const long = await makeTextPdf(['one two', 'three four five'])
    const grown = await comparePdfText(short, long)
    expect(grown.pageCountBefore).toBe(1)
    expect(grown.pageCountAfter).toBe(2)
    expect(grown.pages[1]).toMatchObject({ status: 'added', wordsAdded: 3, wordsRemoved: 0 })
    const shrunk = await comparePdfText(long, short)
    expect(shrunk.pages[1]).toMatchObject({ status: 'removed', wordsAdded: 0, wordsRemoved: 3 })
    expect(shrunk.changedPages).toEqual([2])
  })

  it('says when neither file has text', async () => {
    const blank = await makeTextPdf([''])
    const result = await comparePdfText(blank, blank)
    expect(result.hasText).toBe(false)
  })

  it('names the file that cannot be read', async () => {
    const good = await makeTextPdf(['a'])
    const bad = new Uint8Array([1, 2, 3, 4])
    const error = await comparePdfText(good, bad).catch((caught: unknown) => caught)
    expect(error).toBeInstanceOf(ToolError)
    expect((error as ToolError).message).toMatch(/^The changed PDF:/)
  })
})

describe('compareTexts', () => {
  it('treats line breaks and spacing as layout', async () => {
    const result = await compareTexts(['a  b\nc'], ['a b c'])
    expect(result.identical).toBe(true)
  })

  it('can ignore case', async () => {
    expect((await compareTexts(['Hello'], ['hello'])).identical).toBe(false)
    expect((await compareTexts(['Hello'], ['hello'], { ignoreCase: true })).identical).toBe(true)
  })
})

describe('diffPixels', () => {
  it('finds no change in identical pictures', () => {
    const a = picture(20, 20, [[2, 2, 5, 5]])
    const result = diffPixels(a.data, a.data, 20, 20)
    expect(result.changedPixels).toBe(0)
    expect(result.fraction).toBe(0)
    expect(result.regions).toEqual([])
  })

  it('marks one changed block red and gives its box', () => {
    const a = picture(40, 30)
    const b = picture(40, 30, [[10, 4, 6, 3]])
    const result = diffPixels(a.data, b.data, 40, 30)
    expect(result.changedPixels).toBe(18)
    expect(result.totalPixels).toBe(1200)
    expect(result.fraction).toBeCloseTo(18 / 1200)
    expect(result.regions).toEqual([{ x: 10, y: 4, width: 6, height: 3 }])
    const red = (4 * 40 + 10) * 4
    expect([...result.overlay.slice(red, red + 4)]).toEqual([...CHANGED_RGB, 255])
    // An unchanged white pixel stays white, an unchanged dark one is faded.
    expect(result.overlay[0]).toBe(255)
  })

  it('fades unchanged dark pixels', () => {
    const a = picture(10, 10, [[0, 0, 2, 2]])
    const result = diffPixels(a.data, a.data, 10, 10)
    expect(result.overlay[0]).toBeGreaterThan(150)
    expect(result.overlay[0]).toBeLessThan(255)
  })

  it('ignores faint differences under the threshold', () => {
    const a = picture(10, 10)
    const b = picture(10, 10)
    for (let at = 0; at < b.data.length; at += 4) b.data[at] = 235 // red 20 lower everywhere
    expect(diffPixels(a.data, b.data, 10, 10, { threshold: 40 }).changedPixels).toBe(0)
    expect(diffPixels(a.data, b.data, 10, 10, { threshold: 10 }).changedPixels).toBe(100)
  })

  it('keeps far apart changes as separate regions, top to bottom', () => {
    const a = picture(100, 100)
    const b = picture(100, 100, [
      [80, 80, 4, 4],
      [5, 5, 4, 4],
    ])
    const { regions } = diffPixels(a.data, b.data, 100, 100)
    expect(regions).toEqual([
      { x: 5, y: 5, width: 4, height: 4 },
      { x: 80, y: 80, width: 4, height: 4 },
    ])
  })

  it('joins changes in touching grid cells into one region', () => {
    const a = picture(64, 16)
    const b = picture(64, 16, [
      [14, 4, 4, 4], // crosses the cell border at x = 16
    ])
    expect(diffPixels(a.data, b.data, 64, 16).regions).toEqual([{ x: 14, y: 4, width: 4, height: 4 }])
  })

  it('rejects buffers of the wrong size', () => {
    expect(() => diffPixels(new Uint8ClampedArray(4), new Uint8ClampedArray(8), 1, 1)).toThrow(ToolError)
  })
})

describe('letterbox and diffImages', () => {
  it('puts a small picture top left on white', () => {
    const small = picture(2, 2, [[0, 0, 2, 2]])
    const out = letterbox(small, 4, 3)
    expect(out.length).toBe(4 * 3 * 4)
    expect([...out.slice(0, 4)]).toEqual([0, 0, 0, 255])
    expect([...out.slice(2 * 4, 2 * 4 + 4)]).toEqual([255, 255, 255, 255]) // row 0, column 2
    expect([...out.slice(2 * 4 * 4, 2 * 4 * 4 + 4)]).toEqual([255, 255, 255, 255])
  })

  it('compares pages of different sizes on the bigger canvas', () => {
    const a = picture(20, 20, [[0, 0, 5, 5]])
    const b = picture(30, 25, [[0, 0, 5, 5]])
    const result = diffImages(a, b)
    expect(result.width).toBe(30)
    expect(result.height).toBe(25)
    expect(result.before.length).toBe(30 * 25 * 4)
    expect(result.changedPixels).toBe(0)
  })

  it('counts an extra black block that only the bigger page has', () => {
    const a = picture(20, 20)
    const b = picture(30, 25, [[22, 10, 4, 4]])
    const result = diffImages(a, b)
    expect(result.changedPixels).toBe(16)
    expect(result.regions).toEqual([{ x: 22, y: 10, width: 4, height: 4 }])
  })

  it('rejects a picture whose data does not match its size', () => {
    expect(() => diffImages({ data: new Uint8ClampedArray(3), width: 1, height: 1 }, picture(1, 1))).toThrow(
      ToolError,
    )
  })
})
