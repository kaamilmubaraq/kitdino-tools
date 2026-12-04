# word-to-pdf

Turns a Word `.docx` file into a PDF in the browser. Nothing is uploaded.

- `index.ts` options, file checks, HTML into blocks (paragraphs, headings, lists, tables, pictures), print page (pure, tested)
- `layout.ts` puts blocks on pages: line breaking, table splitting across pages, headings kept with the next block (pure, tested)
- `web.ts` mammoth (docx to HTML), picture decoding, drawing the PDF with pdf-lib
- `worker.ts` all of that off the main thread, through Comlink

## Two routes, one chosen

1. **Direct.** mammoth turns the document into clean HTML, `htmlToBlocks` reads it, `layoutDocument` places it, and
   pdf-lib draws real PDF text (selectable, searchable) with the 14 standard PDF fonts and link annotations.
   Small, quick and the same on every device. This is the default.
2. **Print.** `printDocument` builds a complete page with a print stylesheet. The page shows it in a sandboxed
   frame and the person saves it from the browser's print dialog. The browser draws it with its own fonts, so every
   script works (Arabic, Japanese, emoji), but the person has to finish in a dialog and the result differs by browser.

Direct was chosen as the default because the result is a ready file with no dialog, and the text stays real text.
The print route is offered for documents the standard fonts cannot draw.

## Libraries and licences

| Library            | Licence      | Used for                                                     |
| ------------------ | ------------ | ------------------------------------------------------------ |
| `mammoth`          | BSD-2-Clause | Reading the `.docx` into HTML (images as data URIs)          |
| `htmlparser2`      | MIT          | Reading that HTML into blocks                                |
| `@cantoo/pdf-lib`  | MIT          | Writing the PDF                                              |
| `comlink`          | Apache-2.0   | Worker calls                                                 |
| PDF standard fonts | none needed  | Helvetica, Times and Courier are built into every PDF reader |

## Limits

- mammoth keeps structure, not looks: fonts, colours, text alignment, columns, headers, footers and text boxes are not
  carried over. The person picks the font family and size once for the whole document.
- The standard fonts cover Western European text (WinAnsi). Look-alike characters are replaced (curly quotes, dashes);
  other characters become "?" and the result lists them. Use the print route for those documents.
- Pictures in PNG and JPEG are embedded as they are; other formats go through a canvas. EMF and WMF pictures are skipped
  and counted.
- Old `.doc` files are not supported; the tool asks for a re-save as `.docx`. Files over 60 MB are refused.
