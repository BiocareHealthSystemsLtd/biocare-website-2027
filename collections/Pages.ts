import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor, staffOrPublished } from '@/lib/access'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status'],
    description: 'Text pages such as the privacy policy and terms.',
  },
  access: {
    read: staffOrPublished,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'body', type: 'richText', required: true },
    seoField(),
    slugField('title'),
  ],
}
