import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/** Renders selected Stays as cards; all card content comes from each stay's Feature Card tab. */
export const StayAccomodationCards: Block = {
  slug: 'stayAccomodationCards',
  labels: { singular: 'Stay Accomodation Cards', plural: 'Stay Accomodation Cards' },
  imageURL: '/assets/blocks/StayAccomodationCards.png',
  imageAltText: 'Stay Accomodation Cards',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'stays',
              type: 'relationship',
              relationTo: 'stays',
              hasMany: true,
              required: true,
              minRows: 1,
              label: 'Stays',
              admin: { description: 'Cards render in the order selected here.' },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
