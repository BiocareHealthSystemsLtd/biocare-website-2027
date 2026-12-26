import { APIError, type CollectionConfig } from 'payload'

import {
  hasRole,
  isAdmin,
  isAdminOrEditor,
  isAdminOrEditorField,
  isAdminOrEngineerField,
  isCatalogueStaff,
  staffOrPublished,
} from '@/lib/access'
import { resolveSignOff } from '@/lib/catalogue/sign-off'
import { seoField } from './fields/seo'
import { slugField } from './fields/slug'
import { refreshAfterChange, refreshAfterDelete } from './hooks/refresh-site'

// Engineers open products to correct and sign specs; every other field is for editors.
const editorsOnly = { create: isAdminOrEditorField, update: isAdminOrEditorField }

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    group: 'Catalogue',
    useAsTitle: 'name',
    defaultColumns: ['name', 'brand', 'category', 'stockStatus', 'specsChecked', '_status'],
    listSearchableFields: ['name', 'model'],
  },
  access: {
    read: staffOrPublished,
    create: isAdminOrEditor,
    update: isCatalogueStaff,
    delete: isAdmin,
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    afterChange: [refreshAfterChange],
    afterDelete: [refreshAfterDelete],
    beforeChange: [
      ({ data, originalDoc, req }) => {
        if (
          hasRole(req.user, 'engineer') &&
          data._status === 'published' &&
          originalDoc?._status !== 'published'
        ) {
          throw new APIError('Save this as a draft. An editor publishes it after your sign-off.', 403)
        }
        return { ...data, ...resolveSignOff(data, originalDoc, req.user, new Date()) }
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Product',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              access: editorsOnly,
              admin: { description: 'Brand and model, for example "Dymind DH36".' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'brand',
                  type: 'relationship',
                  relationTo: 'brands',
                  access: editorsOnly,
                  admin: { description: 'Leave empty for furniture and items without a brand.' },
                },
                { name: 'model', type: 'text', access: editorsOnly },
              ],
            },
            {
              name: 'category',
              type: 'relationship',
              relationTo: 'categories',
              required: true,
              filterOptions: { type: { equals: 'equipment' } },
              access: editorsOnly,
            },
            {
              name: 'productType',
              label: 'Type',
              type: 'text',
              access: editorsOnly,
              admin: { description: 'For example "3-part auto hematology analyzer".' },
            },
            {
              name: 'summary',
              type: 'textarea',
              required: true,
              access: editorsOnly,
              admin: {
                description:
                  'Who it is for and the one thing that sets it apart. Facts, not adjectives.',
              },
            },
            {
              name: 'photos',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              filterOptions: { mimeType: { contains: 'image' } },
              access: editorsOnly,
              admin: { description: 'Front view first, at least 1600 px wide.' },
            },
            {
              name: 'brochure',
              label: 'Brochure (PDF)',
              type: 'upload',
              relationTo: 'media',
              filterOptions: { mimeType: { equals: 'application/pdf' } },
              access: editorsOnly,
            },
          ],
        },
        {
          label: 'Specifications',
          fields: [
            {
              name: 'keySpecs',
              label: 'Key specs',
              type: 'array',
              maxRows: 3,
              access: editorsOnly,
              admin: { description: 'Up to three. They show on the product card.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    { name: 'value', type: 'text', required: true },
                  ],
                },
              ],
            },
            {
              name: 'specGroups',
              label: 'Full spec table',
              type: 'array',
              labels: { singular: 'Group', plural: 'Groups' },
              admin: {
                description:
                  'Copy from the manufacturer datasheet. The table appears on the site only after an engineer signs it off.',
              },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  admin: { description: 'Performance, Operation or Biocare service.' },
                },
                {
                  name: 'rows',
                  type: 'array',
                  labels: { singular: 'Row', plural: 'Rows' },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'label', type: 'text', required: true },
                        { name: 'value', type: 'text', required: true },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: 'specsChecked',
              label: 'Specs checked against the datasheet',
              type: 'checkbox',
              defaultValue: false,
              access: { create: isAdminOrEngineerField, update: isAdminOrEngineerField },
              admin: {
                description:
                  'Engineers only. Your name and the date fill in when you save. If someone else changes the specs later, the sign-off is removed.',
              },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'specCheckedBy',
                  label: 'Checked by',
                  type: 'text',
                  admin: { readOnly: true },
                },
                {
                  name: 'specCheckedOn',
                  label: 'Checked on',
                  type: 'date',
                  admin: { readOnly: true, date: { displayFormat: 'd MMM yyyy' } },
                },
              ],
            },
          ],
        },
        {
          label: 'Buying',
          fields: [
            {
              name: 'stockStatus',
              type: 'select',
              required: true,
              defaultValue: 'on-order',
              access: editorsOnly,
              options: [
                { label: 'In stock', value: 'in-stock' },
                { label: 'On order', value: 'on-order' },
                { label: 'Discontinued', value: 'discontinued' },
              ],
            },
            {
              name: 'leadTime',
              type: 'text',
              access: editorsOnly,
              admin: {
                description: 'For example "3 to 4 weeks".',
                condition: (data) => data?.stockStatus === 'on-order',
              },
            },
            {
              name: 'replacement',
              type: 'relationship',
              relationTo: 'products',
              access: editorsOnly,
              admin: { condition: (data) => data?.stockStatus === 'discontinued' },
            },
            {
              name: 'showPrice',
              label: 'Show price',
              type: 'checkbox',
              defaultValue: false,
              access: editorsOnly,
              admin: { description: 'Leave off unless management has approved a public price.' },
            },
            {
              name: 'priceFrom',
              label: 'Price from (KSh)',
              type: 'number',
              min: 0,
              access: {
                ...editorsOnly,
                // Hidden from the public API too, not only from the page.
                read: ({ req, doc }) => Boolean(req.user) || doc?.showPrice === true,
              },
              admin: { condition: (data) => Boolean(data?.showPrice) },
            },
            {
              name: 'bestFor',
              type: 'textarea',
              access: editorsOnly,
              admin: { description: 'Facility types and test volumes this suits.' },
            },
            {
              name: 'included',
              label: 'What is included',
              type: 'textarea',
              access: editorsOnly,
            },
            {
              name: 'warranty',
              type: 'text',
              access: editorsOnly,
              admin: { description: 'For example "12 months, parts and labour".' },
            },
            {
              name: 'installation',
              label: 'Installation and training',
              type: 'text',
              access: editorsOnly,
            },
          ],
        },
        {
          label: 'Related',
          fields: [
            {
              name: 'reagents',
              label: 'Matching consumables',
              type: 'relationship',
              relationTo: 'categories',
              hasMany: true,
              filterOptions: { type: { equals: 'consumables' } },
              access: editorsOnly,
            },
            {
              name: 'relatedProducts',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              access: editorsOnly,
            },
          ],
        },
        { label: 'Google', fields: [seoField(editorsOnly)] },
      ],
    },
    slugField('name', editorsOnly),
  ],
}
