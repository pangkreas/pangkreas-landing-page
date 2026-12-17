import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Reveal } from '@/components/common'
import { contactRoute } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

import { SectionShell } from './section-shell'

/** Section with the consultative mindset and contact CTA beside the possible outcomes. */
export function ITSolutionsMindset() {
  const { t } = useTranslation()
  const sec = t.itSolutionsSection

  return (
    <SectionShell className="bg-surface">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
            {sec.mindsetTitle}
          </h2>
          <p className="mb-8 text-base leading-relaxed text-muted">{sec.mindsetDesc}</p>

          <p className="mb-3 text-sm text-subtle">{sec.ctaSubtitle}</p>
          <Link
            to={contactRoute('it-solutions')}
            className="group inline-flex items-center gap-2 rounded-md bg-brand-700 px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-800 sm:text-sm"
          >
            <span>{sec.ctaButton}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <Reveal delay={120} className="rounded-xl border border-line bg-white p-6 sm:p-8 lg:col-span-7">
          <h3 className="mb-1 text-base font-semibold text-ink">{sec.recommendationsTitle}</h3>
          <p className="mb-5 text-sm text-subtle">{sec.recommendationsSubtitle}</p>

          <ul className="grid grid-cols-1 gap-2.5 text-sm text-ink-soft sm:grid-cols-2">
            {sec.possibleOutcomes.map((item, idx) => (
              <Reveal
                as="li"
                key={item}
                delay={200 + idx * 50}
                className="flex items-center gap-2.5 rounded-md border border-line bg-surface px-3 py-2"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                <span className="font-medium">{item}</span>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </SectionShell>
  )
}
