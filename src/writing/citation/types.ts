/** Data model for citations. Every field is plain text or numbers; the UI fills these from a form. */

/** A person. `given` may hold a full first and middle name ("Jean-Paul Marie"). */
export interface Person {
  family: string
  given?: string
}

/** A group author such as "World Health Organization". */
export interface Organization {
  organization: string
}

export type Contributor = Person | Organization

/** A date that may be known only to the year or month. `month` is 1 to 12. */
export interface PartialDate {
  year?: number
  month?: number
  day?: number
}

interface SourceBase {
  /** Authors in the order they appear on the source. Leave empty when there is none. */
  authors: Contributor[]
  title: string
  /** When it was published or posted. */
  published?: PartialDate
  url?: string
  /** When you read it. Used for web pages. */
  accessed?: PartialDate
}

export interface BookSource extends SourceBase {
  type: 'book'
  publisher: string
  /** City of publication, used by Chicago and Harvard. */
  place?: string
  /** "2nd", "Revised" ... without the word "edition". */
  edition?: string
  doi?: string
}

export interface WebsiteSource extends SourceBase {
  type: 'website'
  /** The website's name ("BBC News"). */
  siteName?: string
}

export interface JournalSource extends SourceBase {
  type: 'journal'
  /** Name of the journal. `title` is the article title. */
  journal: string
  volume?: string
  issue?: string
  /** "45-67" or "45". */
  pages?: string
  doi?: string
}

export interface VideoSource extends SourceBase {
  type: 'video'
  /** Where it is hosted. Default "YouTube". */
  platform?: string
}

export type CitationSource = BookSource | WebsiteSource | JournalSource | VideoSource

export type CitationStyle = 'apa7' | 'mla9' | 'chicago17' | 'harvard'

export interface CitationOptions {
  /** A page or page range to add to the in-text citation ("45", "45-47"). */
  page?: string
}

export interface FormattedCitation {
  /** Reference list entry as plain text. */
  reference: string
  /** The same entry as HTML: italics become `<em>`, everything else is escaped. */
  referenceHtml: string
  /** The short citation to put in the body of the text. */
  inText: string
}
