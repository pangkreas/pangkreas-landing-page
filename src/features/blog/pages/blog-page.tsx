import { Link } from 'react-router-dom'
import { ArrowRight, PenLine } from 'lucide-react'

import { PageIntro, Reveal } from '@/components/common'
import { contactRoute, ROUTES } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

export function BlogPage() {
  const { t } = useTranslation()
  const b = t.blogPage

  return (
    <>
      <PageIntro kicker={b.kicker} title={b.title} intro={b.intro} />

      <section className="border-t border-line py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal className="flex flex-col items-start gap-6 rounded-2xl border border-dashed border-line-strong bg-white p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-chip text-ink">
                <PenLine className="h-4 w-4" />
              </span>
              <div className="max-w-xl">
                <h2 className="mb-2 text-xl font-semibold tracking-tight text-ink">{b.emptyTitle}</h2>
                <p className="text-sm leading-relaxed text-muted">{b.emptyDesc}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={ROUTES.services}
                className="group inline-flex items-center gap-2 rounded-md bg-brand-700 px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-800"
              >
                <span>{b.emptyCta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to={contactRoute('general')}
                className="rounded-md border border-line-strong px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-ink transition-colors hover:bg-chip"
              >
                {t.nav.contact}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
