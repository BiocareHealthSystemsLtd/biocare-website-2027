import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isAdminOrEditor } from '@/lib/access'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'
import { refreshAfterChange, refreshAfterDelete } from './hooks/refresh-site'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'department', 'slug'],
    description: 'Equipment categories, and ranges of consumables such as hematology reagents.',
  },
  access: { read: anyone, create: isAdminOrEditor, update: isAdminOrEditor, delete: isAdmin },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'equipment',
      options: [
        { label: 'Equipment category', value: 'equipment' },
        { label: 'Consumables range', value: 'consumables' },
      ],
    },
    {
      name: 'department',
      label: 'Menu group',
      type: 'select',
      options: [
        { label: 'Laboratory', value: 'laboratory' },
        { label: 'Imaging', value: 'imaging' },
        { label: 'Theatre and ICU', value: 'theatre-icu' },
        { label: 'Maternity', value: 'maternity' },
        { label: 'Furniture', value: 'furniture' },
        { label: 'Dental', value: 'dental' },
      ],
    },
    {
      name: 'intro',
      type: 'textarea',
      admin: { description: 'One or two sentences shown under the title.' },
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'items',
      label: 'Items without a page of their own',
      type: 'array',
      labels: { singular: 'Item', plural: 'Items' },
      admin: { description: 'Listed on the page by name, so buyers and Google can find them.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'code', type: 'text' },
            { name: 'packSize', type: 'text' },
          ],
        },
        {
          name: 'compatibleWith',
          label: 'Compatible machines',
          type: 'relationship',
          relationTo: 'products',
          hasMany: true,
        },
      ],
    },
    seoField(),
    slugField('title'),
  ],
}
