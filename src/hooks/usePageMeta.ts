import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import { canonicalUrl, findPageMeta } from '@/constants/seo'

function setMeta(selector: string, content: string) {
  document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
}

/**
 * Keeps the head tags written at build time (see `prerenderRoutes` in
 * vite.config.ts) in step with the route after client-side navigation.
 */
export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = findPageMeta(pathname)
    const url = canonicalUrl(meta.path)

    document.title = meta.title
    setMeta('meta[name="description"]', meta.description)
    setMeta('meta[name="robots"]', meta.indexable ? 'index, follow' : 'noindex, follow')
    setMeta('meta[property="og:title"]', meta.title)
    setMeta('meta[property="og:description"]', meta.description)
    setMeta('meta[property="og:url"]', url)
    setMeta('meta[name="twitter:title"]', meta.title)
    setMeta('meta[name="twitter:description"]', meta.description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!meta.indexable) {
      canonical?.remove()
    } else {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = url
    }
  }, [pathname])
}
