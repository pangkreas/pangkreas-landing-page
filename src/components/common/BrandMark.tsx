import type { SVGProps } from 'react'

import { cn } from '@/lib/cn'

export type BrandMarkProps = SVGProps<SVGSVGElement>

/**
 * The Pangkreas icon (three stacked pages with a folded corner), traced from
 * the logo artwork without the wordmark. Decorative by default: pair it with
 * visible text, or pass `aria-label` and `role="img"` when used alone.
 */
export function BrandMark({ className, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 342 261"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={props['aria-label'] ? undefined : true}
      className={cn('h-6 w-auto shrink-0', className)}
      {...props}
    >
      {/* Back page */}
      <path d="M47 3.5a3 3 0 0 1 3.4-3L338 43.6a3 3 0 0 1 2.6 3V60H47z" fill="#32617b" />
      {/* Middle page */}
      <path d="M23 25.4a3 3 0 0 1 3.3-3L338.3 44a3 3 0 0 1 2.7 3V64H23z" fill="#3b6e8b" />
      {/* Front page with the bottom-right corner folded back */}
      <path
        d="M0 47a3 3 0 0 1 3-3h335a3 3 0 0 1 3 3v122H269v89a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z"
        fill="#4a7598"
      />
      <path d="M269 169h72l-72 30z" fill="#325c75" />
    </svg>
  )
}
