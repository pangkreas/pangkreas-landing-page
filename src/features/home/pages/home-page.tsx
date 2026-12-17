import { Ecosystem, Philosophy } from '@/features/about'
import { BusinessUnits, ITSolutionsConsultative } from '@/features/services'

import { ClosingCta } from '../components/closing-cta'
import { Hero } from '../components/hero'

export function HomePage() {
  return (
    <>
      <Hero />
      <BusinessUnits />
      <ITSolutionsConsultative showUnitPageLink />
      <Philosophy />
      <Ecosystem />
      <ClosingCta />
    </>
  )
}
