import { useConsentStore } from '../consent-store'
import { useAnalyticsTracking } from '../hooks/use-analytics-tracking'
import { ConsentBanner } from './consent-banner'
import { ConsentPreferences } from './consent-preferences'

/** Shows the banner until the visitor decides, the preferences dialog on request, and runs analytics. */
export function ConsentManager() {
  const decided = useConsentStore((state) => state.choices !== null)
  const preferencesOpen = useConsentStore((state) => state.preferencesOpen)

  useAnalyticsTracking()

  if (preferencesOpen) return <ConsentPreferences />
  return decided ? null : <ConsentBanner />
}
