'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Adds a restrained fade-up reveal to page sections below the fold.
 * Sections already in view start visible, so there is no flash.
 */
export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('main > section:not(.hero-section):not([data-no-reveal])'))
    if (nodes.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px' },
    )

    for (const node of nodes) {
      if (node.classList.contains('reveal')) continue
      const rect = node.getBoundingClientRect()
      node.classList.add('reveal')
      if (rect.top < window.innerHeight * 0.9) node.classList.add('is-visible')
      else observer.observe(node)
    }

    return () => observer.disconnect()
  }, [pathname])

  return null
}
