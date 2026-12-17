import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'

import { Reveal } from '@/components/common'
import { contactRoute, SECTION_IDS, serviceRoute } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

interface ITSolutionsConsultativeProps {
  /** Show the "learn our approach" link to the IT Solutions unit page. */
  showUnitPageLink?: boolean
}

export function ITSolutionsConsultative({ showUnitPageLink = false }: ITSolutionsConsultativeProps) {
  const { t } = useTranslation()
  const [expandedIndex, setExpandedIndex] = useState(0)

  const sec = t.itSolutionsSection

  return (
    <section
      id={SECTION_IDS.itSolutions}
      className="border-t border-line bg-surface py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-14">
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
            {showUnitPageLink ? (
              <Link
                to={serviceRoute('it-solutions')}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-ink hover:underline"
              >
                <span>{sec.learnApproach}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </div>
        </Reveal>

        <div className="mb-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <h3 className="mb-5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {sec.problemTitle}
            </h3>

            <div className="divide-y divide-line border-t border-b border-line">
              {sec.scenarios.map((scenario, idx) => {
                const isOpen = expandedIndex === idx
                const panelId = `it-scenario-${idx}`

                return (
                  <div key={scenario.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                    >
                      <span
                        className={cn(
                          'text-sm font-medium transition-colors sm:text-base',
                          isOpen
                            ? 'font-semibold text-ink'
                            : 'text-ink-soft group-hover:text-ink',
                        )}
                      >
                        {scenario.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0 text-subtle transition-transform duration-300',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </button>

                    {/* Animates height by transitioning the grid row from 0fr to 1fr. */}
                    <div
                      id={panelId}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-400',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                      aria-hidden={!isOpen}
                    >
                      <div className="overflow-hidden">
                      <div className="mt-3 space-y-2 pr-6 text-sm">
                        <p className="leading-relaxed text-muted">
                          <span className="mr-1.5 text-xs text-faint">{sec.commonHurdle}:</span>
                          {scenario.typicalRoot}
                        </p>
                        <p className="leading-relaxed text-ink">
                          <span className="mr-1.5 text-xs font-medium text-brand-600">
                            {sec.ourApproach}:
                          </span>
                          {scenario.practicalApproach}
                        </p>
                      </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6">
            <div className="space-y-6 rounded-xl border border-line bg-white p-6 sm:p-8">
              <div>
                <h3 className="mb-2 text-lg font-semibold text-ink">{sec.mindsetTitle}</h3>
                <p className="text-sm leading-relaxed text-muted">{sec.mindsetDesc}</p>
              </div>

              <div className="border-t border-line pt-5">
                <h4 className="mb-1 text-sm font-semibold text-ink">
                  {sec.recommendationsTitle}
                </h4>
                <p className="mb-4 text-xs text-subtle">{sec.recommendationsSubtitle}</p>

                <div className="grid grid-cols-1 gap-2 text-xs text-ink-soft sm:grid-cols-2">
                  {sec.possibleOutcomes.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded border border-line bg-surface px-2.5 py-1.5"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                <p className="text-xs text-subtle">{sec.ctaSubtitle}</p>
                <Link
                  to={contactRoute('it-solutions')}
                  className="group inline-flex items-center gap-2 rounded-md bg-brand-700 px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-800"
                >
                  <span>{sec.ctaButton}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h3 className="mb-6 text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {sec.methodologyTitle}
          </h3>

          <ol className="grid grid-cols-1 gap-6 border-t border-line pt-5 md:grid-cols-5">
            {sec.steps.map((step, idx) => (
              <Reveal as="li" key={step.title} delay={150 + idx * 90}>
                <div className="mb-1.5 flex items-center justify-between">
                  <h4 className="text-base font-semibold text-ink">{step.title}</h4>
                  {idx < sec.steps.length - 1 ? (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-line-strong md:block" />
                  ) : null}
                </div>
                <p className="text-xs leading-relaxed font-normal text-muted">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
