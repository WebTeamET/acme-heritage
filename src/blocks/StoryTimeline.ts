import type { Block, Field } from 'payload'

import { Button } from '../fields/Button'
import { MobileImage } from '../fields/MobileImage'
import { stylingTab } from '../fields/styling'

const photoVisual: Field = {
  name: 'photo',
  type: 'group',
  label: 'Photo',
  admin: { condition: (_, siblingData) => siblingData?.visualType === 'photo' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Image', required: true },
    MobileImage({ name: 'imageMobile', label: 'Mobile Image' }),
    {
      name: 'style',
      type: 'select',
      label: 'Frame Style',
      defaultValue: 'default',
      options: [
        { label: 'Default', value: 'default' },
        { label: 'Tilted', value: 'tilted' },
        { label: 'Cream Border', value: 'cream' },
      ],
    },
    {
      name: 'overlayImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Overlay Decoration',
      admin: { description: 'Small decorative image (e.g. a flag or pattern) layered over the photo.' },
    },
    {
      name: 'overlayBehind',
      type: 'checkbox',
      label: 'Overlay Behind Photo?',
      defaultValue: false,
      admin: {
        description: 'Off shows the overlay in front of the photo; on shows it behind.',
        condition: (_, siblingData) => Boolean(siblingData?.overlayImage),
      },
    },
  ],
}

const sketchCardVisual: Field = {
  name: 'sketchCard',
  type: 'group',
  label: 'Sketch Card',
  admin: { condition: (_, siblingData) => siblingData?.visualType === 'sketch-card' },
  fields: [
    { name: 'innerImage', type: 'upload', relationTo: 'media', label: 'Photo', required: true },
    {
      name: 'overlayDesktopImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Desktop Overlay Decoration',
    },
    {
      name: 'overlayMobileImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Mobile Overlay Decoration',
    },
  ],
}

const polaroidVisual: Field = {
  name: 'polaroid',
  type: 'group',
  label: 'Polaroid',
  admin: { condition: (_, siblingData) => siblingData?.visualType === 'polaroid' },
  fields: [
    { name: 'mainImage', type: 'upload', relationTo: 'media', label: 'Main Image', required: true },
    { name: 'innerImage', type: 'upload', relationTo: 'media', label: 'Polaroid Photo', required: true },
  ],
}

const testimonialVisual: Field = {
  name: 'testimonial',
  type: 'group',
  label: 'Testimonial',
  admin: { condition: (_, siblingData) => siblingData?.visualType === 'testimonial' },
  fields: [
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Background Image',
      required: true,
    },
    { name: 'quote', type: 'textarea', label: 'Quote', required: true },
    { name: 'authorName', type: 'text', label: 'Author Name', required: true },
    { name: 'authorLocation', type: 'text', label: 'Author Location', required: true },
  ],
}

/** Vertical scroll-progress timeline of dated milestones, each paired with one of four visual card styles. */
export const StoryTimeline: Block = {
  slug: 'storyTimeline',
  labels: { singular: 'Story Timeline', plural: 'Story Timelines' },
  imageURL: '/assets/blocks/StoryTimeline.png',
  imageAltText: 'Story Timeline',
  dbName: ({ tableName }) => `${tableName}_story_timeline`,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            { name: 'heading', type: 'text', label: 'Heading', required: true },
            { name: 'description', type: 'textarea', label: 'Description' },
            {
              name: 'backgroundImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Image',
              required: true,
            },
            MobileImage({ name: 'backgroundImageMobile', label: 'Mobile Background Image' }),
            {
              name: 'items',
              type: 'array',
              label: 'Milestones',
              labels: { singular: 'Milestone', plural: 'Milestones' },
              minRows: 1,
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'year',
                      type: 'text',
                      label: 'Year',
                      required: true,
                      admin: { placeholder: 'e.g. 1994 or Today' },
                    },
                    {
                      name: 'textSide',
                      type: 'select',
                      label: 'Text Side (Desktop)',
                      defaultValue: 'left',
                      options: [
                        { label: 'Left', value: 'left' },
                        { label: 'Right', value: 'right' },
                      ],
                    },
                  ],
                },
                { name: 'title', type: 'text', label: 'Title', required: true },
                { name: 'description', type: 'textarea', label: 'Description', required: true },
                {
                  name: 'showCta',
                  type: 'checkbox',
                  label: 'Show Button?',
                  defaultValue: false,
                },
                {
                  name: 'cta',
                  type: 'group',
                  label: 'Call to Action',
                  admin: { condition: (_, siblingData) => Boolean(siblingData?.showCta) },
                  fields: Button,
                },
                {
                  name: 'visualType',
                  type: 'select',
                  label: 'Visual Style',
                  required: true,
                  defaultValue: 'photo',
                  options: [
                    { label: 'Photo', value: 'photo' },
                    { label: 'Sketch Card', value: 'sketch-card' },
                    { label: 'Polaroid', value: 'polaroid' },
                    { label: 'Testimonial', value: 'testimonial' },
                  ],
                },
                photoVisual,
                sketchCardVisual,
                polaroidVisual,
                testimonialVisual,
              ],
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
