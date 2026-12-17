import { env } from '@/lib/env'

export const APP_NAME = env.appName

export const APP_DESCRIPTION = env.appDescription

export const APP_VERSION = '0.0.0'

export const CONTACT_EMAIL = env.contactEmail

export const COMPANY_LOCATION = 'Jakarta Selatan, Indonesia'

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
] as const
