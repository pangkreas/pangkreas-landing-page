import { Fragment } from 'react'
import { Link } from 'react-router-dom'

import { BrandMark, Reveal } from '@/components/common'
import { APP_NAME, COMPANY_LOCATION, CONTACT_EMAIL, SOCIAL_LINKS } from '@/constants/app'
import { contactRoute, ROUTES, serviceRoute } from '@/constants/routes'
import { UNIT_ORDER } from '@/constants/units'
import { useConsentStore } from '@/features/consent'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'
import { LANGUAGES } from '@/locales'

const LANGUAGE_LABELS = { id: 'Bahasa Indonesia', en: 'English' } as const

export function SiteFooter() {
  const { language, setLanguage, t } = useTranslation()
  const f = t.footer
  const openCookiePreferences = useConsentStore((state) => state.openPreferences)

  return (
    <footer className="border-t border-line bg-surface py-16 text-muted md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal variant="fade" className="grid grid-cols-1 gap-10 border-b border-line pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="mb-3 inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-brand-700"
            >
              <BrandMark className="h-7" />
              {APP_NAME}
            </Link>
            <p className="mb-6 text-sm leading-relaxed font-normal text-muted">{f.tagline}</p>

            <div className="flex items-center gap-2 font-mono text-xs">
              {LANGUAGES.map((lang, index) => (
                <Fragment key={lang}>
                  {index > 0 ? <span className="text-line-strong">·</span> : null}
                  <button
                    type="button"
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    className={cn(
                      'cursor-pointer transition-colors',
                      language === lang
                        ? 'font-bold text-ink underline underline-offset-4'
                        : 'text-subtle hover:text-ink',
                    )}
                  >
                    {LANGUAGE_LABELS[lang]}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.15em] text-ink uppercase">
              {f.businessUnitsTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {UNIT_ORDER.map((id) => (
                <li key={id}>
                  <Link
                    to={serviceRoute(id)}
                    className="text-left text-muted transition-colors hover:text-ink"
                  >
                    {t.whatWeDo.units[id].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <div>
              <h4 className="mb-1.5 text-xs font-semibold tracking-[0.15em] text-ink uppercase">
                {f.locationTitle}
              </h4>
              <p className="text-xs text-muted">{COMPANY_LOCATION}</p>
            </div>

            <div>
              <h4 className="mb-1.5 text-xs font-semibold tracking-[0.15em] text-ink uppercase">
                {f.contactTitle}
              </h4>
              <div className="flex flex-col items-start gap-1 text-xs">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-muted hover:text-ink hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                <Link
                  to={contactRoute('general')}
                  className="font-medium text-brand-600 hover:text-ink hover:underline"
                >
                  {t.nav.contact}
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-1.5 text-xs font-semibold tracking-[0.15em] text-ink uppercase">
                {f.socialTitle}
              </h4>
              <div className="flex items-center gap-3 text-xs">
                {SOCIAL_LINKS.map((link, index) => (
                  <Fragment key={link.label}>
                    {index > 0 ? <span>·</span> : null}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3 pt-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {f.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link to={ROUTES.privacy} className="transition-colors hover:text-ink">
              {f.privacy}
            </Link>
            <span>·</span>
            <Link to={ROUTES.cookies} className="transition-colors hover:text-ink">
              {f.cookies}
            </Link>
            <span>·</span>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="cursor-pointer transition-colors hover:text-ink"
            >
              {f.cookiePreferences}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
