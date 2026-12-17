import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'

import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/cn'

import { useConsentStore } from '../consent-store'
import { consentButtonClass } from './consent-button-class'

/** Per-category choices. Optional categories start off unless the visitor turned them on before. */
export function ConsentPreferences() {
  const { t } = useTranslation()
  const c = t.consent
  const choices = useConsentStore((state) => state.choices)
  const savePreferences = useConsentStore((state) => state.savePreferences)
  const acceptAll = useConsentStore((state) => state.acceptAll)
  const rejectOptional = useConsentStore((state) => state.rejectOptional)
  const closePreferences = useConsentStore((state) => state.closePreferences)

  const [analytics, setAnalytics] = useState(choices?.analytics ?? false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const analyticsId = useId()

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    dialogRef.current?.querySelector<HTMLElement>('input:not([disabled]), button')?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [])

  // Escape closes; Tab stays inside the dialog.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      closePreferences()
      return
    }
    if (event.key !== 'Tab' || !dialogRef.current) return

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled])',
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 grid animate-fade-in place-items-center bg-night/50 p-4"
      onClick={(event) => event.target === event.currentTarget && closePreferences()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={handleKeyDown}
        className="max-h-[calc(100svh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-white p-6 shadow-xl sm:p-7"
      >
        <div className="mb-2 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold tracking-tight text-ink">
            {c.dialogTitle}
          </h2>
          <button
            type="button"
            onClick={closePreferences}
            aria-label={c.close}
            className="-mt-1 -mr-1 cursor-pointer rounded-md p-1.5 text-subtle transition-colors hover:bg-chip hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mb-5 text-xs leading-relaxed text-muted">{c.dialogIntro}</p>

        <ul className="mb-6 divide-y divide-line rounded-xl border border-line">
          <Category title={c.necessaryTitle} description={c.necessaryDesc} status={c.alwaysOn}>
            <Toggle checked disabled label={c.necessaryTitle} />
          </Category>
          <Category
            title={c.analyticsTitle}
            description={c.analyticsDesc}
            htmlFor={analyticsId}
          >
            <Toggle
              id={analyticsId}
              checked={analytics}
              onChange={setAnalytics}
              label={c.analyticsTitle}
            />
          </Category>
          <Category title={c.marketingTitle} description={c.marketingDesc} status={c.notUsed}>
            <Toggle checked={false} disabled label={c.marketingTitle} />
          </Category>
        </ul>

        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={rejectOptional}
            className={`${consentButtonClass} text-brand-700 hover:bg-chip`}
          >
            {c.rejectOptional}
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className={`${consentButtonClass} text-brand-700 hover:bg-chip`}
          >
            {c.acceptAll}
          </button>
          <button
            type="button"
            onClick={() => savePreferences({ analytics })}
            className={`${consentButtonClass} bg-brand-700 text-white hover:bg-brand-800`}
          >
            {c.save}
          </button>
        </div>
      </div>
    </div>
  )
}

function Category({
  children,
  description,
  htmlFor,
  status,
  title,
}: {
  children: ReactNode
  description: string
  htmlFor?: string
  status?: string
  title: string
}) {
  return (
    <li className="flex items-start justify-between gap-4 p-4">
      <div>
        <label htmlFor={htmlFor} className="mb-1 flex items-center gap-2 text-sm font-semibold text-ink">
          {title}
          {status ? (
            <span className="rounded bg-chip px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-subtle uppercase">
              {status}
            </span>
          ) : null}
        </label>
        <p className="text-xs leading-relaxed text-muted">{description}</p>
      </div>
      <div className="pt-0.5">{children}</div>
    </li>
  )
}

function Toggle({
  checked,
  disabled,
  id,
  label,
  onChange,
}: {
  checked: boolean
  disabled?: boolean
  id?: string
  label: string
  onChange?: (checked: boolean) => void
}) {
  return (
    <span className="relative inline-flex">
      <input
        id={id}
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        className="peer absolute inset-0 z-10 m-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
      <span
        aria-hidden="true"
        className={cn(
          'h-5 w-9 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-400 peer-focus-visible:ring-offset-2',
          checked ? 'bg-brand-600' : 'bg-line-strong',
          disabled && 'opacity-60',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
          checked && 'translate-x-4',
        )}
      />
    </span>
  )
}
