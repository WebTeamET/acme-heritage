import type { Block, Field } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Photo-collage section: images grouped by layout region, plus intro text and a CTA. */

type CollageGroupArgs = {
  name: string
  label: string
  description: string
  slots: number
}

const collageGroup = ({ name, label, description, slots }: CollageGroupArgs): Field => ({
  name,
  type: 'array',
  label,
  labels: { singular: 'Image', plural: 'Images' },
  minRows: slots,
  maxRows: slots,
  required: true,
  admin: {
    description: `${description} (${slots} image${slots === 1 ? '' : 's'})`,
    initCollapsed: true,
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
      required: true,
    },
    MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
  ],
})

export const ScrapbookIntro: Block = {
  slug: 'scrapbook-intro',
  labels: { singular: 'Scrapbook Intro', plural: 'Scrapbook Intros' },
  imageURL: '/assets/blocks/ScrapbookIntro.png',
  imageAltText: 'Scrap book Intro',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            collageGroup({
              name: 'group1',
              label: 'Group 1 — Top Centre',
              description: 'Polaroid pinned above the intro text',
              slots: 1,
            }),
            collageGroup({
              name: 'group2',
              label: 'Group 2 — Upper Left',
              description: 'Framed archival photo to the left of the intro text',
              slots: 1,
            }),
            collageGroup({
              name: 'group3',
              label: 'Group 3 — Lower Centre',
              description:
                'Cluster under the intro text, in order: left photo, right photo, flower accent',
              slots: 3,
            }),
            collageGroup({
              name: 'group4',
              label: 'Group 4 — Lower Right',
              description:
                'Cluster to the right of the intro text, in order: two postage stamps, then the ink sketch',
              slots: 3,
            }),
            {
              name: 'intro',
              type: 'textarea',
              label: 'Intro Text',
              required: true,
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Call to Action (e.g. "Read More")',
              fields: Button,
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
