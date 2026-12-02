import type { Metadata } from 'next'

import { site } from '@/config/site.config'
import type { Media } from '@/payload-types'
import { resolveMedia } from '@/lib/media'

type SeoMeta = {
  title?: string | null
  description?: string | null
  image?: number | Media | null
}

// Builds page metadata from the SEO plugin's `meta` group, falling back to the document's own
// title and the site-wide description. The image URL is root-relative (src/lib/uploads.ts);
// `metadataBase` in the root layout absolutises it for Open Graph.
export function buildMetadata(meta: SeoMeta | null | undefined, fallbackTitle: string): Metadata {
  const title = meta?.title || fallbackTitle
  const description = meta?.description || site.meta.description
  const image = resolveMedia(meta?.image)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(image?.url && {
        images: [
          {
            url: image.url,
            width: image.width ?? undefined,
            height: image.height ?? undefined,
            alt: image.alt || title,
          },
        ],
      }),
    },
  }
}
