# text-extract

Pull emails, links, numbers, hashtags, @mentions and phone numbers out of text.

## How it works

One regular expression per kind, with link and phone tidying.

## Library

None.

## Limits

Phone numbers must have 7 to 15 digits. Patterns favour few false positives over catching every odd format.

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
