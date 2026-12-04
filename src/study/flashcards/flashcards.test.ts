import { ToolError } from '@kitdino/tools/shared/errors'
import {
  formatInterval,
  newFlashcard,
  parseDeckCsv,
  previewReview,
  reviewFlashcard,
  reviveSchedule,
  studyQueue,
} from './index'

const now = new Date('2026-03-01T09:00:00Z')

describe('scheduling', () => {
  it('makes new cards that are due now', async () => {
    const card = await newFlashcard(' Capital of France ', 'Paris', now)
    expect(card).toMatchObject({ front: 'Capital of France', back: 'Paris' })
    expect(card.schedule.lastReviewAt).toBeNull()
    expect(card.schedule.dueAt).toEqual(now)
  })

  it('pushes a card out further after a better answer', async () => {
    const card = await newFlashcard('a', 'b', now)
    const again = await reviewFlashcard(card, 'again', now)
    const good = await reviewFlashcard(card, 'good', now)
    const easy = await reviewFlashcard(card, 'easy', now)
    expect(again.due.getTime()).toBeLessThan(good.due.getTime())
    expect(good.due.getTime()).toBeLessThanOrEqual(easy.due.getTime())
    expect(good.card.schedule.reps).toBe(1)
    expect(card.schedule.reps).toBe(0)
  })

  it('previews all four buttons in order', async () => {
    const card = await newFlashcard('a', 'b', now)
    const preview = await previewReview(card, now)
    expect(preview.again.getTime()).toBeLessThanOrEqual(preview.hard.getTime())
    expect(preview.good.getTime()).toBeLessThanOrEqual(preview.easy.getTime())
  })

  it('survives a trip through JSON', async () => {
    const card = await newFlashcard('a', 'b', now)
    const reviewed = (await reviewFlashcard(card, 'good', now)).card
    const stored = JSON.parse(JSON.stringify(reviewed.schedule))
    const revived = { ...reviewed, schedule: reviveSchedule(stored) }
    const later = new Date(now.getTime() + 86_400_000)
    expect((await reviewFlashcard(revived, 'good', later)).card.schedule.reps).toBe(2)
  })

  it('rejects empty cards and silly retention', async () => {
    await expect(newFlashcard('', 'b')).rejects.toThrow(ToolError)
    const card = await newFlashcard('a', 'b', now)
    await expect(reviewFlashcard(card, 'good', now, { desiredRetention: 0.2 })).rejects.toThrow(ToolError)
  })
})

describe('studyQueue', () => {
  it('lists due cards oldest first, then a limited number of new cards', async () => {
    const fresh = await Promise.all([1, 2, 3].map((n) => newFlashcard(`n${n}`, 'x', now)))
    const seen = (await reviewFlashcard(await newFlashcard('old', 'x', now), 'good', now)).card
    const later = new Date(now.getTime() + 30 * 86_400_000)
    const queue = studyQueue([...fresh, seen], later, { newLimit: 2 })
    expect(queue.map((card) => card.front)).toEqual(['old', 'n1', 'n2'])
    expect(studyQueue([seen], now)).toEqual([])
  })
})

describe('formatInterval', () => {
  it.each([
    [0, 'now'],
    [10 * 60_000, '10 min'],
    [5 * 3_600_000, '5 h'],
    [86_400_000, '1 day'],
    [3 * 86_400_000, '3 days'],
    [90 * 86_400_000, '3 months'],
    [730 * 86_400_000, '2 years'],
  ])('%s ms is %s', (ms, label) => expect(formatInterval(new Date(now.getTime() + ms), now)).toBe(label))
})

describe('parseDeckCsv', () => {
  it('reads comma and tab separated decks, quotes and a header', async () => {
    expect(await parseDeckCsv('front,back\n"Hello, there",Bonjour\ncat,chat')).toEqual({
      cards: [
        { front: 'Hello, there', back: 'Bonjour' },
        { front: 'cat', back: 'chat' },
      ],
      skipped: 0,
    })
    expect((await parseDeckCsv('#separator:tab\ndog\tchien')).cards).toEqual([
      { front: 'dog', back: 'chien' },
    ])
  })

  it('skips incomplete rows and handles empty files', async () => {
    expect(await parseDeckCsv('a,b\nonly front,\n,only back')).toMatchObject({
      cards: [{ front: 'a', back: 'b' }],
      skipped: 2,
    })
    expect(await parseDeckCsv('')).toEqual({ cards: [], skipped: 0 })
  })
})
