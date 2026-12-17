import { useMutation } from '@/lib/query'

import { submitContact } from '../api/contact-api'
import type { ContactPayload } from '../types'

interface SubmitContactVariables {
  payload: ContactPayload
  unitLabel: string
}

export function useSubmitContact() {
  return useMutation({
    mutationFn: ({ payload, unitLabel }: SubmitContactVariables) =>
      submitContact(payload, unitLabel),
  })
}
