import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrEditor } from '../access'
import { blocks } from '../blocks'
import { autoSlug } from '../fields/slug'
import { getServerURL } from '../lib/serverUrl'

/**
 * Editorial collection for marketing pages. Acts as the canonical example for:
 *  - drafts (versions) — what live preview renders and staging review approves; editors save
 *    drafts manually via the admin's Save Draft button, no autosave
 *  - the SEO plugin (adds a `meta` tab, configured in payload.config.ts)
 *  - the redirects plugin (a redirect's `to.reference` can target a page)
 *
 * Off-shore teams extend this (add blocks, layout fields) per client build.
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    // Public can read; drafts are excluded unless explicitly requested with `draft: true`
    // by an authenticated request (e.g. live preview).
    read: ({ req: { user } }) => {
      if (user) return true
      return { _status: { equals: 'published' } }
    },
    // Admins and editors author content; only admins may delete (incl. published pages).
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  admin: {
    group: 'Collection',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      // Routed through /next/preview so the iframe renders the draft, not the published page.
      url: ({ data }) =>
        `${getServerURL()}/next/preview?path=${encodeURIComponent(`/${data?.slug ?? ''}`)}`,
    },
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
  hooks: {
    beforeValidate: [autoSlug()],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description:
          'URL path segment, e.g. "about" → /about. Leave empty to generate it from the title; use "home" for the landing page (/).',
      },
    },
    {
      name: 'style',
      type: 'select',
      label: 'Header Style',
      required: true,
      defaultValue: 'primary',
      options: [
        { label: 'Primary (solid background)', value: 'primary' },
        { label: 'Secondary (transparent overlay)', value: 'secondary' },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page Sections',
      blocks,
    },
  ],
}
