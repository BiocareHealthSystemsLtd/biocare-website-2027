import type { FieldAccess, GroupField } from 'payload'

type FieldRules = { create?: FieldAccess; update?: FieldAccess }

/** What Google and shared links show for the page. */
export function seoField(access?: FieldRules): GroupField {
  return {
    name: 'seo',
    label: 'Google and sharing',
    type: 'group',
    access,
    fields: [
      {
        name: 'title',
        type: 'text',
        maxLength: 70,
        admin: {
          description:
            'Shown as the blue link in Google, for example "Dymind DH36 Hematology Analyzer in Kenya | Biocare". Must be different on every page.',
        },
      },
      {
        name: 'description',
        type: 'textarea',
        maxLength: 170,
        admin: { description: 'One or two plain sentences shown under the title in Google.' },
      },
      { name: 'image', label: 'Sharing image', type: 'upload', relationTo: 'media' },
    ],
  }
}
