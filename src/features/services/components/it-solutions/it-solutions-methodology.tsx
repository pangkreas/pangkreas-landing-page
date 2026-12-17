import { Reveal } from '@/components/common'
import { useTranslation } from '@/hooks/useTranslation'

import { SectionShell } from './section-shell'

/** Section with the five-stage working process, one card per step. */
export function ITSolutionsMethodology() {
  const { t } = useTranslation()
  const sec = t.itSolutionsSection

  return (
    <SectionShell className="bg-canvas">
      <Reveal>
        <h2 className="mb-10 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
          {sec.methodologyTitle}
        </h2>
      </Reveal>

      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {sec.steps.map((step, idx) => (
          <Reveal
            as="li"
            key={step.title}
            delay={idx * 90}
            className="flex flex-col rounded-xl border border-line bg-white p-5 transition-colors hover:border-line-hover"
          >
            <span className="mb-4 font-mono text-xs text-brand-500">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="mb-1.5 text-base font-semibold text-ink">{step.title}</h3>
            <p className="text-sm leading-relaxed font-normal text-muted">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </SectionShell>
  )
}
