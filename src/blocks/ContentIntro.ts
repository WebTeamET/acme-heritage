import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { OptionalNavigationLinks } from '../fields/NavigationLinks'
import { stylingTab } from '../fields/styling'

/** Centered intro section: heading, description, and a CTA. */
export const ContentIntro: Block = {
  slug: 'contentIntro',
  labels: { singular: 'Content Intro', plural: 'Content Intros' },
  imageURL: '/assets/blocks/ContentIntro.png',
  imageAltText: 'Content Intro',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow',
              admin: { placeholder: 'e.g. Enquiry' },
            },
            {
              name: 'heading',
              type: 'text',
              label: 'Heading',
              required: true,
              admin: { placeholder: 'e.g. Forty Five Sanctuaries' },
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
              defaultValue: false,
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action',
              fields: Button,
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.showCta),
              },
            },
            {
              // Deliberately `OptionalNavigationLinks`, not `OptionalButton`: the design always renders
              // this second CTA as a plain text link, so Button's style/variant/mobile* selects are
              // dead weight — and each is an enum, which pushed the generated identifier
              // `enum_stays_blocks_image_with_content_secondary_cta_mobile_variant` past Payload's
              // 63-character limit. This shape (label + link + newTab, all optional) also matches how
              // horizontalScroll already models its CTA pair.
              name: 'altCta',
              type: 'group',
              label: 'Secondary Call to Action',
              fields: [OptionalNavigationLinks],
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.showCta),
                description:
                  'Optional second CTA shown as a text link beside the first, e.g. "Plan your stay" next to "Book Now". Leave the Label empty to show only the first.',
              },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
