import { set, type FieldErrors, type FieldValues, type Resolver } from 'react-hook-form'
import type { z } from 'zod'

/** Lets React Hook Form check fields with the same Zod schema the server uses. */
export function schemaResolver<Input extends FieldValues, Output extends FieldValues>(
  schema: z.ZodType<Output, Input>,
): Resolver<Input, unknown, Output> {
  return async (values) => {
    const result = schema.safeParse(values)
    if (result.success) return { values: result.data, errors: {} }

    const errors: FieldErrors<Input> = {}
    const seen = new Set<string>()
    for (const { path, message, code } of result.error.issues) {
      const name = path.join('.')
      if (seen.has(name)) continue
      seen.add(name)
      set(errors, name, { type: code, message })
    }
    return { values: {}, errors }
  }
}
