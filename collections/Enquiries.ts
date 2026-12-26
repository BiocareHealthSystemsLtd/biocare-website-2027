import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrSales } from '@/lib/access'

// Holds buyers' contact details, so only admins and sales can open it.
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    group: 'Sales',
    useAsTitle: 'name',
    defaultColumns: ['reference', 'name', 'facility', 'type', 'status', 'createdAt'],
    description: 'Website enquiries arrive here by themselves. Add WhatsApp chats and calls by hand.',
  },
  access: {
    read: isAdminOrSales,
    create: isAdminOrSales,
    update: isAdminOrSales,
    delete: isAdmin,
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
      ],
    },
    {
      name: 'items',
      type: 'array',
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
      name: 'urgency',
      type: 'select',
      admin: { condition: (data) => data?.type === 'service' },
      options: [
        { label: 'Machine down', value: 'down' },
        { label: 'Working with errors', value: 'errors' },
        { label: 'Routine maintenance', value: 'routine' },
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
        description: 'Filled in for website enquiries once the quote form is live.',
      },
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
