import { ToolError } from '../../shared/errors'
import { makeTextPdf } from '../testing/fixtures'
import { extractPdfText } from './index'

describe('extractPdfText', () => {
  it('reads every page in order', async () => {
    const result = await extractPdfText(await makeTextPdf(['alpha', 'bravo', 'charlie']))
    expect(result.pageCount).toBe(3)
    expect(result.pages.map((page) => page.text)).toEqual(['alpha', 'bravo', 'charlie'])
    expect(result.text).toBe('alpha\n\nbravo\n\ncharlie')
    expect(result.hasText).toBe(true)
  })

  it('reads only the pages asked for and reports progress', async () => {
    const progress: number[] = []
    const result = await extractPdfText(await makeTextPdf(['a', 'b', 'c']), {
      pages: '3, 1',
      onProgress: (f) => progress.push(f),
    })
    expect(result.pages.map((page) => [page.pageNumber, page.text])).toEqual([
      [3, 'c'],
      [1, 'a'],
    ])
    expect(progress).toEqual([0.5, 1])
  })

  it('says a page without text has no text', async () => {
    const result = await extractPdfText(await makeTextPdf(['']))
    expect(result.hasText).toBe(false)
  })

  it('stops when aborted', async () => {
    const controller = new AbortController()
    controller.abort()
    await expect(extractPdfText(await makeTextPdf(['a']), { signal: controller.signal })).rejects.toThrow()
  })

  it('explains a file that is not a PDF', async () => {
    await expect(extractPdfText(new Uint8Array([1, 2, 3, 4]))).rejects.toBeInstanceOf(ToolError)
  })
})
