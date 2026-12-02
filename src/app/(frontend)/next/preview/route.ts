import { draftMode } from 'next/headers'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { withTrailingSlash } from '@/lib/trailingSlash'

/** Enables draft mode for an authenticated editor, then redirects to the previewed path. */
export async function GET(req: Request): Promise<Response> {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get('path')

  // Same-origin absolute paths only.
  if (!path?.startsWith('/') || path.startsWith('//')) {
    return new Response('Invalid preview path.', { status: 400 })
  }

  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: req.headers })

  if (!user) {
    return new Response('Preview requires an authenticated session.', { status: 403 })
  }

  const draft = await draftMode()
  draft.enable()

  return Response.redirect(new URL(withTrailingSlash(path), req.url), 307)
}
