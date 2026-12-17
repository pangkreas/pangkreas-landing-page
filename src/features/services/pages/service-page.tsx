import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/common'
import { contactRoute, ROUTES, serviceRoute } from '@/constants/routes'
import { isUnitId, UNIT_IMAGES, UNIT_ORDER, type UnitId } from '@/constants/units'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

import { ITSolutionsConsultative } from '../components/it-solutions-consultative'

export function ServicePage() {
  const { unitId } = useParams()

  if (!isUnitId(unitId)) {
    return <Navigate to={ROUTES.home} replace />
  }

  // Keyed so image error state resets when moving between units.
  return <ServiceDetail key={unitId} unitId={unitId} />
}

function ServiceDetail({ unitId }: { unitId: UnitId }) {
  const { t } = useTranslation()
  const [imgError, setImgError] = useState(false)

  const unit = t.whatWeDo.units[unitId]
  const image = UNIT_IMAGES[unitId]
  const otherUnits = UNIT_ORDER.filter((id) => id !== unitId)

  return (
    <div className="bg-canvas">
      <section className="pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Link
            to={ROUTES.home}
            className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.unitPage.backToHome}</span>
          </Link>

          <div
            className={
              image ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16' : 'max-w-3xl'
            }
          >
            <div className={cn('animate-fade-up', image && 'lg:col-span-6')}>
              <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
                {unit.category}
              </span>
              <h1 className="mb-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-ink sm:text-5xl md:text-6xl">
                {unit.name}
              </h1>
              <p className="mb-6 text-lg leading-relaxed font-normal text-muted sm:text-xl">
                {unit.shortDesc}
              </p>
              <p className="mb-8 text-sm leading-relaxed text-ink-soft sm:text-base">{unit.summary}</p>

              <Link
                to={contactRoute(unitId)}
                className="group inline-flex items-center gap-2 rounded-md bg-brand-700 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-800 sm:text-sm"
              >
                <span>{t.unitPage.inquireUnit}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {image ? (
              <div className="animate-fade-in [animation-delay:200ms] [animation-duration:900ms] lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                  {!imgError ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      onError={() => setImgError(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full items-center justify-center p-8 text-xs text-faint">
                      <span>{unit.name}</span>
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-14">
            <Reveal>
              <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-subtle uppercase">
                {t.unitPage.capabilities}
              </h2>
              <ul className="space-y-3 text-sm text-ink">
                {unit.keyCapabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-subtle uppercase">
                {t.unitPage.whoItServes}
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                {unit.typicalEngagement}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <h2 className="mb-4 text-xs font-semibold tracking-[0.18em] text-subtle uppercase">
                {t.unitPage.approach}
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">{unit.operatingFocus}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {unitId === 'it-solutions' ? <ITSolutionsConsultative /> : null}

      <section className="border-t border-line bg-canvas py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <h2 className="mb-6 text-xs font-semibold tracking-[0.18em] text-subtle uppercase">
            {t.unitPage.otherUnits}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherUnits.map((id, index) => {
              const other = t.whatWeDo.units[id]

              return (
                <Reveal key={id} delay={index * 70} className="h-full">
                <Link
                  to={serviceRoute(id)}
                  className="group flex h-full flex-col justify-between rounded-xl border border-line bg-white p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover hover:shadow-sm"
                >
                  <span className="mb-1.5 block text-[11px] text-subtle">{other.category}</span>
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-ink">{other.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </span>
                </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
