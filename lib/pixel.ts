// Meta Pixel helpers. Safe to call anywhere: they do nothing if the Pixel
// isn't configured (NEXT_PUBLIC_META_PIXEL_ID unset) or hasn't loaded.

type FbqParams = Record<string, unknown>

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? ''

export function track(event: string, params?: FbqParams, eventId?: string) {
  if (typeof window === 'undefined' || !window.fbq || !PIXEL_ID) return
  if (eventId) {
    window.fbq('track', event, params ?? {}, { eventID: eventId })
  } else {
    window.fbq('track', event, params ?? {})
  }
}
