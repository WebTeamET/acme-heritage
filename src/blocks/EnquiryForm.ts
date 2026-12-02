import type { Block } from 'payload'

import { stylingTab } from '../fields/styling'

/**
 * A Form Builder form rendered inside a page layout, over the brand colour with an optional
 * image multiplied behind it.
 *
 * The only block that embeds a form directly in a page. `/enquire/<slug>` reaches the same forms
 * through the `enquiries` collection, which pairs each one with its own route; this block is for
 * a page that ends in an enquiry instead of linking out to one — the coming-soon page, where the
 * form takes the place of the site footer.
 *
 * Headings come from the referenced form's own Eyebrow and Title fields rather than being
 * duplicated here, so a form reads identically wherever it is placed.
 */
export const EnquiryForm: Block = {
  slug: 'enquiryForm',
  labels: { singular: 'Enquiry Form', plural: 'Enquiry Forms' },
  // No `imageURL` yet: every other page block has a picker thumbnail in public/assets/blocks, but
  // pointing at one that does not exist renders a broken image in the admin. Add
  // assets/blocks/EnquiryForm.png and restore the two lines to match the siblings.
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'form',
              type: 'relationship',
              relationTo: 'forms',
              required: true,
              admin: {
                description:
                  'The form to render. Its Eyebrow and Title supply this section\'s headings — there is no separate copy here.',
              },
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Image',
              admin: {
                description:
                  'Optional. Multiplied over the brand colour behind the form, so a dark, low-contrast image reads best.',
              },
            },
          ],
        },
        stylingTab,
      ],
    },
  ],
}
