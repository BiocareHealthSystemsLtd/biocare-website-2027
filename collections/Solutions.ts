import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor, staffOrPublished } from '@/lib/access'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'
import { refreshAfterChange, refreshAfterDelete } from './hooks/refresh-site'

const isPackage = (data: { type?: string } | undefined) => data?.type === 'package'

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
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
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
    {
      name: 'suits',
      label: 'Who it suits',
      type: 'text',
      admin: { condition: isPackage },
    },
    {
      name: 'contents',
      label: 'What is in the package',
      type: 'array',
      labels: { singular: 'Item', plural: 'Items' },
      admin: { condition: isPackage },
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      name: 'included',
      label: 'Delivery and service included',
      type: 'textarea',
      admin: { condition: isPackage },
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'equipment',
      label: 'Equipment by facility level',
      type: 'array',
      labels: { singular: 'Level', plural: 'Levels' },
      admin: { condition: (data) => !isPackage(data) },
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
