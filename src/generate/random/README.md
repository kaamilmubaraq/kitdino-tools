# random

Fair randomisers: picker, wheel, numbers, dice, coin and team splitter.

- Every draw uses `crypto.getRandomValues` through the shared unbiased helpers in `privacy/password/secure-random.ts` (rejection sampling, Fisher-Yates), never `Math.random`.
- `spinWheel` chooses the winner first (weighted by slice size), then returns the rotation that lands the pointer inside that slice, so animation never changes the odds.
- `rollDice('3d8+1d4-2')`, `flipCoins(n)`, `randomNumbers({ min, max, count, unique, decimals })`, `pickRandom`, `splitIntoTeams`, `parseEntries`.
- No library.
