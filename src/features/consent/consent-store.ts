import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * The visitor's cookie and tracking choices.
 *
 * Stored in localStorage (key `pangkreas_consent`), not in a cookie: nothing
 * on the server needs to read it, and it never leaves the browser. Bump
 * `CONSENT_VERSION` when categories or their purposes change, so every
 * visitor is asked again.
 */
export const CONSENT_VERSION = 1
const STORAGE_KEY = 'pangkreas_consent'

export type ConsentChoices = {
  /** Umami visitor analytics. */
  analytics: boolean
  /** No marketing technology is used yet, so this can only be false. */
  marketing: false
}

type ConsentState = {
  /** `null` until the visitor makes a choice: browsing alone is not consent. */
  choices: ConsentChoices | null
  decidedAt: string | null
  preferencesOpen: boolean
  acceptAll: () => void
  rejectOptional: () => void
  savePreferences: (choices: Pick<ConsentChoices, 'analytics'>) => void
  openPreferences: () => void
  closePreferences: () => void
}

const decide = (analytics: boolean) => ({
  choices: { analytics, marketing: false as const },
  decidedAt: new Date().toISOString(),
  preferencesOpen: false,
})

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      choices: null,
      decidedAt: null,
      preferencesOpen: false,
      acceptAll: () => set(decide(true)),
      rejectOptional: () => set(decide(false)),
      savePreferences: ({ analytics }) => set(decide(analytics)),
      openPreferences: () => set({ preferencesOpen: true }),
      closePreferences: () => set({ preferencesOpen: false }),
    }),
    {
      name: STORAGE_KEY,
      version: CONSENT_VERSION,
      partialize: ({ choices, decidedAt }) => ({ choices, decidedAt }),
      // A stored choice from an older version is discarded, so the banner shows again.
      migrate: () => ({ choices: null, decidedAt: null }),
    },
  ),
)

export function useAnalyticsConsent() {
  return useConsentStore((state) => state.choices?.analytics === true)
}

/**
 * The same choices in Google Consent Mode v2 terms, for if Google tags are
 * ever added: call `gtag('consent', 'default', …)` with every value `denied`
 * before any tag loads, then `gtag('consent', 'update', toGoogleConsentMode(choices))`
 * whenever the choices change. Not used today: the site loads no Google tags.
 */
export function toGoogleConsentMode(choices: ConsentChoices | null) {
  const analytics = choices?.analytics ? 'granted' : 'denied'
  const marketing = choices?.marketing ? 'granted' : 'denied'

  return {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    functionality_storage: 'granted',
    security_storage: 'granted',
  } as const
}
