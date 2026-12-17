import { CONTACT_EMAIL } from '@/constants/app'
import { apiClient } from '@/lib/axios'
import { env } from '@/lib/env'

import type { ContactDelivery, ContactPayload } from '../types'

function buildMailtoUrl(payload: ContactPayload, unitLabel: string) {
  const subject = `[${unitLabel}] ${payload.name}`
  const body = [
    payload.message,
    '',
    '—',
    `${payload.name}`,
    payload.emailOrPhone,
  ].join('\n')

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Sends an inquiry to `VITE_CONTACT_API_URL` when it is configured. Without an
 * endpoint, opens the visitor's mail app with the message filled in instead.
 */
export async function submitContact(
  payload: ContactPayload,
  unitLabel: string,
): Promise<ContactDelivery> {
  if (env.contactApiUrl) {
    await apiClient.post(env.contactApiUrl, payload, { timeout: 10_000 })
    return 'api'
  }

  window.location.href = buildMailtoUrl(payload, unitLabel)
  return 'email'
}
