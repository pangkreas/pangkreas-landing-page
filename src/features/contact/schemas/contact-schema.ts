import type { ContactFormValues } from '../types'

export type ContactFormError = 'errorName' | 'errorContact' | 'errorMessage'

/** Returns the translation key of the first failed rule, or null when valid. */
export function validateContactForm(values: ContactFormValues): ContactFormError | null {
  if (!values.name.trim()) return 'errorName'
  if (!values.emailOrPhone.trim()) return 'errorContact'
  if (!values.message.trim()) return 'errorMessage'

  return null
}
