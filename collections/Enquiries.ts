import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrSales } from '@/lib/access'
import { nextReference } from '@/lib/enquiry/reference'
import { urgencies } from '@/lib/enquiry/schema'

const isQuote = (data: { type?: string } | undefined) => data?.type !== 'service'
const isService = (data: { type?: string } | undefined) => data?.type === 'service'

// Holds buyers' contact details, so only admins and sales can open it.
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    group: 'Sales',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'name', 'facility', 'type', 'urgency', 'status', 'createdAt'],
    listSearchableFields: ['reference', 'name', 'facility', 'phone'],
    description: 'Website enquiries arrive here by themselves. Add WhatsApp chats and calls by hand.',
  },
  defaultSort: '-createdAt',
  access: {
    read: isAdminOrSales,
    create: isAdminOrSales,
    update: isAdminOrSales,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => ({
        ...data,
        reference:
          operation === 'create' ? await nextReference(req.payload) : originalDoc?.reference,
      }),
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'new',
          index: true,
          options: [
            { label: 'New', value: 'new' },
            { label: 'Contacted', value: 'contacted' },
            { label: 'Quoted', value: 'quoted' },
            { label: 'Won', value: 'won' },
            { label: 'Lost', value: 'lost' },
          ],
        },
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'quote',
          options: [
            { label: 'Quote', value: 'quote' },
            { label: 'Service', value: 'service' },
          ],
        },
        {
          name: 'source',
          type: 'select',
          required: true,
          defaultValue: 'whatsapp',
          options: [
            { label: 'Website form', value: 'form' },
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Phone', value: 'phone' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'phone', type: 'text', required: true },
        { name: 'email', type: 'email' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'facility', type: 'text' },
        { name: 'county', type: 'text' },
        { name: 'role', type: 'text' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      admin: { condition: isQuote },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'quantity', type: 'number', min: 1, defaultValue: 1 },
          ],
        },
      ],
    },
    {
      type: 'row',
      admin: { condition: isQuote },
      fields: [
        { name: 'timeline', label: 'When needed', type: 'text' },
        { name: 'budget', type: 'text' },
        { name: 'tenderReference', type: 'text' },
      ],
    },
    {
      type: 'row',
      admin: { condition: isService },
      fields: [
        { name: 'machine', type: 'text' },
        { name: 'serialNumber', type: 'text' },
        {
          name: 'urgency',
          type: 'select',
          options: urgencies.map(({ value, label }) => ({ value, label })),
        },
      ],
    },
    { name: 'message', type: 'textarea' },
    { name: 'notes', label: 'Sales notes', type: 'textarea' },
    {
      name: 'reference',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Filled in when the enquiry is saved. Quote it in every reply.',
      },
    },
    {
      name: 'emailStatus',
      label: 'Email to sales',
      type: 'select',
      options: [
        { label: 'Sent', value: 'sent' },
        { label: 'Failed: reply from here and tell IT', value: 'failed' },
        { label: 'Gmail not set up yet', value: 'not-set-up' },
      ],
      admin: { position: 'sidebar', readOnly: true },
    },
    { name: 'page', label: 'Sent from page', type: 'text', admin: { position: 'sidebar', readOnly: true } },
    {
      name: 'consent',
      label: 'Agreed to the privacy policy',
      type: 'checkbox',
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}
