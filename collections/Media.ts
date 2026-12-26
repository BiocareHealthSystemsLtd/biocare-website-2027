import type { CollectionConfig } from 'payload'

import { isAdminOrEditor } from '@/lib/access'
import { refreshAfterChange, refreshAfterDelete } from './hooks/refresh-site'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'File', plural: 'Photos and files' },
  admin: { group: 'Content', useAsTitle: 'alt' },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf'],
  },
  fields: [
    {
      name: 'alt',
      label: 'Description (alt text)',
      type: 'text',
      required: true,
      admin: {
        description: 'Name the model and the view, for example "Dymind DH36, front view".',
      },
    },
  ],
}
