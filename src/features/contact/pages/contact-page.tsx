import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Clock, Mail, MapPin } from 'lucide-react'

import { CONTACT_EMAIL } from '@/constants/app'
import { ROUTES } from '@/constants/routes'
import { parseContactUnit } from '@/constants/units'
import { useTranslation } from '@/hooks/useTranslation'

import { ContactForm } from '../components/contact-form'

export function ContactPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const initialUnit = parseContactUnit(searchParams.get('unit'))
  const c = t.contact

  const details = [
    {
      icon: Mail,
      label: c.directEmail,
      value: (
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-ink hover:underline">
          {CONTACT_EMAIL}
        </a>
      ),
    },
    {
      icon: MapPin,
      label: c.location,
      value: <p className="font-medium text-ink">{c.locationCity}</p>,
    },
    {
      icon: Clock,
      label: c.operatingHours,
      value: <p className="font-medium text-ink">{c.hoursTime}</p>,
    },
  ]

  return (
    <section className="bg-canvas py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Link
          to={ROUTES.home}
          className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.unitPage.backToHome}</span>
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="animate-fade-up lg:col-span-5">
            <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
              {c.kicker}
            </span>
            <h1 className="mb-5 text-3xl leading-[1.14] font-semibold tracking-tight text-balance text-ink sm:text-4xl md:text-5xl">
              {c.title}
            </h1>
            <p className="mb-10 max-w-md text-sm leading-relaxed text-muted sm:text-base">{c.subtitle}</p>

            <div className="space-y-6 border-t border-line pt-6 text-sm text-ink-soft">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
                  <div>
                    <span className="block text-xs tracking-wider text-faint uppercase">{label}</span>
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:150ms] lg:col-span-7">
            <div className="rounded-2xl border border-line bg-white p-7 sm:p-10">
              {/* Keyed so following a link for another unit resets the form. */}
              <ContactForm key={initialUnit} initialUnit={initialUnit} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
