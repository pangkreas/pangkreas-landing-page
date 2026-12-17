import { useEffect, useRef, useState } from 'react'

/**
 * Reports whether the element has entered the viewport. With `once` (the
 * default) it stays true after the first time, so content does not fade back
 * out when scrolled past.
 */
export function useInView<TElement extends Element>({
  once = true,
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.15,
}: { once?: boolean; rootMargin?: string; threshold?: number } = {}) {
  const ref = useRef<TElement>(null)
  // Without IntersectionObserver (very old browsers), just show everything.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, rootMargin, threshold])

  return { ref, inView }
}
