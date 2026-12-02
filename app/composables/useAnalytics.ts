import type { Locale } from '~/config/routes'

type EventName =
  | 'cta_click' | 'booking_start' | 'booking_complete' | 'form_submit'
  | 'whatsapp_click' | 'telegram_click' | 'viber_click' | 'phone_click'
  | 'voucher_select' | 'begin_checkout' | 'purchase' | 'audio_play'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

const UTM_KEY = 'sn-utm'
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']

/**
 * GA4 events (see mdreadme/02). Every event carries `language` and `page_type`.
 * Events are pushed to dataLayer; GA4 only processes them when consent allows
 * (Consent Mode v2 is set up in plugins/analytics.client.ts).
 */
export function useAnalytics() {
  const { locale } = useI18n()
  const pageId = useCurrentPageId()
  const gtmId = useRuntimeConfig().public.gtmId

  function track(name: EventName, params: Record<string, unknown> = {}) {
    if (import.meta.server) return
    const payload = { language: locale.value as Locale, page_type: pageId.value ?? 'other', ...params }
    window.dataLayer = window.dataLayer || []
    // GTM triggers listen for {event: ...} objects; plain gtag needs gtag('event', ...)
    if (!gtmId && window.gtag) window.gtag('event', name, payload)
    else window.dataLayer.push({ event: name, ...payload })
  }

  return { track }
}

/** Stores UTM parameters from the landing URL for the session (sent with every enquiry). */
export function captureUtm(query: Record<string, unknown>) {
  if (import.meta.server) return
  const found = Object.fromEntries(UTM_PARAMS.filter(k => typeof query[k] === 'string').map(k => [k, query[k] as string]))
  if (Object.keys(found).length) sessionStorage.setItem(UTM_KEY, JSON.stringify(found))
}

export function getUtm(): Record<string, string> {
  if (import.meta.server) return {}
  try { return JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}') }
  catch { return {} }
}

/** Compact "source / medium / campaign" string for hidden form fields. */
export function utmSummary(): string {
  const u = getUtm()
  return Object.entries(u).map(([k, v]) => `${k}=${v}`).join('&')
}
