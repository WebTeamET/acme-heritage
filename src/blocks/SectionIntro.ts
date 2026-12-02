import type { Block } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

/** Full-bleed intro section with an optional themed photo collage and booking widget. */
export const SectionIntro: Block = {
  slug: 'sectionIntro',
  labels: { singular: 'Section Intro', plural: 'Section Intros' },
  imageURL: '/assets/blocks/SectionIntro.png',
  imageAltText: 'Section intro',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'variant',
              type: 'select',
              label: 'Variant',
              required: true,
              defaultValue: 'rooms',
              options: [
                { label: 'Rooms', value: 'rooms' },
                { label: 'Suite', value: 'suite' },
                { label: 'Journeys', value: 'journeys' },
                { label: 'Simple (e.g. Dining)', value: 'simple' },
              ],
              admin: {
                description:
                  'Rooms and Journeys show a themed photo collage; Suite and Simple show text only.',
              },
            },
            {
              name: 'backgroundImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Image',
              required: true,
            },
            MobileImage({ name: 'backgroundImageMobile', label: 'Mobile Background Image' }),
            {
              name: 'eyebrow',
              type: 'text',
              label: 'Eyebrow',
              admin: { placeholder: 'e.g. Stay' },
            },
            {
              name: 'heading',
              type: 'textarea',
              label: 'Heading',
              required: true,
              admin: {
                placeholder: 'e.g. Twenty-four rooms across three categories',
                description: 'Each line breaks onto its own line in the rendered heading.',
              },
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
              fields: Button,
            },
            {
              name: 'showBooking',
              type: 'checkbox',
              label: 'Show Booking Widget',
              defaultValue: false,
            },
            {
              name: 'bookingUrl',
              type: 'text',
              label: 'Booking Widget URL',
              admin: {
                condition: (_, siblingData) => Boolean(siblingData?.showBooking),
                description: 'Falls back to the default booking engine URL if left blank.',
                placeholder: 'https://www.boutiquehoteldirectbookings.com/hotels/...',
              },
            },
            {
              name: 'roomsCollage',
              type: 'group',
              label: 'Rooms Collage',
              admin: {
                condition: (_, siblingData) => siblingData?.variant === 'rooms',
                description: 'Photo slots for the Rooms variant collage.',
              },
              fields: [
                {
                  name: 'textileImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Textile Photo',
                },
                {
                  name: 'bugFrameImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Framed Illustration',
                },
                {
                  name: 'roomImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Room Photo',
                },
                {
                  name: 'polaroidImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Polaroid Photo',
                },
                {
                  name: 'notepadImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Notepad Photo',
                },
                {
                  name: 'sketchWomanImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Sketch Photo',
                },
                {
                  name: 'sketchWomanImage2',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Sketch Photo (Detail)',
                },
              ],
            },
            {
              name: 'journeysCollage',
              type: 'group',
              label: 'Journeys Collage',
              admin: {
                condition: (_, siblingData) => siblingData?.variant === 'journeys',
                description: 'Photo slots for the Journeys variant collage.',
              },
              fields: [
                {
                  name: 'buddhaImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Buddha Photo',
                  admin: { description: 'Also used as the mobile-only photo for the Journeys variant.' },
                },
                {
                  name: 'templeSketchFrameImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Temple Sketch Frame',
                  admin: { description: 'Back layer behind the main temple sketch.' },
                },
                {
                  name: 'templeSketchImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Temple Sketch',
                },
                {
                  name: 'teaImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Tea Photo',
                },
                {
                  name: 'chilisImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Chilis Photo',
                },
                {
                  name: 'postcardImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Postcard Photo',
                },
                {
                  name: 'postcardArtImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Postcard Art Overlay',
                  admin: { description: 'Second illustrated postcard peeking out from behind.' },
                },
                {
                  name: 'postcardNote',
                  type: 'textarea',
                  label: 'Postcard Note',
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
