import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/common'
import { SECTION_IDS, serviceRoute } from '@/constants/routes'
import type { UnitId } from '@/constants/units'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

export function Ecosystem() {
  const { t } = useTranslation()
  const [activeStepId, setActiveStepId] = useState<UnitId>('connectivity')

  const steps = t.ecosystem.steps
  const activeStep = steps.find((step) => step.id === activeStepId) ?? steps[0]

  return (
    <section
      id={SECTION_IDS.ecosystem}
      className="border-t border-line bg-surface py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
              {t.ecosystem.kicker}
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t.ecosystem.title}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-muted sm:text-base">{t.ecosystem.subtitle}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-1.5 lg:col-span-5">
            {steps.map((step, index) => {
              const isSelected = activeStep.id === step.id

              return (
                <Reveal key={step.id} delay={index * 70}>
                  <button
                    type="button"
                    onClick={() => setActiveStepId(step.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between rounded-lg border px-5 py-3.5 text-left transition-all duration-300',
                      isSelected
                        ? 'border-brand-500 bg-white shadow-xs'
                        : 'border-line bg-white/70 text-muted hover:bg-white',
                    )}
                  >
                    <div>
                      <h4
                        className={cn(
                          'text-base font-medium tracking-tight',
                          isSelected ? 'font-semibold text-ink' : 'text-ink',
                        )}
                      >
                        {step.name}
                      </h4>
                      <span className="text-xs text-subtle">{step.role}</span>
                    </div>
                    <span
                      className={cn(
                        'h-2 w-2 shrink-0 rounded-full transition-colors',
                        isSelected ? 'bg-brand-500' : 'bg-line-strong',
                      )}
                    />
                  </button>

                  {index < steps.length - 1 ? (
                    <div className="flex items-center justify-center py-0.5">
                      <ArrowDown className="h-3.5 w-3.5 text-line-hover" />
                    </div>
                  ) : null}
                </Reveal>
              )
            })}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <Reveal delay={150} className="rounded-xl border border-line bg-white p-7 shadow-2xs sm:p-10">
              <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-chip pb-5 text-xs text-faint">
                {steps.map((step, idx) => (
                  <Fragment key={step.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStepId(step.id)}
                      className={cn(
                        'cursor-pointer transition-colors',
                        step.id === activeStep.id ? 'font-semibold text-ink' : 'hover:text-muted',
                      )}
                    >
                      {step.name}
                    </button>
                    {idx < steps.length - 1 ? <span aria-hidden="true">→</span> : null}
                  </Fragment>
                ))}
              </div>

              {/* Keyed by step so the details fade in each time the selection changes. */}
              <div key={activeStep.id} className="animate-fade-up">
              <h3 className="mb-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {activeStep.name}
              </h3>
              <p className="mb-6 text-xs tracking-wider text-subtle uppercase">{activeStep.role}</p>

              <p className="mb-8 text-base leading-relaxed text-muted">{activeStep.enables}</p>
              </div>

              <div className="flex justify-end border-t border-chip pt-5">
                <Link
                  to={serviceRoute(activeStep.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-brand-600"
                >
                  <span>{t.ecosystem.viewUnit}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
