import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '@/lib/access'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'
import { refreshAfterChange, refreshAfterDelete } from './hooks/refresh-site'

export const Brands: CollectionConfig = {
  slug: 'brands',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'name',
    defaultColumns: ['name', 'authorised', 'slug'],
  },
  access: { read: anyone, create: isAdminOrEditor, update: isAdminOrEditor, delete: isAdmin },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'authorised',
      label: 'Biocare is an authorised distributor',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Tick only if we hold the authorisation letter and may say so.' },
    },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'intro', type: 'textarea' },
    seoField(),
    slugField('name'),
  ],
}
