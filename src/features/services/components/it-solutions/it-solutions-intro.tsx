import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Reveal } from '@/components/common'
import { SECTION_IDS, serviceRoute } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

import { SectionShell } from './section-shell'

/** Opening section: kicker, headline and supporting copy, linking to the IT Solutions unit page. */
export function ITSolutionsIntro() {
  const { t } = useTranslation()
  const sec = t.itSolutionsSection

  return (
    <SectionShell id={SECTION_IDS.itSolutions} className="bg-surface md:py-28">
      <Reveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
            {sec.kicker}
          </span>
          <h2 className="text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-ink sm:text-4xl md:text-5xl">
            {sec.headline}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="mb-3 text-base leading-relaxed font-normal text-muted sm:text-lg">
            {sec.supportingCopy}
          </p>
          <Link
            to={serviceRoute('it-solutions')}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-ink hover:underline"
          >
            <span>{sec.learnApproach}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </SectionShell>
  )
}
