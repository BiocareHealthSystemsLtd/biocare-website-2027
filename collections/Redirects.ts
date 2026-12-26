import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/lib/access'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  admin: {
    group: 'Settings',
    useAsTitle: 'from',
    defaultColumns: ['from', 'to'],
    description:
      'Sends an old address permanently (301) to its new page. Starts working when the old site is migrated in phase 5.',
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    {
      name: 'from',
      label: 'Old path',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'For example /products?product=dymind-dh36' },
      validate: (value: string | null | undefined) =>
        value?.startsWith('/') || 'Start the path with /, without the domain name.',
    },
    {
      name: 'to',
      label: 'New path',
      type: 'text',
      required: true,
      admin: { description: 'For example /equipment/hematology-analyzers/dymind-dh36' },
      validate: (value: string | null | undefined, { siblingData }: { siblingData: object }) => {
        if (!value?.startsWith('/')) return 'Start the path with /, without the domain name.'
        if ('from' in siblingData && siblingData.from === value) {
          return 'The new path must be different from the old one.'
        }
        return true
      },
    },
  ],
}
