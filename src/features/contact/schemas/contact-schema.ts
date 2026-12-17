import type { ContactFormValues } from '../types'

export type ContactFormError =
  | 'errorName'
  | 'errorContact'
  | 'errorContactFormat'
  | 'errorMessage'
  | 'errorTooLong'

export const CONTACT_LIMITS = { name: 100, emailOrPhone: 254, message: 5000 } as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// 8–15 digits, optionally led by +, with spaces, dots, dashes or brackets between.
const PHONE_PATTERN = /^\+?[\d\s().-]{8,20}$/

function isEmailOrPhone(value: string) {
  if (value.includes('@')) return EMAIL_PATTERN.test(value)
  const digits = value.replace(/\D/g, '').length
  return PHONE_PATTERN.test(value) && digits >= 8 && digits <= 15
}

/** Returns the translation key of the first failed rule, or null when valid. */
export function validateContactForm(values: ContactFormValues): ContactFormError | null {
  const name = values.name.trim()
  const emailOrPhone = values.emailOrPhone.trim()
  const message = values.message.trim()

  if (!name) return 'errorName'
  if (!emailOrPhone) return 'errorContact'
  if (!isEmailOrPhone(emailOrPhone)) return 'errorContactFormat'
  if (!message) return 'errorMessage'
  if (
    name.length > CONTACT_LIMITS.name ||
    emailOrPhone.length > CONTACT_LIMITS.emailOrPhone ||
    message.length > CONTACT_LIMITS.message
  ) {
    return 'errorTooLong'
  }

  return null
}
