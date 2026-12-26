import { revalidatePath } from 'next/cache'
import type { GlobalConfig } from 'payload'

import { anyone, isAdmin } from '@/lib/access'

export const Company: GlobalConfig = {
  slug: 'company',
  label: 'Licences, team and clients',
  admin: {
    group: 'Settings',
    description: 'Shown on the About page. A part left empty does not appear on the site.',
  },
  access: { read: anyone, update: isAdmin },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidatePath('/', 'layout')
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'licences',
      label: 'Licences and documents',
      type: 'array',
      labels: { singular: 'Document', plural: 'Documents' },
      admin: { description: 'Only documents management agrees to show the public.' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              admin: { description: 'For example "Pharmacy and Poisons Board licence".' },
            },
            { name: 'number', type: 'text', required: true },
            { name: 'validUntil', type: 'date' },
          ],
        },
        { name: 'file', label: 'PDF', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'team',
      type: 'array',
      labels: { singular: 'Person', plural: 'People' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'role', type: 'text', required: true },
          ],
        },
        { name: 'photo', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'clients',
      type: 'array',
      labels: { singular: 'Client', plural: 'Clients' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'county', type: 'text' },
            { name: 'supplied', label: 'What we supplied', type: 'text' },
          ],
        },
        {
          name: 'permission',
          label: 'The client agreed in writing to be named here',
          type: 'checkbox',
          required: true,
          validate: (value: boolean | null | undefined) =>
            value === true || 'Get the client’s permission before naming them.',
        },
      ],
    },
  ],
}
