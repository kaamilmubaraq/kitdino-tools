# pomodoro

Pomodoro timer as a pure state machine.

## How it works

Stores when a phase ends, not a tick count, so a throttled background tab stays correct. Call `tick` about once a second.

## Library

None.

## Limits

Sound and notifications are the page's job.

Usage: `import { ... } from '@kitdino/tools/time'`. Tests sit next to the code.
