import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor, staffOrPublished } from '@/lib/access'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'

export const Solutions: CollectionConfig = {
  slug: 'solutions',
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', '_status'],
    description: 'Departments, facility types and ready-made packages.',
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
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'department',
      options: [
        { label: 'Department', value: 'department' },
        { label: 'Facility type', value: 'facility' },
        { label: 'Package', value: 'package' },
      ],
    },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'equipment',
      label: 'Equipment by facility level',
      type: 'array',
      labels: { singular: 'Level', plural: 'Levels' },
      fields: [
        {
          name: 'level',
          type: 'select',
          required: true,
          options: [
            { label: 'Dispensary (level 2)', value: 'level-2' },
            { label: 'Health centre (level 3)', value: 'level-3' },
            { label: 'Level 4 hospital', value: 'level-4' },
            { label: 'Level 5 hospital', value: 'level-5' },
          ],
        },
        { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true },
      ],
    },
    { name: 'body', type: 'richText' },
    seoField(),
    slugField('title'),
  ],
}
