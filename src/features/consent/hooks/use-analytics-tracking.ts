import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

import { findPageMeta } from '@/constants/seo'
import { isUnitId } from '@/constants/units'
import { setAnalyticsEnabled, trackEvent, trackPageView, type AnalyticsEvent } from '@/lib/analytics'

import { useAnalyticsConsent } from '../consent-store'

const SCROLL_MILESTONES = [25, 50, 75, 90] as const

/**
 * Turns Umami on or off with the visitor's analytics consent, and sends page
 * views, scroll depth, service views and contact link clicks while it is on.
 * Each page view sends each scroll milestone at most once.
 */
export function useAnalyticsTracking() {
  const allowed = useAnalyticsConsent()
  const { pathname } = useLocation()
  const lastPageView = useRef<string | null>(null)

  useEffect(() => {
    setAnalyticsEnabled(allowed)
    if (!allowed) lastPageView.current = null
  }, [allowed])

  // Page view, service view and scroll depth, once per path.
  useEffect(() => {
    if (!allowed || lastPageView.current === pathname) return
    lastPageView.current = pathname

    trackPageView(pathname, findPageMeta(pathname).title)
    const unitId = pathname.match(/^\/services\/([^/]+)$/)?.[1]
    if (isUnitId(unitId)) trackEvent('service_view', { service: unitId })
  }, [allowed, pathname])

  useEffect(() => {
    if (!allowed) return

    const reached = new Set<number>()
    let frame = 0
    const measure = () => {
      frame = 0
      const { scrollHeight } = document.documentElement
      if (window.scrollY <= 0 || scrollHeight <= 0) return
      const percent = ((window.scrollY + window.innerHeight) / scrollHeight) * 100

      for (const milestone of SCROLL_MILESTONES) {
        if (percent >= milestone && !reached.has(milestone)) {
          reached.add(milestone)
          trackEvent(`scroll_${milestone}` as AnalyticsEvent, { path: pathname })
        }
      }
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [allowed, pathname])

  // Any link to the contact page or to an email address counts as a contact CTA.
  useEffect(() => {
    if (!allowed) return

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      const href = link?.getAttribute('href') ?? ''
      const kind = href.startsWith('/contact') ? 'page' : href.startsWith('mailto:') ? 'email' : null
      if (kind) trackEvent('contact_cta_clicked', { type: kind, from: window.location.pathname })
    }

    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [allowed])
}
