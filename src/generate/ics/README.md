# ics

Makes a calendar event file (`.ics`, RFC 5545) that opens in Google, Apple and Outlook Calendar. No library.

- `buildIcsEvent({ title, start, end, allDay, description, location, url, reminderMinutes, repeat })`.
- Times are written in UTC (`...Z`), so every calendar shows them in the viewer's own zone. All-day events use dates only.
- Text is escaped and long lines are folded at 75 bytes, as the standard requires.
