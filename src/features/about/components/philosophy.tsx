import { Reveal } from '@/components/common'
import { SECTION_IDS } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

export function Philosophy() {
  const { t } = useTranslation()

  return (
    <section
      id={SECTION_IDS.philosophy}
      className="border-t border-line bg-canvas py-24 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <Reveal variant="fade" className="lg:col-span-4">
            <span className="block text-xs font-semibold tracking-[0.25em] text-subtle uppercase">
              {t.philosophy.kicker}
            </span>
          </Reveal>
          <Reveal delay={120} className="max-w-3xl lg:col-span-8">
            <h2 className="mb-6 text-3xl leading-[1.16] font-semibold tracking-tight text-balance text-ink sm:text-4xl md:text-5xl">
              {t.philosophy.heading}
            </h2>
            <p className="text-lg leading-relaxed font-normal text-ink-soft sm:text-xl">
              {t.philosophy.supportingCopy}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
