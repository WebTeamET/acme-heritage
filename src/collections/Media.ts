import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { relativeUploadURLs } from '../lib/uploads'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Collection',
  },
  access: {
    // Media must stay publicly readable — images render on the public site.
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    // Emit `/api/media/file/<name>` rather than `<serverURL>/api/media/file/<name>`, so images
    // render on every host the Worker answers on. See src/lib/uploads.ts.
    afterRead: [relativeUploadURLs],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'media-categories',
      label: 'Category',
    },
  ],
  upload: {
    // `crop` needs sharp to generate cropped files, which is unavailable on Workers.
    crop: false,
    // `focalPoint` only stores x/y coordinates — no sharp required. Apply them on the
    // front-end via CSS object-position (see src/lib/image.ts). Do NOT add `imageSizes`
    // here: generating resized files needs sharp and will fail on Workers.
    focalPoint: true,
  },
}
