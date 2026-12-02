/**
 * First-touch campaign attribution for form submissions. `UtmCapture` (mounted in the front-end
 * layout) snapshots the landing URL's UTM/gclid params into sessionStorage; `RenderForm` appends
 * the stored values to `submissionData`, so they are saved with the submission and listed in the
 * notification email. A later landing that carries fresh params overwrites the snapshot.
 */
export const TRACKING_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const

export type TrackingParam = (typeof TRACKING_PARAMS)[number]
export type TrackingData = Partial<Record<TrackingParam, string>>

const STORAGE_KEY = 'utm_data'

/** Reads the tracking params present on the current URL; empty when there are none. */
function readFromUrl(): TrackingData {
  const params = new URLSearchParams(window.location.search)
  return Object.fromEntries(
    TRACKING_PARAMS.flatMap((key) => {
      const value = params.get(key)?.trim()
      return value ? [[key, value]] : []
    }),
  )
}

/** Stores the landing URL's params when it has any, or when nothing is stored yet this session. */
export function captureTracking() {
  try {
    const fromUrl = readFromUrl()
    if (Object.keys(fromUrl).length || !sessionStorage.getItem(STORAGE_KEY)) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl))
    }
  } catch {
    // Storage blocked (private mode, disabled cookies) — attribution is best-effort.
  }
}

/** The stored tracking values, or an empty object when none were captured or storage is unavailable. */
export function getStoredTracking(): TrackingData {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as TrackingData) : {}
  } catch {
    return {}
  }
}
