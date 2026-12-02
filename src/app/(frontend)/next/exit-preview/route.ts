import { draftMode } from 'next/headers'

/** Turns draft mode back off. */
export async function GET(): Promise<Response> {
  const draft = await draftMode()
  draft.disable()

  return new Response('Draft mode disabled.', { status: 200 })
}
