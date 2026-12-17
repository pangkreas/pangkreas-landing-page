import { en } from './en'
import { id } from './id'
import type { Language, TranslationSchema } from './types'

export const translations: Record<Language, TranslationSchema> = { id, en }

export const LANGUAGES: readonly Language[] = ['id', 'en']

export type { Language, TranslationSchema, UnitTranslation } from './types'
