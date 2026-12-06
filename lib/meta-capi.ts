import { createHash } from 'crypto'

// Server-side Meta Conversions API. Sends the same Purchase the browser
// Pixel sends, with the same event_id so Meta counts it once. Catches
// purchases the browser misses (ad blockers, iOS, closed tabs).
// Does nothing unless META_CAPI_TOKEN and NEXT_PUBLIC_META_PIXEL_ID are set.

const sha256 = (v: string) =>
  createHash('sha256').update(v.trim().toLowerCase()).digest('hex')

export async function sendCapiPurchase(opts: {
  eventId: string
  email?: string
  value: number // dollars
  currency?: string
  eventSourceUrl?: string
}) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID
  const token = process.env.META_CAPI_TOKEN
  if (!pixelId || !token) return

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: 'Purchase',
        event_time: Math.floor(Date.now() / 1000),
        event_id: opts.eventId,
        action_source: 'website',
        event_source_url: opts.eventSourceUrl,
        user_data: opts.email ? { em: [sha256(opts.email)] } : {},
        custom_data: { value: opts.value, currency: opts.currency ?? 'AUD' },
      },
    ],
  }
  if (process.env.META_TEST_EVENT_CODE) {
    body.test_event_code = process.env.META_TEST_EVENT_CODE
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${token}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }
    )
    if (!res.ok) console.error('Meta CAPI error:', await res.text())
  } catch (err) {
    console.error('Meta CAPI request failed:', err)
  }
}
