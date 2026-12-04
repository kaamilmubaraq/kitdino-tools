import { parseJson } from './format'

/** A simplified type of a JSON value, merged across array items. */
type Shape =
  | { kind: 'string' | 'number' | 'boolean' | 'null' | 'never' }
  | { kind: 'array'; item: Shape }
  | { kind: 'object'; props: Map<string, { shape: Shape; optional: boolean }> }
  | { kind: 'union'; members: Shape[] }

function infer(value: unknown): Shape {
  if (value === null) return { kind: 'null' }
  if (Array.isArray(value)) return { kind: 'array', item: value.map(infer).reduce(merge, { kind: 'never' }) }
  if (typeof value === 'object') {
    const props = new Map(
      Object.entries(value).map(([key, child]) => [key, { shape: infer(child), optional: false }]),
    )
    return { kind: 'object', props }
  }
  return { kind: typeof value === 'number' ? 'number' : typeof value === 'boolean' ? 'boolean' : 'string' }
}

/** Combines two shapes into one that describes both. */
function merge(a: Shape, b: Shape): Shape {
  if (a.kind === 'never') return b
  if (b.kind === 'never') return a
  if (a.kind === b.kind && a.kind !== 'array' && a.kind !== 'object' && a.kind !== 'union') return a
  if (a.kind === 'array' && b.kind === 'array') return { kind: 'array', item: merge(a.item, b.item) }
  if (a.kind === 'object' && b.kind === 'object') {
    const props = new Map<string, { shape: Shape; optional: boolean }>()
    for (const key of new Set([...a.props.keys(), ...b.props.keys()])) {
      const left = a.props.get(key)
      const right = b.props.get(key)
      props.set(key, {
        shape: left && right ? merge(left.shape, right.shape) : (left ?? right)!.shape,
        optional: !left || !right || left.optional || right.optional,
      })
    }
    return { kind: 'object', props }
  }
  const members: Shape[] = []
  for (const shape of [a, b]) {
    for (const member of shape.kind === 'union' ? shape.members : [shape]) {
      const index = members.findIndex((existing) => existing.kind === member.kind)
      if (index === -1) members.push(member)
      else members[index] = merge(members[index]!, member)
    }
  }
  return members.length === 1 ? members[0]! : { kind: 'union', members }
}

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/

function render(shape: Shape, level: number): string {
  const pad = '  '.repeat(level)
  switch (shape.kind) {
    case 'never':
      return 'unknown'
    case 'array': {
      const item = render(shape.item, level)
      return shape.item.kind === 'union' ? `(${item})[]` : `${item}[]`
    }
    case 'union':
      return shape.members.map((member) => render(member, level)).join(' | ')
    case 'object': {
      if (shape.props.size === 0) return 'Record<string, never>'
      const lines = [...shape.props].map(([key, { shape: child, optional }]) => {
        const name = IDENTIFIER.test(key) ? key : JSON.stringify(key)
        return `${pad}  ${name}${optional ? '?' : ''}: ${render(child, level + 1)}`
      })
      return `{\n${lines.join('\n')}\n${pad}}`
    }
    default:
      return shape.kind
  }
}

export interface JsonToTypeScriptOptions {
  /** Name of the generated type. Default `Root`. */
  rootName?: string
  /** `interface` (default) or `type`. Interfaces are used only when the root is an object. */
  style?: 'interface' | 'type'
}

/** Writes TypeScript types for a JSON sample. Keys missing from some array items become optional. */
export function jsonToTypeScript(jsonText: string, options: JsonToTypeScriptOptions = {}): string {
  const { rootName = 'Root', style = 'interface' } = options
  const name = rootName.replace(/[^A-Za-z0-9_$]/g, '') || 'Root'
  const shape = infer(parseJson(jsonText))
  const body = render(shape, 0)
  return shape.kind === 'object' && style === 'interface' && shape.props.size > 0
    ? `export interface ${name} ${body}\n`
    : `export type ${name} = ${body}\n`
}
