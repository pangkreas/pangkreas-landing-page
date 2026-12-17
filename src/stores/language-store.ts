import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Language } from '@/locales'

const STORAGE_KEY = 'pangkreas_language_pref'

type LanguageState = {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
}

// English is the default until the visitor picks a language.
const DEFAULT_LANGUAGE: Language = 'en'

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: DEFAULT_LANGUAGE,
      setLanguage: (language) => set({ language }),
      toggleLanguage: () =>
        set((state) => ({ language: state.language === 'id' ? 'en' : 'id' })),
    }),
    { name: STORAGE_KEY },
  ),
)
