/**
 * Lorem ipsum placeholder text. The word list is the classic vocabulary from Cicero's "De finibus"
 * (public domain). Pass a `seed` to get the same text every time.
 */
import { ToolError } from '../../shared/errors'
import { createRandom } from '../random'

export type LoremUnit = 'paragraphs' | 'sentences' | 'words' | 'list'

export interface LoremOptions {
  /** What to generate. Default `paragraphs`. */
  unit?: LoremUnit
  /** How many of that unit, 1 to 1000. Default 3. */
  count?: number
  /** Begin with "Lorem ipsum dolor sit amet". Default true. */
  startWithLorem?: boolean
  /** Same seed, same text. Leave out for random text. */
  seed?: number
}

const WORDS = (
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna ' +
  'aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute ' +
  'irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non ' +
  'proident sunt culpa qui officia deserunt mollit anim id est laborum sapien vitae mauris nec libero pretium felis ' +
  'ornare gravida tellus eget lectus vulputate nibh facilisis augue integer porta urna cursus massa tincidunt'
).split(' ')

const OPENING = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit'

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1)

/** Generates placeholder text. Throws a `ToolError` when `count` is outside 1 to 1000. */
export const generateLorem = (options: LoremOptions = {}): string => {
  const { unit = 'paragraphs', count = 3, startWithLorem = true, seed } = options
  if (!Number.isInteger(count) || count < 1 || count > 1000) {
    throw new ToolError('Choose a number between 1 and 1000.', 'lorem-count')
  }
  const random = createRandom(seed)
  const between = (min: number, max: number) => min + Math.floor(random() * (max - min + 1))
  const word = () => WORDS[between(0, WORDS.length - 1)]!
  let first = startWithLorem

  const sentence = (): string => {
    if (first) {
      first = false
      return `${OPENING}.`
    }
    const length = between(6, 14)
    const words = Array.from({ length }, word)
    const commaAt = length > 8 ? between(3, length - 3) : -1
    return `${capitalize(words.map((w, i) => (i === commaAt ? `${w},` : w)).join(' '))}.`
  }

  switch (unit) {
    case 'words': {
      const words = Array.from({ length: count }, word)
      if (startWithLorem)
        OPENING.toLowerCase()
          .replaceAll(',', '')
          .split(' ')
          .slice(0, count)
          .forEach((w, i) => {
            words[i] = w
          })
      return words.join(' ')
    }
    case 'sentences':
      return Array.from({ length: count }, sentence).join(' ')
    case 'list':
      return Array.from({ length: count }, () => `- ${sentence()}`).join('\n')
    default:
      return Array.from({ length: count }, () =>
        Array.from({ length: between(4, 7) }, sentence).join(' '),
      ).join('\n\n')
  }
}
