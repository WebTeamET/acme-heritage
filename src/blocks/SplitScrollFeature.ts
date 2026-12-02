import type { Block } from 'payload'

import { MobileImage } from '../fields/MobileImage'
import { NavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Sticky split-scroll panel: a fixed photo beside a scrolling stack of cards. */
export const SplitScrollFeature: Block = {
  slug: 'splitScrollFeature',
  labels: { singular: 'Split Scroll Feature', plural: 'Split Scroll Features' },
  imageURL: '/assets/blocks/SplitScrollFeature.png',
  imageAltText: 'Split scroll feature',
  // Must be a function (not a plain string) — a plain string would discard the collection
  // prefix and force every collection to share one physical table, causing cross-collection
  // row collisions. See ImageWithContentAndTitle for the same pattern.
  dbName: ({ tableName }) => `${tableName}_split_scroll`,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'panelImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Panel Photo',
              required: true,
              admin: { description: 'The sticky photo shown beside the scrolling cards (desktop).' },
            },
            MobileImage({ name: 'panelImageMobile', label: 'Mobile Panel Photo' }),
            {
              name: 'items',
              type: 'array',
              label: 'Cards',
              labels: { singular: 'Card', plural: 'Cards' },
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Photo',
                  required: true,
                },
                MobileImage({ name: 'imageMobile', label: 'Mobile Photo' }),
                {
                  name: 'subheading',
                  type: 'text',
                  label: 'Subheading',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                },
                {
                  name: 'showCta',
                  type: 'checkbox',
                  label: 'Show Call to Action',
                  defaultValue: true,
                },
                {
                  name: 'cta',
                  type: 'group',
                  label: 'Call to Action',
                  admin: {
                    condition: (_, siblingData) => Boolean(siblingData?.showCta),
                  },
                  fields: [NavigationLinks],
                },
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
