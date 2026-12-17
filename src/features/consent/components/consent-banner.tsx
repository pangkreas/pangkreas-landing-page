import { Link } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import { useTranslation } from '@/hooks/useTranslation'

import { useConsentStore } from '../consent-store'
import { consentButtonClass } from './consent-button-class'


/** Small first-visit notice. Accept and reject carry equal weight on purpose. */
export function ConsentBanner() {
  const { t } = useTranslation()
  const c = t.consent
  const acceptAll = useConsentStore((state) => state.acceptAll)
  const rejectOptional = useConsentStore((state) => state.rejectOptional)
  const openPreferences = useConsentStore((state) => state.openPreferences)

  return (
    <section
      aria-label={c.bannerLabel}
      className="fixed inset-x-4 bottom-4 z-40 animate-fade-up rounded-xl border border-line bg-white p-5 shadow-lg sm:left-auto sm:max-w-md"
    >
      <p className="mb-4 text-xs leading-relaxed text-ink-soft">
        {c.bannerText}{' '}
        <Link to={ROUTES.cookies} className="font-medium text-brand-600 underline-offset-2 hover:underline">
          {c.policyLink}
        </Link>
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={acceptAll}
          className={`${consentButtonClass} bg-brand-700 text-white hover:bg-brand-800`}
        >
          {c.acceptAll}
        </button>
        <button
          type="button"
          onClick={rejectOptional}
          className={`${consentButtonClass} bg-brand-700 text-white hover:bg-brand-800`}
        >
          {c.rejectOptional}
        </button>
        <button
          type="button"
          onClick={openPreferences}
          className="cursor-pointer px-2 py-2 text-xs font-semibold text-brand-700 underline-offset-4 hover:underline"
        >
          {c.preferences}
        </button>
      </div>
    </section>
  )
}
