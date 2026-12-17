import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'

import heroImage from '@/assets/images/hero-workspace.webp'
import { contactRoute, SECTION_IDS, sectionRoute } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

export function Hero() {
  const { t } = useTranslation()
  const [imgError, setImgError] = useState(false)

  // The card fills the first screen: viewport height minus the 4rem header and
  // this section's vertical padding, never shorter than its content needs.
  return (
    <section className="py-4 sm:py-6">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="relative flex min-h-[max(520px,calc(100svh-6rem))] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-brand-900 p-7 sm:min-h-[max(560px,calc(100svh-7rem))] sm:p-10 md:p-14">
          {!imgError ? (
            <img
              src={heroImage}
              alt={t.hero.photoAlt}
              className="absolute inset-0 h-full w-full animate-hero-zoom object-cover object-center"
              onError={() => setImgError(true)}
              loading="eager"
              fetchPriority="high"
            />
          ) : (
            <div className="absolute inset-0 bg-brand-900" />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/25 to-night/85"
          />

          <div className="relative z-10 flex animate-fade-up flex-col [animation-delay:450ms] md:flex-row md:justify-end">
            <div className="max-w-md">
              <p className="mb-6 text-sm leading-relaxed font-normal text-brand-50 sm:text-base">
                {t.hero.supportingCopy}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={sectionRoute(SECTION_IDS.whatWeDo)}
                  className="inline-flex items-center gap-2 rounded-md bg-canvas px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-ink transition-colors hover:bg-white sm:text-sm"
                >
                  <span>{t.hero.exploreCta}</span>
                  <ArrowDown className="h-4 w-4 opacity-75" />
                </Link>
                <Link
                  to={contactRoute('it-solutions')}
                  className="rounded-md border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-white backdrop-blur-xs transition-colors hover:bg-white/20 sm:text-sm"
                >
                  {t.hero.talkCta}
                </Link>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-20 max-w-3xl animate-fade-up [animation-delay:250ms] md:mt-0">
            <span className="mb-3 block text-xs font-semibold tracking-[0.22em] text-brand-200 uppercase">
              {t.hero.brandKicker}
            </span>
            <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-5xl md:text-6xl">
              {t.hero.headline}
            </h1>
          </div>
        </div>
      </div>
    </section>
  )
}
