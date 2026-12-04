import type { Category } from './types'

/** Categories in the order students reach for them. */
export const categories: readonly Category[] = [
  { id: 'pdf', name: 'PDF', blurb: 'Merge, split, compress and sign PDFs' },
  { id: 'image', name: 'Image', blurb: 'Convert, compress, resize and clean up photos' },
  { id: 'media', name: 'Video & Audio', blurb: 'Trim, convert and compress video and sound' },
  { id: 'convert', name: 'Convert & Archive', blurb: 'Change formats and zip or unzip files' },
  { id: 'writing', name: 'Writing', blurb: 'Count, compare, format and cite text' },
  { id: 'latex', name: 'LaTeX', blurb: 'Write, compile and preview LaTeX in your browser' },
  { id: 'study', name: 'Study', blurb: 'Grades, flashcards and study helpers' },
  { id: 'calc', name: 'Calculators', blurb: 'Maths, units, percentages and dates' },
  { id: 'dev', name: 'Dev & Data', blurb: 'JSON, encoders, hashes and more' },
  { id: 'color', name: 'Color & Design', blurb: 'Pick, convert and check colours' },
  { id: 'generate', name: 'QR & Generators', blurb: 'QR codes, invoices and random pickers' },
  { id: 'privacy', name: 'Privacy & Security', blurb: 'Passwords and private files' },
  { id: 'time', name: 'Time & Focus', blurb: 'Timers, time zones and notes' },
]
