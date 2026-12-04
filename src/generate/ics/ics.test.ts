import { ToolError } from '@kitdino/tools/shared/errors'
import { buildIcsEvent } from './index'

const now = new Date('2026-12-04T09:00:00Z')

describe('buildIcsEvent', () => {
  it('builds a timed event with CRLF lines', () => {
    const ics = buildIcsEvent({
      title: 'Team sync; weekly',
      start: new Date('2026-12-10T15:00:00Z'),
      end: new Date('2026-12-10T16:30:00Z'),
      description: 'Agenda:\n1, 2',
      location: 'Room 4',
      reminderMinutes: 15,
      repeat: { frequency: 'WEEKLY', count: 4 },
      uid: 'abc@kitdino.com',
      now,
    })
    expect(ics.split('\r\n')).toEqual([
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//kitdino.com//Calendar Event//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:abc@kitdino.com',
      'DTSTAMP:20261204T090000Z',
      'DTSTART:20261210T150000Z',
      'DTEND:20261210T163000Z',
      'SUMMARY:Team sync\\; weekly',
      'DESCRIPTION:Agenda:\\n1\\, 2',
      'LOCATION:Room 4',
      'RRULE:FREQ=WEEKLY;COUNT=4',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Team sync\\; weekly',
      'TRIGGER:-PT15M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ])
  })

  it('builds an all-day event that ends the next day, and a default one-hour event', () => {
    const allDay = buildIcsEvent({ title: 'Holiday', start: new Date('2026-12-25'), allDay: true, now })
    expect(allDay).toContain('DTSTART;VALUE=DATE:20261225\r\nDTEND;VALUE=DATE:20261226')
    const timed = buildIcsEvent({ title: 'Call', start: new Date('2026-12-25T10:00:00Z'), now })
    expect(timed).toContain('DTEND:20261225T110000Z')
    expect(timed).toMatch(/UID:[0-9a-f-]{36}@kitdino\.com/)
  })

  it('folds long lines at 75 bytes without splitting characters', () => {
    const ics = buildIcsEvent({ title: 'é'.repeat(100), start: new Date('2026-12-25T10:00:00Z'), now })
    for (const line of ics.split('\r\n'))
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75)
    const unfolded = ics.replace(/\r\n /g, '')
    expect(unfolded).toContain(`SUMMARY:${'é'.repeat(100)}`)
  })

  it('rejects missing titles and bad times', () => {
    const start = new Date('2026-12-25T10:00:00Z')
    expect(() => buildIcsEvent({ title: ' ', start })).toThrowError(ToolError)
    expect(() => buildIcsEvent({ title: 'x', start: new Date('nope') })).toThrowError(ToolError)
    expect(() => buildIcsEvent({ title: 'x', start, end: start })).toThrowError(/after it starts/)
  })
})
