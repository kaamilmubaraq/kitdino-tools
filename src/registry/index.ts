import { categories } from './categories'
import { byPopularity } from './popularity'
import { calcTools } from './tools/calc'
import { colorTools } from './tools/color'
import { convertTools } from './tools/convert'
import { devTools } from './tools/dev'
import { generateTools } from './tools/generate'
import { imageTools } from './tools/image'
import { latexTools } from './tools/latex'
import { mediaTools } from './tools/media'
import { pdfTools } from './tools/pdf'
import { privacyTools } from './tools/privacy'
import { studyTools } from './tools/study'
import { timeTools } from './tools/time'
import { writingTools } from './tools/writing'
import type { CategoryId, Tool } from './types'

export * from './types'
export { categories }

export const tools: readonly Tool[] = [
  ...pdfTools,
  ...imageTools,
  ...mediaTools,
  ...convertTools,
  ...writingTools,
  ...latexTools,
  ...studyTools,
  ...calcTools,
  ...devTools,
  ...colorTools,
  ...generateTools,
  ...privacyTools,
  ...timeTools,
]

/** Tools people can see: everything except `soon`. */
export const listedTools = tools.filter((tool) => tool.status !== 'soon')

/** A category's tools, the most popular first. */
export const toolsIn = (category: CategoryId) =>
  byPopularity(
    category,
    listedTools.filter((tool) => tool.category === category),
  )

export const toolBySlug = (slug: string) => tools.find((tool) => tool.slug === slug)

/** Tools that take a given file, for the "drop any file" router. */
export const toolsForFile = (file: { name: string; type: string }) => {
  const extension = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`
  return listedTools.filter((tool) =>
    tool.accepts?.some((accepted) =>
      accepted.startsWith('.')
        ? accepted === extension
        : accepted.endsWith('/*')
          ? file.type.startsWith(accepted.slice(0, -1))
          : accepted === file.type,
    ),
  )
}
