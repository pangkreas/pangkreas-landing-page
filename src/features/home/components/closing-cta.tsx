import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Reveal } from '@/components/common'
import { contactRoute } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

export function ClosingCta() {
  const { t } = useTranslation()

  return (
    <section className="border-t border-line bg-canvas py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-white p-8 sm:p-12 md:p-16 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="mb-3 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl md:text-4xl">
              {t.itSolutionsSection.ctaTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {t.itSolutionsSection.ctaSubtitle}
            </p>
          </div>
          <Link
            to={contactRoute('it-solutions')}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-md bg-brand-700 px-6 py-3 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-800 sm:text-sm lg:self-auto"
          >
            <span>{t.itSolutionsSection.ctaButton}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
