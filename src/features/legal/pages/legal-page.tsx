import { Fragment } from 'react'

import { PageIntro } from '@/components/common'
import { CONTACT_EMAIL } from '@/constants/app'
import { useTranslation } from '@/hooks/useTranslation'

import { cookiePolicy } from '../content/cookies'
import { privacyPolicy } from '../content/privacy'

const DOCUMENTS = { privacy: privacyPolicy, cookies: cookiePolicy }
const PLACEHOLDER = /(\[TO CONFIRM:[^\]]*\])/

/** Renders text with `{email}` filled in and `[TO CONFIRM: …]` placeholders highlighted. */
function RichText({ text }: { text: string }) {
  return text
    .replaceAll('{email}', CONTACT_EMAIL)
    .split(PLACEHOLDER)
    .map((part, index) =>
      PLACEHOLDER.test(part) ? (
        <mark key={index} className="rounded bg-amber-100 px-1 text-amber-900">
          {part}
        </mark>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    )
}

export function LegalPage({ document }: { document: keyof typeof DOCUMENTS }) {
  const { language } = useTranslation()
  const doc = DOCUMENTS[document][language]

  return (
    <>
      <PageIntro kicker={doc.kicker} title={doc.title} intro={doc.intro}>
        <p className="mt-6 text-xs text-subtle">
          {doc.updatedLabel}: <RichText text={doc.updated} />
        </p>
      </PageIntro>

      <section className="border-t border-line bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-3xl space-y-10">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">{section.heading}</h2>
                <div className="space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                  {section.body.map((block, index) =>
                    typeof block === 'string' ? (
                      <p key={index}>
                        <RichText text={block} />
                      </p>
                    ) : (
                      <ul key={index} className="space-y-2">
                        {block.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                            <span>
                              <RichText text={item} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function PrivacyPage() {
  return <LegalPage document="privacy" />
}

export function CookiesPage() {
  return <LegalPage document="cookies" />
}
