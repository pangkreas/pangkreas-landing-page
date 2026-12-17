import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { usePageMeta } from '@/hooks/usePageMeta'
import { useDocumentLanguage } from '@/hooks/useTranslation'
import { ConsentManager } from '@/features/consent'

import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

/**
 * Scrolls to the `#section` in the URL after each navigation, or to the top of
 * the page when there is none. Depends on `location.key` so that following a
 * link to the current URL (e.g. "Services" while already at `/#what-we-do`)
 * still scrolls.
 */
function useScrollOnNavigate() {
  const { hash, key, pathname } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior: 'smooth',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash, key, pathname])
}

export function SiteLayout() {
  const { pathname } = useLocation()

  useDocumentLanguage()
  usePageMeta()
  useScrollOnNavigate()

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink selection:bg-brand-100">
      <SiteHeader />
      <main className="flex-1">
        {/* Keyed by path so each page fades in on navigation. */}
        <div key={pathname} className="animate-fade-in">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
      <ConsentManager />
    </div>
  )
}
