# markdown

Markdown to sanitised HTML, heading ids, table of contents and link extraction.

## How it works

markdown-it renders with raw HTML escaped. DOMPurify cleans the result when a browser DOM exists. With `allowHtml` and no DOM the call throws instead of returning unclean HTML.

## Library

markdown-it (MIT), DOMPurify (Apache-2.0 or MPL-2.0; we use it under Apache-2.0).

## Limits

No syntax highlighting or math. Tables, strikethrough and linkify are on.

Usage: `import { ... } from '@kitdino/tools/writing'`. Tests sit next to the code.
