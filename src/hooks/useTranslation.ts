import { useEffect } from 'react'

import { translations } from '@/locales'
import { useLanguageStore } from '@/stores/language-store'

export function useTranslation() {
  const language = useLanguageStore((state) => state.language)
  const setLanguage = useLanguageStore((state) => state.setLanguage)
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)

  return { language, setLanguage, toggleLanguage, t: translations[language] }
}

export function useDocumentLanguage() {
  const language = useLanguageStore((state) => state.language)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
}
