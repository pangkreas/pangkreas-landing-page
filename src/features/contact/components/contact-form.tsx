import { useRef, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'

import { parseContactUnit, UNIT_ORDER, type ContactUnit } from '@/constants/units'
import { useTranslation } from '@/hooks/useTranslation'
import { trackEvent } from '@/lib/analytics'

import { useSubmitContact } from '../hooks/use-submit-contact'
import { CONTACT_LIMITS, validateContactForm, type ContactFormError } from '../schemas/contact-schema'
import type { ContactFormValues } from '../types'

const fieldClass =
  'w-full rounded-md border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder-faint transition-colors focus:border-brand-500 focus:outline-none'

const labelClass = 'mb-1.5 block text-xs font-medium text-ink-soft'

interface ContactFormProps {
  initialUnit: ContactUnit
}

export function ContactForm({ initialUnit }: ContactFormProps) {
  const { language, t } = useTranslation()
  const c = t.contact
  const submitContact = useSubmitContact()

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    emailOrPhone: '',
    unit: initialUnit,
    message: '',
  })
  const [validationError, setValidationError] = useState<ContactFormError | null>(null)
  // Hidden from people; bots that fill every field give themselves away.
  const [honeypot, setHoneypot] = useState('')
  const started = useRef(false)

  // Analytics gets only the fact that the form was used and the chosen unit, never what was typed.
  const handleFirstInput = () => {
    if (started.current) return
    started.current = true
    trackEvent('contact_form_started', { unit: values.unit })
  }

  const unitLabel = (unit: ContactUnit) =>
    unit === 'general' ? c.form.generalOption : t.whatWeDo.units[unit].name

  const updateField = <K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const error = validateContactForm(values)
    setValidationError(error)
    if (error) return

    if (honeypot) return

    const trimmed = {
      ...values,
      name: values.name.trim(),
      emailOrPhone: values.emailOrPhone.trim(),
      message: values.message.trim(),
    }
    submitContact.mutate(
      {
        payload: { ...trimmed, locale: language, source: 'website-contact' },
        unitLabel: unitLabel(values.unit),
      },
      {
        onSuccess: (delivery) =>
          trackEvent('contact_form_submitted', { unit: values.unit, delivery }),
      },
    )
  }

  const handleReset = () => {
    setValues({ name: '', emailOrPhone: '', unit: 'general', message: '' })
    setValidationError(null)
    started.current = false
    submitContact.reset()
  }

  if (submitContact.isSuccess) {
    const template = submitContact.data === 'email' ? c.form.successMessageEmail : c.form.successMessage
    const successMessage = template
      .replace('{name}', values.name)
      .replace('{unit}', unitLabel(values.unit))

    return (
      <div className="animate-fade-up py-10 text-center" role="status">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-chip text-ink">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mb-2 text-xl font-semibold text-ink">{c.form.successTitle}</h2>
        <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-muted">{successMessage}</p>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer rounded-md bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-chip"
        >
          {c.form.resetButton}
        </button>
      </div>
    )
  }

  const errorMessage = validationError
    ? c.form[validationError]
    : submitContact.isError
      ? c.form.submitError
      : null

  return (
    <form onSubmit={handleSubmit} onInput={handleFirstInput} className="space-y-5" noValidate>
      {errorMessage ? (
        <div
          role="alert"
          className="animate-fade-in rounded-md border border-[#F8D7DA] bg-[#FDF2F2] p-3 text-xs text-[#842029]"
        >
          {errorMessage}
        </div>
      ) : null}

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {c.form.nameLabel}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name}
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder={c.form.namePlaceholder}
            aria-invalid={validationError === 'errorName' || undefined}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="emailOrPhone" className={labelClass}>
            {c.form.emailPhoneLabel}
          </label>
          <input
            type="text"
            id="emailOrPhone"
            name="emailOrPhone"
            autoComplete="email"
            maxLength={CONTACT_LIMITS.emailOrPhone}
            value={values.emailOrPhone}
            onChange={(event) => updateField('emailOrPhone', event.target.value)}
            placeholder={c.form.emailPhonePlaceholder}
            aria-invalid={validationError === 'errorContact' || validationError === 'errorContactFormat' || undefined}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="unit" className={labelClass}>
          {c.form.areaLabel}
        </label>
        <select
          id="unit"
          name="unit"
          value={values.unit}
          onChange={(event) => updateField('unit', parseContactUnit(event.target.value))}
          className={fieldClass}
        >
          {UNIT_ORDER.map((id) => (
            <option key={id} value={id}>
              {t.whatWeDo.units[id].name}
            </option>
          ))}
          <option value="general">{c.form.generalOption}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          {c.form.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => updateField('message', event.target.value)}
          placeholder={c.form.messagePlaceholder}
          aria-invalid={validationError === 'errorMessage' || undefined}
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitContact.isPending}
          className="w-full cursor-pointer rounded-md bg-brand-700 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitContact.isPending ? c.form.submitting : c.form.submitButton}
        </button>
      </div>
    </form>
  )
}
