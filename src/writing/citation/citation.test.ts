import { ToolError } from '@kitdino/tools/shared/errors'
import type { BookSource, JournalSource, VideoSource, WebsiteSource } from './index'
import { formatCitation, sortSources, sourceFromCrossref, toBibtex, toRis } from './index'

const book: BookSource = {
  type: 'book',
  authors: [
    { family: 'Smith', given: 'John Paul' },
    { family: 'Doe', given: 'Anna' },
  ],
  title: 'The art of testing',
  published: { year: 2020 },
  publisher: 'Penguin',
  place: 'London',
  edition: '2nd',
}

const article: JournalSource = {
  type: 'journal',
  authors: [{ family: 'Lee', given: 'Min-Jun' }],
  title: 'Sleep and memory in students',
  journal: 'Journal of Learning',
  volume: '12',
  issue: '3',
  pages: '45-67',
  published: { year: 2021 },
  doi: '10.1000/xyz123',
}

const page: WebsiteSource = {
  type: 'website',
  authors: [{ organization: 'World Health Organization' }],
  title: 'Mental health',
  siteName: 'WHO',
  published: { year: 2022, month: 6, day: 17 },
  accessed: { year: 2024, month: 3, day: 5 },
  url: 'https://www.who.int/health-topics/mental-health',
}

const video: VideoSource = {
  type: 'video',
  authors: [{ organization: 'TED' }],
  title: 'How to learn',
  published: { year: 2019, month: 9, day: 9 },
  url: 'https://www.youtube.com/watch?v=abc',
}

describe('APA 7', () => {
  it('formats a book with two authors and an edition', () => {
    const { reference, inText } = formatCitation(book, 'apa7')
    expect(reference).toBe('Smith, J. P., & Doe, A. (2020). The art of testing (2nd ed.). Penguin.')
    expect(inText).toBe('(Smith & Doe, 2020)')
  })

  it('italicises the title in HTML', () => {
    expect(formatCitation(book, 'apa7').referenceHtml).toContain('<em>The art of testing</em>')
  })

  it('formats a journal article with a DOI link and a page in the citation', () => {
    const { reference, inText } = formatCitation(article, 'apa7', { page: '50' })
    expect(reference).toBe(
      'Lee, M.-J. (2021). Sleep and memory in students. Journal of Learning, 12(3), 45–67. https://doi.org/10.1000/xyz123',
    )
    expect(inText).toBe('(Lee, 2021, p. 50)')
  })

  it('formats a web page by an organisation', () => {
    const { reference, inText } = formatCitation(page, 'apa7')
    expect(reference).toBe(
      'World Health Organization. (2022, June 17). Mental health. WHO. https://www.who.int/health-topics/mental-health',
    )
    expect(inText).toBe('(World Health Organization, 2022)')
  })

  it('formats a video and a source with no author or date', () => {
    expect(formatCitation(video, 'apa7').reference).toBe(
      'TED. (2019, September 9). How to learn [Video]. YouTube. https://www.youtube.com/watch?v=abc',
    )
    const bare = formatCitation(
      { type: 'website', authors: [], title: 'Study tips', siteName: 'Uni Blog' },
      'apa7',
    )
    expect(bare.reference).toBe('Study tips. (n.d.). Uni Blog.')
    expect(bare.inText).toBe('(Study tips, n.d.)')
  })

  it('uses et al. from three authors', () => {
    const three = {
      ...book,
      authors: [
        { family: 'A', given: 'X' },
        { family: 'B', given: 'Y' },
        { family: 'C', given: 'Z' },
      ],
    }
    expect(formatCitation(three, 'apa7').inText).toBe('(A et al., 2020)')
  })
})

describe('MLA 9', () => {
  it('formats a book', () => {
    const { reference, inText } = formatCitation(book, 'mla9', { page: '45-47' })
    expect(reference).toBe('Smith, John Paul, and Anna Doe. The art of testing. 2nd ed., Penguin, 2020.')
    expect(inText).toBe('(Smith and Doe 45–47)')
  })

  it('formats an article and a web page', () => {
    expect(formatCitation(article, 'mla9').reference).toBe(
      'Lee, Min-Jun. “Sleep and memory in students.” Journal of Learning, vol. 12, no. 3, 2021, pp. 45-67, doi.org/10.1000/xyz123.',
    )
    expect(formatCitation(page, 'mla9').reference).toBe(
      'World Health Organization. “Mental health.” WHO, 17 June 2022, www.who.int/health-topics/mental-health. Accessed 5 Mar. 2024.',
    )
  })

  it('formats a video', () => {
    expect(formatCitation(video, 'mla9').reference).toBe(
      'TED. “How to learn.” YouTube, 9 Sept. 2019, www.youtube.com/watch?v=abc.',
    )
  })
})

