import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import { BrandMark } from '@/components/common'
import { APP_NAME } from '@/constants/app'
import { ROUTES } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'
import { LANGUAGES } from '@/locales'

/** Scroll distance from the top before the bar may hide. */
const HIDE_AFTER = 80
/** Ignore jitter smaller than this many pixels. */
const DIRECTION_THRESHOLD = 6

/**
 * `hidden` is true while the visitor scrolls down past the top of the page and
 * false again as soon as they scroll up, so the bar fades out of the way of
 * the content and comes back when they head up to navigate.
 */
function useScrollDirection() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    lastY.current = window.scrollY

    const handleScroll = () => {
      const y = window.scrollY
      const delta = y - lastY.current

      setScrolled(y > 20)

      if (y < HIDE_AFTER) {
        setHidden(false)
      } else if (Math.abs(delta) >= DIRECTION_THRESHOLD) {
        setHidden(delta > 0)
      } else {
        return
      }

      lastY.current = y
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return { hidden, scrolled }
}

export function SiteHeader() {
  const { language, setLanguage, t } = useTranslation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { hidden, scrolled } = useScrollDirection()
  const isHidden = hidden && !mobileMenuOpen

  const closeMenu = () => setMobileMenuOpen(false)

  // `end` keeps Home from matching every path; Services stays active on unit pages.
  const navLinks = [
    { to: ROUTES.home, label: t.nav.home, end: true },
    { to: ROUTES.services, label: t.nav.services, end: false },
    { to: ROUTES.about, label: t.nav.about, end: true },
    { to: ROUTES.blog, label: t.nav.blog, end: true },
    { to: ROUTES.contact, label: t.nav.contact, end: true },
  ]

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-[opacity,translate,background-color] duration-500 ease-smooth',
        scrolled ? 'bg-canvas/90 backdrop-blur-md' : 'bg-canvas',
        isHidden ? 'pointer-events-none -translate-y-3 opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-brand-700 transition-colors hover:text-brand-800 sm:text-xl"
        >
          <BrandMark className="h-6 transition-transform duration-300 group-hover:-rotate-3 sm:h-7" />
          {APP_NAME}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-[14px] font-medium text-muted md:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'group relative py-1 whitespace-nowrap transition-colors',
                  isActive ? 'text-ink' : 'hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {/* Underline grows from the centre on hover and stays for the current page. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-px origin-center bg-brand-700 transition-transform duration-300',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <div className="flex items-center rounded border border-line bg-white/80 px-1.5 py-1 font-mono text-xs text-subtle">
            {LANGUAGES.map((lang, index) => (
              <span key={lang} className="flex items-center">
                {index > 0 ? <span className="mx-0.5 text-line-strong">/</span> : null}
                <button
                  type="button"
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  aria-label={lang === 'id' ? 'Bahasa Indonesia' : 'English'}
                  className={cn(
                    'cursor-pointer rounded px-1.5 py-0.5 uppercase transition-colors',
                    language === lang
                      ? 'bg-chip font-bold text-ink'
                      : 'text-faint hover:text-ink',
                  )}
                >
                  {lang}
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded border border-line bg-white px-1.5 py-0.5 font-mono text-xs text-subtle">
            {LANGUAGES.map((lang, index) => (
              <span key={lang} className="flex items-center">
                {index > 0 ? <span className="text-line-strong">/</span> : null}
                <button
                  type="button"
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  aria-label={lang === 'id' ? 'Bahasa Indonesia' : 'English'}
                  className={cn(
                    'px-1 py-0.5 uppercase',
                    language === lang ? 'font-bold text-ink' : 'text-faint',
                  )}
                >
                  {lang}
                </button>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-md p-2 text-ink transition-colors hover:bg-chip"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="animate-fade-in bg-canvas px-6 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col space-y-3 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  cn(
                    'py-1 text-left transition-colors',
                    isActive ? 'font-semibold text-ink' : 'text-muted hover:text-ink',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
