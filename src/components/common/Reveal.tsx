import type { CSSProperties, ElementType, ReactNode } from 'react'

import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'

export interface RevealProps {
  children?: ReactNode
  className?: string
  /** Delay in milliseconds, for staggering items in a list. */
  delay?: number
  /** Element to render. Defaults to `div`. */
  as?: ElementType
  /** `up` fades in while rising slightly; `fade` only fades. */
  variant?: 'up' | 'fade'
}

/** Fades its content in, with an ease-in-out curve, when it scrolls into view. */
export function Reveal({ as: Component = 'div', children, className, delay = 0, variant = 'up' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>()
  const style: CSSProperties = { transitionDelay: inView ? `${delay}ms` : '0ms' }

  return (
    <Component
      ref={ref}
      style={style}
      className={cn(
        'transition-[opacity,translate] duration-700 ease-(--ease-smooth) motion-reduce:translate-y-0',
        inView ? 'translate-y-0 opacity-100' : cn('opacity-0', variant === 'up' && 'translate-y-4'),
        className,
      )}
    >
      {children}
    </Component>
  )
}