describe('Chicago 17', () => {
  it('formats a book and a note', () => {
    const { reference, inText } = formatCitation(book, 'chicago17', { page: '12' })
    expect(reference).toBe(
      'Smith, John Paul, and Anna Doe. The art of testing. 2nd ed. London: Penguin, 2020.',
    )
    expect(inText).toBe('Smith and Doe, The art of testing, 12.')
  })

  it('formats an article', () => {
    expect(formatCitation(article, 'chicago17').reference).toBe(
      'Lee, Min-Jun. “Sleep and memory in students.” Journal of Learning 12, no. 3 (2021): 45–67. https://doi.org/10.1000/xyz123.',
    )
  })

  it('formats a web page and a video', () => {
    expect(formatCitation(page, 'chicago17').reference).toBe(
      'World Health Organization. “Mental health.” WHO. June 17, 2022. https://www.who.int/health-topics/mental-health.',
    )
    expect(formatCitation(video, 'chicago17').reference).toBe(
      'TED. “How to learn.” YouTube video. September 9, 2019. https://www.youtube.com/watch?v=abc.',
    )
  })
})

describe('Harvard', () => {
  it('formats a book', () => {
    const { reference, inText } = formatCitation(book, 'harvard', { page: '9' })
    expect(reference).toBe('Smith, J. P. and Doe, A. (2020) The art of testing. 2nd edn. London: Penguin.')
    expect(inText).toBe('(Smith and Doe, 2020, p. 9)')
  })

  it('formats an article and a web page', () => {
    expect(formatCitation(article, 'harvard').reference).toBe(
      'Lee, M.-J. (2021) ‘Sleep and memory in students’, Journal of Learning, 12(3), pp. 45–67. Available at: https://doi.org/10.1000/xyz123.',
    )
    expect(formatCitation(page, 'harvard').reference).toBe(
      'World Health Organization (2022) Mental health. Available at: https://www.who.int/health-topics/mental-health (Accessed: 5 March 2024).',
    )
  })

  it('handles missing dates', () => {
    expect(formatCitation({ ...page, published: {} }, 'harvard').inText).toBe(
      '(World Health Organization, no date)',
    )
  })
})

describe('formatCitation input', () => {
  it('rejects an empty title with a plain message', () => {
    expect(() => formatCitation({ ...book, title: '  ' }, 'apa7')).toThrow(ToolError)
  })

  it('escapes HTML in titles', () => {
    expect(formatCitation({ ...book, title: 'A <b> & B' }, 'apa7').referenceHtml).toContain(
      'A &lt;b&gt; &amp; B',
    )
  })
})

describe('sortSources', () => {
  it('sorts by first author, ignoring leading articles in titles', () => {
    const sorted = sortSources([page, { type: 'website', authors: [], title: 'The Zebra guide' }, book])
    expect(sorted.map((s) => s.title)).toEqual(['The art of testing', 'Mental health', 'The Zebra guide'])
  })
})

describe('export', () => {
  it('writes BibTeX', () => {
    expect(toBibtex(article)).toBe(
      [
        '@article{lee2021sleep,',
        '  author = {Lee, Min-Jun},',
        '  title = {Sleep and memory in students},',
        '  year = {2021},',
        '  journal = {Journal of Learning},',
        '  volume = {12},',
        '  number = {3},',
        '  pages = {45--67},',
        '  doi = {10.1000/xyz123}',
        '}',
      ].join('\n'),
    )
  })

  it('writes RIS', () => {
    const ris = toRis(article)
    expect(ris.startsWith('TY  - JOUR')).toBe(true)
    expect(ris).toContain('SP  - 45')
    expect(ris).toContain('EP  - 67')
    expect(ris.endsWith('ER  - ')).toBe(true)
  })
})

describe('sourceFromCrossref', () => {
  it('maps a journal article', () => {
    const source = sourceFromCrossref({
      type: 'journal-article',
      title: ['Deep sleep'],
      author: [{ given: 'Ada', family: 'Lovelace' }, { name: 'The Consortium' }],
      'container-title': ['Nature'],
      volume: '5',
      page: '1-9',
      DOI: '10.1/abc',
      issued: { 'date-parts': [[2020, 5]] },
    })
    expect(source).toMatchObject({
      type: 'journal',
      journal: 'Nature',
      volume: '5',
      pages: '1-9',
      published: { year: 2020, month: 5 },
    })
    expect(source.authors).toEqual([{ family: 'Lovelace', given: 'Ada' }, { organization: 'The Consortium' }])
  })

  it('throws when there is no title', () => {
    expect(() => sourceFromCrossref({})).toThrow(ToolError)
  })
})
