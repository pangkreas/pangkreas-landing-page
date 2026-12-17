import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/common'
import { SECTION_IDS, serviceRoute } from '@/constants/routes'
import { UNIT_IMAGES, UNIT_ORDER } from '@/constants/units'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

const ALL_CATEGORIES = 'all'

function filterButtonClass(isActive: boolean) {
  return cn(
    'cursor-pointer rounded-md px-3.5 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors',
    isActive ? 'bg-brand-700 text-white' : 'text-muted hover:bg-chip hover:text-ink',
  )
}

export function BusinessUnits() {
  const { t } = useTranslation()
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({})
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORIES)

  const units = UNIT_ORDER.map((id) => ({ ...t.whatWeDo.units[id], image: UNIT_IMAGES[id] }))
  const categories = Array.from(new Set(units.map((unit) => unit.category)))

  // Category labels are translated, so a filter picked in one language no
  // longer matches after switching: fall back to showing every unit.
  const category = categories.includes(activeCategory) ? activeCategory : ALL_CATEGORIES
  const visibleUnits =
    category === ALL_CATEGORIES ? units : units.filter((unit) => unit.category === category)

  return (
    <section id={SECTION_IDS.whatWeDo} className="border-t border-line py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <Reveal>
            <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
              {t.whatWeDo.kicker}
            </span>
            <h2 className="mb-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
              {t.whatWeDo.title}
            </h2>
            <p className="mb-8 text-sm leading-relaxed font-normal text-muted sm:text-base">
              {t.whatWeDo.subtitle}
            </p>

            <div className="flex flex-wrap gap-1.5 lg:flex-col" role="group" aria-label="Business unit categories">
              <button
                type="button"
                onClick={() => setActiveCategory(ALL_CATEGORIES)}
                aria-pressed={category === ALL_CATEGORIES}
                className={filterButtonClass(category === ALL_CATEGORIES)}
              >
                {t.whatWeDo.allCategories}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={category === cat}
                  className={filterButtonClass(category === cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            </Reveal>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {visibleUnits.map((unit, index) => {
              const showImage = unit.image && !imgErrors[unit.id]

              return (
                <Reveal key={`${category}-${unit.id}`} delay={Math.min(index, 4) * 80}>
                <Link
                  to={serviceRoute(unit.id)}
                  className="group block w-full rounded-xl border border-line bg-white p-6 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-line-hover hover:shadow-sm sm:p-7"
                >
                  <div
                    className={
                      unit.image ? 'grid grid-cols-1 items-center gap-6 md:grid-cols-12' : 'flex flex-col'
                    }
                  >
                    <div className={cn(unit.image && 'flex flex-col justify-between md:col-span-7')}>
                      <div>
                        <span className="mb-2 block text-xs text-subtle">{unit.category}</span>
                        <h3 className="mb-2 flex items-center justify-between text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                          <span>{unit.name}</span>
                          <ArrowUpRight className="ml-2 h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-ink" />
                        </h3>
                        <p className="mb-4 text-sm leading-relaxed font-normal text-muted">
                          {unit.shortDesc}
                        </p>
                      </div>

                      <div className="border-t border-chip pt-3 text-xs font-medium text-brand-600 transition-colors group-hover:text-ink">
                        {t.whatWeDo.exploreUnit}
                      </div>
                    </div>

                    {unit.image ? (
                      <div className="overflow-hidden rounded-lg border border-line bg-surface md:col-span-5">
                        {showImage ? (
                          <img
                            src={unit.image.src}
                            alt={unit.image.alt}
                            onError={() => setImgErrors((prev) => ({ ...prev, [unit.id]: true }))}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="flex aspect-[4/3] w-full items-center justify-center bg-chip p-4 text-xs text-faint">
                            <span>{unit.name}</span>
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
