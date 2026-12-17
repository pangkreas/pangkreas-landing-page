import { PageIntro } from '@/components/common'
import { useTranslation } from '@/hooks/useTranslation'

import { Ecosystem } from '../components/ecosystem'
import { Philosophy } from '../components/philosophy'

export function AboutPage() {
  const { t } = useTranslation()

  return (
    <>
      <PageIntro kicker={t.aboutPage.kicker} title={t.aboutPage.title} intro={t.aboutPage.intro} />
      <Philosophy />
      <Ecosystem />
    </>
  )
}
