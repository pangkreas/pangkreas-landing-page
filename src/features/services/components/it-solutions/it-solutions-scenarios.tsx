import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { Reveal } from '@/components/common'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

import { SectionShell } from './section-shell'

/** Section of common problems; each opens to its usual root cause and our approach. */
export function ITSolutionsScenarios() {
  const { t } = useTranslation()
  const [expandedIndex, setExpandedIndex] = useState(0)
  const sec = t.itSolutionsSection

  return (
    <SectionShell className="bg-canvas">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-24 lg:col-span-4">
          <h2 className="text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
            {sec.problemTitle}
          </h2>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <div className="divide-y divide-line border-t border-b border-line">
            {sec.scenarios.map((scenario, idx) => {
              const isOpen = expandedIndex === idx
              const panelId = `it-scenario-${idx}`

              return (
                <div key={scenario.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setExpandedIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                  >
                    <span
                      className={cn(
                        'text-base font-medium transition-colors sm:text-lg',
                        isOpen ? 'font-semibold text-ink' : 'text-ink-soft group-hover:text-ink',
                      )}
                    >
                      {scenario.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'mt-1 h-4 w-4 shrink-0 text-subtle transition-transform duration-300',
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
                      <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                        <p className="leading-relaxed text-muted">
                          <span className="mb-1 block text-xs text-faint">{sec.commonHurdle}</span>
                          {scenario.typicalRoot}
                        </p>
                        <p className="leading-relaxed text-ink">
                          <span className="mb-1 block text-xs font-medium text-brand-600">{sec.ourApproach}</span>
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
      </div>
    </SectionShell>
  )
}
