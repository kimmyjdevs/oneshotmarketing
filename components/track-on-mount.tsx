'use client'

import { useEffect } from 'react'
import { track } from '@/lib/pixel'

// Fires one Pixel event when the page loads (e.g. ViewContent, Purchase).
export function TrackOnMount({
  event,
  params,
  eventId,
}: {
  event: string
  params?: Record<string, unknown>
  eventId?: string
}) {
  useEffect(() => {
    // Pixel script loads after hydration, so give it a moment.
    const t = setTimeout(() => track(event, params, eventId), 800)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}
