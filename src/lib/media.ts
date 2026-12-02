import type { Media } from '@/payload-types'

/** Narrows a Payload upload relationship to its populated Media doc, or null when unpopulated/empty. */
export function resolveMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}

/**
 * Payload's `url` field is always absolute (it's built from `serverURL`, see src/lib/serverUrl.ts),
 * but `next.config.ts`'s `images.localPatterns` only matches relative pathnames — an absolute
 * `http://localhost:3000/...` src makes `next/image` treat it as a remote host and reject it.
 * Strips the origin so the path matches `localPatterns` regardless of environment.
 */
export function toMediaSrc(url: string): string {
  try {
    return new URL(url).pathname
  } catch {
    return url
  }
}
