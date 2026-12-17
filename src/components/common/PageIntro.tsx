import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

export interface PageIntroProps {
  kicker: string
  title: string
  intro?: string
  children?: ReactNode
  className?: string
}

/** Opening block for a top-level page: small kicker, large title, lead paragraph. */
export function PageIntro({ children, className, intro, kicker, title }: PageIntroProps) {
  return (
    <section className={cn('pt-14 pb-16 md:pt-20 md:pb-20', className)}>
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-3xl animate-fade-up">
          <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-subtle uppercase">
            {kicker}
          </span>
          <h1 className="mb-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-ink sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {intro ? (
            <p className="text-lg leading-relaxed font-normal text-muted sm:text-xl">{intro}</p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  )
}
