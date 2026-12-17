import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

interface SectionShellProps {
  children: ReactNode
  className?: string
  id?: string
}

/**
 * Full-width band with the site's container, shared by the IT Solutions
 * sections. From tablet width up each section fills at least one screen
 * (viewport height minus the 4rem header) with its content centred vertically;
 * on phones it sizes to its content so short sections don't leave empty space.
 */
export function SectionShell({ children, className, id }: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        'flex items-center border-t border-line py-16 md:min-h-[calc(100svh-4rem)] md:py-24',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">{children}</div>
    </section>
  )
}
