# kitdino tools

The engines behind most of the tools on [kitdino.com](https://kitdino.com): free browser tools for PDFs, images, video, writing,
study, maths and code. Every engine runs on your device. Nothing is uploaded.

## What is here

- `src/<category>/<engine>/`: one engine per job, pure TypeScript with typed inputs and outputs, tests beside it.
- `src/registry/`: every tool page on kitdino.com and the engine and mode it opens.
- [`ENGINES.md`](ENGINES.md): how an engine is built, and the rules every engine follows.

The website's design, brand and app code are not part of this repository.

## Use it

```bash
pnpm install
pnpm test
```

```ts
import { countText } from '@kitdino/tools/writing/text-stats'

countText('Hello there. How are you?').words // 5
```

## Licence

[PolyForm Noncommercial 1.0.0](LICENSE.md). You may read, change, self-host and use this code for any
non-commercial purpose: personal use, study, research, hobby projects, schools and charities.
Commercial use is not allowed. Third-party code is credited in [NOTICE.md](NOTICE.md).
