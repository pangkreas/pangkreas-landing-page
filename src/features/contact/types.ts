import type { ContactUnit } from '@/constants/units'
import type { Language } from '@/locales'

export interface ContactFormValues {
  name: string
  emailOrPhone: string
  unit: ContactUnit
  message: string
}

export interface ContactPayload extends ContactFormValues {
  locale: Language
  source: 'website-contact'
}

/** `api`: posted to the contact endpoint. `email`: handed to the visitor's mail app. */
export type ContactDelivery = 'api' | 'email'
