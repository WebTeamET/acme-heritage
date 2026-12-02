import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

export const PartnersLogos: Block = {
  slug: 'partners-logos',
  labels: { singular: 'Partners Logos', plural: 'Partners Logos' },
  imageURL: '/assets/blocks/PartnersLogos.png',
  imageAltText: 'Partners Logos',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'displayMode',
              type: 'select',
              label: 'Partners to Display',
              defaultValue: 'all',
              options: [
                { label: 'All Partners', value: 'all' },
                { label: 'Select Partners', value: 'select' },
              ],
            },
            {
              name: 'selectedPartners',
              type: 'json',
              label: 'Select Partners',
              admin: {
                condition: (_, siblingData) => siblingData?.displayMode === 'select',
                description: 'Partners themselves are managed under Site Settings → Partners Logo.',
                components: {
                  Field: '/components/admin/PartnersPicker#PartnersPicker',
                },
              },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
