'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Every route change starts at the top of the new page.
 * Hash-only changes are ignored so in-page anchors keep working.
 */
export function ScrollToTop() {
  const pathname = usePathname()

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
