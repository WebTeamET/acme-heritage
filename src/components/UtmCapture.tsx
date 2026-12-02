'use client'

import { useEffect } from 'react'

import { captureTracking } from '@/lib/utmTracking'

/** Snapshots the landing URL's UTM params on first load (see src/lib/utmTracking.ts). Renders nothing. */
export function UtmCapture(): null {
  useEffect(() => {
    captureTracking()
  }, [])

  return null
}
