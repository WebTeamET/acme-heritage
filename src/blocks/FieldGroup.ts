import type { Block } from 'payload'

export function createFieldGroup(blocks: Block[]): Block {
  return {
    slug: 'field-group',
    labels: { singular: 'Field Group', plural: 'Field Groups' },
    fields: [
      { name: 'title', type: 'text', label: 'Group Title', required: true },
      {
        name: 'fields',
        type: 'blocks',
        label: 'Fields',
        blocks,
        admin: {
          description:
            'Fields shown together under this group\'s title, e.g. an Arrival/Departure date pair.',
        },
      },
    ],
  }
}
