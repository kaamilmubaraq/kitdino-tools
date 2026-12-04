# pdf-sign

`signPdf(bytes, signatureImage, placements)` stamps a PNG or JPG picture of a signature on one or more pages.
Positions are in points from the top-left of the page as displayed; `scale` or `width` sets the size.
Drawing or typing the signature is the UI's job. This is a visual signature, not a cryptographic one.
Library: `@cantoo/pdf-lib` (MIT).
