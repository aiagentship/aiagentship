// Describe a zod schema as a plain JSON shape the model can copy exactly.
//
// The system prompts say "match the given schema" but prompts are hand-written
// strings; without the exact field names a model invents its own structure.
// This walks the zod tree and emits a concrete example shape, which
// `generate()` appends to the system message of every call.
//
// Convention: a key suffixed with "?" is optional (the model may omit it).
// Handles the zod constructs our schemas use: object, array, string, number,
// boolean, literal, enum, union, record, optional/nullable/default, effects
// (refinements) and lazy. Unknown constructs degrade to `unknown` rather than
// throwing, so a new schema type can never break generation.

import type { z } from 'zod'

type ZodDef = {
  typeName?: string
  schema?: unknown
  innerType?: unknown
  shape?: () => Record<string, z.ZodTypeAny>
  type?: z.ZodTypeAny
  values?: readonly string[]
  options?: z.ZodTypeAny[]
  value?: unknown
  valueType?: z.ZodTypeAny
}

const def = (schema: unknown): ZodDef =>
  ((schema as { _def?: ZodDef })._def ?? {}) as ZodDef

/** Unwrap wrappers that do not change the underlying shape, noting optionality. */
function unwrap(schema: z.ZodTypeAny): { base: z.ZodTypeAny; optional: boolean } {
  let current = schema
  let optional = false
  for (let depth = 0; depth < 10; depth += 1) {
    const typeName = def(current).typeName
    if (typeName === 'ZodOptional' || typeName === 'ZodDefault') {
      optional = true
      current = def(current).innerType as z.ZodTypeAny
    } else if (typeName === 'ZodNullable') {
      current = def(current).innerType as z.ZodTypeAny
    } else if (typeName === 'ZodEffects') {
      current = def(current).schema as z.ZodTypeAny
    } else {
      break
    }
    if (!current) break
  }
  return { base: current, optional }
}

function shapeOf(schema: z.ZodTypeAny): unknown {
  const { base } = unwrap(schema)
  const d = def(base)

  switch (d.typeName) {
    case 'ZodObject': {
      const shape = d.shape?.() ?? {}
      const result: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(shape)) {
        const inner = unwrap(value)
        result[`${key}${inner.optional ? '?' : ''}`] = shapeOf(value)
      }
      return result
    }
    case 'ZodArray':
      return [d.type ? shapeOf(d.type) : 'unknown']
    case 'ZodString':
      return 'string'
    case 'ZodNumber':
      return 'number'
    case 'ZodBoolean':
      return 'boolean'
    case 'ZodLiteral':
      return JSON.stringify(d.value ?? null)
    case 'ZodEnum':
      return d.values?.length ? d.values.map((value) => JSON.stringify(value)).join(' | ') : 'string'
    case 'ZodUnion':
      return d.options?.length ? d.options.map((option) => shapeOf(option)) : 'unknown'
    case 'ZodRecord':
      return { '<key>': d.valueType ? shapeOf(d.valueType) : 'unknown' }
    case 'ZodLazy':
      try {
        return d.schema ? shapeOf(d.schema as z.ZodTypeAny) : 'unknown'
      } catch {
        return 'unknown'
      }
    case 'ZodAny':
    case 'ZodUnknown':
      return 'unknown'
    default:
      return 'unknown'
  }
}

/** A plain-object example of the schema, or a wrapper for non-object roots. */
export function describeShape(schema: z.ZodTypeAny): Record<string, unknown> {
  try {
    const shape = shapeOf(schema)
    if (shape && typeof shape === 'object' && !Array.isArray(shape)) {
      return shape as Record<string, unknown>
    }
    return { value: shape }
  } catch {
    return { note: 'schema description unavailable; follow the prompt' }
  }
}

/** The block appended to the system message of every generation. */
export function shapeBlock(schema: z.ZodTypeAny): string {
  return [
    '',
    'REQUIRED JSON SHAPE — use these exact field names and nesting:',
    // Compact JSON: the shape travels inside every call, and Groq charges the
    // prompt against a tight per-minute window.
    JSON.stringify(describeShape(schema)),
    'A "?" suffix marks an optional key: omit it when you have nothing, never rename it.',
  ].join('\n')
}
