import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor, staffOrPublished } from '@/lib/access'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'
import { refreshAfterChange, refreshAfterDelete } from './hooks/refresh-site'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'publishedOn', '_status'],
  },
  access: {
    read: staffOrPublished,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  versions: { drafts: true, maxPerDoc: 20 },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'One question a buyer actually asks.' },
    },
    { name: 'summary', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'author',
          type: 'text',
          required: true,
          admin: { description: 'A named Biocare engineer or specialist.' },
        },
        { name: 'publishedOn', type: 'date', required: true },
        { name: 'reviewedOn', type: 'date' },
      ],
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'body', type: 'richText', required: true },
    { name: 'relatedProducts', type: 'relationship', relationTo: 'products', hasMany: true },
    seoField(),
    slugField('title'),
  ],
}
