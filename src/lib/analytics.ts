import { findPageMeta } from '@/constants/seo'
import { env } from '@/lib/env'

/**
 * Umami analytics, loaded only after the visitor allows analytics.
 *
 * Nothing here runs until `setAnalyticsEnabled(true)` is called by the consent
 * manager, and nothing at all when `VITE_UMAMI_WEBSITE_ID` or
 * `VITE_UMAMI_SCRIPT_URL` is unset. Calls made while analytics is off are
 * dropped, not queued, so nothing is sent retroactively after consent.
 *
 * Event data must never carry form contents, names, emails, phone numbers or
 * other personal data: send only route paths and fixed labels.
 */

type UmamiPayload = Record<string, unknown>
type Umami = {
  track: {
    (): void
    (build: (payload: UmamiPayload) => UmamiPayload): void
  }
}

declare global {
  interface Window {
    umami?: Umami
  }
}

export type AnalyticsEvent =
  | 'scroll_25'
  | 'scroll_50'
  | 'scroll_75'
  | 'scroll_90'
  | 'service_view'
  | 'contact_cta_clicked'
  | 'contact_form_started'
  | 'contact_form_submitted'

/** Umami's documented opt-out flag: its tracker sends nothing while this is set. */
const UMAMI_DISABLED_KEY = 'umami.disabled'

export const isAnalyticsConfigured = Boolean(env.umamiWebsiteId && env.umamiScriptUrl)

let enabled = false
let script: HTMLScriptElement | null = null
let pending: Array<(umami: Umami) => void> = []

function loadScript() {
  script = document.createElement('script')
  script.defer = true
  script.src = env.umamiScriptUrl!
  script.dataset.websiteId = env.umamiWebsiteId!
  // Page views are sent by `trackPageView` on route changes instead.
  script.dataset.autoTrack = 'false'
  script.dataset.doNotTrack = 'true'
  // Query strings and hashes are left out of reported URLs.
  script.dataset.excludeSearch = 'true'
  script.dataset.excludeHash = 'true'
  if (env.umamiDomains) script.dataset.domains = env.umamiDomains
  script.addEventListener('load', () => {
    const queued = pending
    pending = []
    if (enabled && window.umami) queued.forEach((call) => call(window.umami!))
  })
  document.head.appendChild(script)
}

export function setAnalyticsEnabled(next: boolean) {
  if (!isAnalyticsConfigured || next === enabled) return
  enabled = next

  try {
    if (next) window.localStorage.removeItem(UMAMI_DISABLED_KEY)
    else window.localStorage.setItem(UMAMI_DISABLED_KEY, '1')
  } catch {
    // Storage blocked: the `enabled` check below still stops every call.
  }

  if (!next) {
    pending = []
    return
  }
  if (!script) loadScript()
}

function run(call: (umami: Umami) => void) {
  if (!enabled) return
  if (window.umami) call(window.umami)
  else pending.push(call)
}

/** Umami's own page view (it is the `page_view` event in the Umami dashboard). */
export function trackPageView(path: string, title: string) {
  run((umami) => umami.track((payload) => ({ ...payload, url: path, title })))
}

/**
 * With auto-tracking off, Umami keeps reporting the first page's URL, so each
 * event carries the current path and title explicitly.
 */
export function trackEvent(event: AnalyticsEvent, data?: Record<string, string | number | boolean>) {
  const path = window.location.pathname
  const { title } = findPageMeta(path)

  run((umami) => umami.track((payload) => ({ ...payload, url: path, title, name: event, data })))
}
