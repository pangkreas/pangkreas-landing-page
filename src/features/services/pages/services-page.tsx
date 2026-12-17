import { PageIntro } from '@/components/common'
import { useTranslation } from '@/hooks/useTranslation'

import { BusinessUnits } from '../components/business-units'
import { ITSolutionsConsultative } from '../components/it-solutions-consultative'

export function ServicesPage() {
  const { t } = useTranslation()

  return (
    <>
      <PageIntro kicker={t.servicesPage.kicker} title={t.servicesPage.title} intro={t.servicesPage.intro} />
      <BusinessUnits />
      <ITSolutionsConsultative showUnitPageLink />
    </>
  )
}
