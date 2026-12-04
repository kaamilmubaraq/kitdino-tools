import type { Block, DocumentModel, FontFamily, PlacedBlock, Run } from './layout'

export interface DocxOptions {
  /** Start each PDF page on a new Word page. Default true. */
  keepPageBreaks?: boolean
}

const FONTS: Record<FontFamily, string> = { sans: 'Arial', serif: 'Times New Roman', mono: 'Courier New' }

/** Points to the half-points Word uses for font sizes. */
const halfPoints = (points: number) => Math.max(2, Math.round(points * 2))
/** Points to the twentieths of a point (twips) Word uses for page sizes. */
const twips = (points: number) => Math.round(points * 20)
/** Points to the pixels (96 per inch) the image API expects. */
const pixels = (points: number) => Math.max(1, Math.round((points * 96) / 72))

/** Writes the document model as a .docx file. The `docx` library loads only when this runs. */
export async function writeDocx(model: DocumentModel, options: DocxOptions = {}): Promise<Uint8Array> {
  const keepPageBreaks = options.keepPageBreaks ?? true
  const docx = await import('docx')
  const {
    AlignmentType,
    BorderStyle,
    Document,
    HeadingLevel,
    ImageRun,
    LevelFormat,
    Packer,
    Paragraph,
    Table,
    TableCell,
    TableRow,
    TextRun,
    WidthType,
  } = docx

  const font = FONTS[model.family]
  const textRun = (run: Run, inHeading: boolean) =>
    new TextRun({
      text: run.text,
      ...(run.bold && !inHeading ? { bold: true } : {}),
      ...(run.italic ? { italics: true } : {}),
      ...(!inHeading && Math.abs(run.size - model.bodySize) > 0.6 ? { size: halfPoints(run.size) } : {}),
    })

  const levels = (format: 'bullet' | 'decimal') =>
    [0, 1, 2].map((level) => ({
      level,
      format: format === 'bullet' ? LevelFormat.BULLET : LevelFormat.DECIMAL,
      text: format === 'bullet' ? (['•', '◦', '▪'][level] as string) : `%${level + 1}.`,
      alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720 + level * 360, hanging: 360 } } },
    }))

  // Every ordered list restarts at 1, so each gets its own numbering instance.
  let orderedInstance = 0
  let inOrdered = false
  const headingLevel = {
    1: HeadingLevel.HEADING_1,
    2: HeadingLevel.HEADING_2,
    3: HeadingLevel.HEADING_3,
  } as const

  const children: (InstanceType<typeof Paragraph> | InstanceType<typeof Table>)[] = []
  let lastPage = model.blocks[0]?.page
  for (const [index, placed] of model.blocks.entries()) {
    const block: Block = placed.block
    const newPage = keepPageBreaks && index > 0 && placed.page !== lastPage
    lastPage = placed.page
    if (block.type !== 'list-item' || !block.ordered) inOrdered = false

    // Tables and pictures cannot carry a page break themselves, so they get a small paragraph first.
    const needsBreakParagraph = newPage && (block.type === 'table' || block.type === 'image')
    if (needsBreakParagraph) children.push(new Paragraph({ pageBreakBefore: true, spacing: { after: 0 } }))
    const pageBreakBefore = newPage && !needsBreakParagraph ? { pageBreakBefore: true } : {}

    switch (block.type) {
      case 'heading':
        children.push(
          new Paragraph({
            heading: headingLevel[block.level],
            ...(block.align === 'center' ? { alignment: AlignmentType.CENTER } : {}),
            ...pageBreakBefore,
            children: block.runs.map((run) => textRun(run, true)),
          }),
        )
        break
      case 'paragraph':
        children.push(
          new Paragraph({
            ...(block.align === 'center' ? { alignment: AlignmentType.CENTER } : {}),
            ...pageBreakBefore,
            children: block.runs.map((run) => textRun(run, false)),
          }),
        )
        break
      case 'list-item': {
        if (block.ordered && !inOrdered) orderedInstance++
        inOrdered = block.ordered
        children.push(
          new Paragraph({
            numbering: block.ordered
              ? { reference: 'ordered', level: block.level, instance: orderedInstance }
              : { reference: 'bullets', level: block.level },
            ...pageBreakBefore,
            children: block.runs.map((run) => textRun(run, false)),
          }),
        )
        break
      }
      case 'table': {
        const columns = Math.max(...block.rows.map((row) => row.length))
        const edge = { style: BorderStyle.SINGLE, size: 4, color: '999999' }
        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: edge,
              bottom: edge,
              left: edge,
              right: edge,
              insideHorizontal: edge,
              insideVertical: edge,
            },
            rows: block.rows.map(
              (row) =>
                new TableRow({
                  children: Array.from({ length: columns }, (_, column) => {
                    return new TableCell({
                      margins: { top: 40, bottom: 40, left: 80, right: 80 },
                      children: [new Paragraph({ children: [new TextRun({ text: row[column] ?? '' })] })],
                    })
                  }),
                }),
            ),
          }),
          // Word glues two tables together without a paragraph between them.
          new Paragraph({ spacing: { after: 0 } }),
        )
        break
      }
      case 'image':
        children.push(
          new Paragraph({
            ...pageBreakBefore,
            children: [
              new ImageRun({
                type: 'png',
                data: block.png,
                transformation: { width: pixels(block.width), height: pixels(block.height) },
              }),
            ],
          }),
        )
        break
    }
  }
  if (children.length === 0) children.push(new Paragraph({}))

  const headingStyle = (level: 1 | 2 | 3) => ({
    id: `Heading${level}`,
    name: `Heading ${level}`,
    basedOn: 'Normal',
    next: 'Normal',
    quickFormat: true,
    run: { font, size: halfPoints(model.headingSizes[level]), bold: true, color: '000000' },
    paragraph: { spacing: { before: level === 1 ? 360 : 240, after: 120 }, keepNext: true },
  })

  const document = new Document({
    creator: 'kitdino.com',
    title: 'Converted from PDF',
    styles: {
      default: {
        document: {
          run: { font, size: halfPoints(model.bodySize) },
          paragraph: { spacing: { after: 120, line: 276 } },
        },
      },
      paragraphStyles: [headingStyle(1), headingStyle(2), headingStyle(3)],
    },
    numbering: {
      config: [
        { reference: 'bullets', levels: levels('bullet') },
        { reference: 'ordered', levels: levels('decimal') },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: twips(model.pageWidth), height: twips(model.pageHeight) },
            margin: {
              top: twips(model.margin),
              bottom: twips(model.margin),
              left: twips(model.margin),
              right: twips(model.margin),
            },
          },
        },
        children,
      },
    ],
  })
  return new Uint8Array(await Packer.toArrayBuffer(document))
}

export type { PlacedBlock }
