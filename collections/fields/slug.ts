import type { FieldAccess, TextField } from 'payload'

import { slugify } from '@/lib/slug'

type FieldRules = { create?: FieldAccess; update?: FieldAccess }

/** The last part of the page address, made from another field when left empty. */
export function slugField(source: string, access?: FieldRules): TextField {
  return {
    name: 'slug',
    label: 'Web address',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    access,
    admin: {
      position: 'sidebar',
      description:
        'Made from the name if left empty. Do not change it once the page is live; ask IT, because the old address needs a redirect.',
    },
    hooks: {
      beforeValidate: [
        ({ value, data }) => {
          const text = value || data?.[source]
          return typeof text === 'string' && text ? slugify(text) : value
        },
      ],
    },
  }
}
