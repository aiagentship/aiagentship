'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Each route inherits a restrained accent from its lead agent avatar.
// Deep green remains the anchor for primary CTAs.
const ACCENTS: Array<[RegExp, string]> = [
  [/^\/who-we-serve/, '#9AD9A8'],
  [/^\/services/, '#8FB8DC'],
  [/^\/diagnostics/, '#B7A6E8'],
  [/^\/audit/, '#C9A6E8'],
  [/^\/guides/, '#8FD9C0'],
  [/^\/about/, '#F0B7A6'],
  [/^\/agent-factory/, '#C9A6E8'],
  [/^\/ai-departments/, '#8FB8DC'],
  [/^\/workflows/, '#8FD9C0'],
  [/^\/what-we-ship\/company-brain/, '#9AD9A8'],
  [/^\/what-we-ship\/company-harness/, '#8FB8DC'],
  [/^\/what-we-ship\/document-processing/, '#C9A6E8'],
  [/^\/what-we-ship\/fine-tuning/, '#8FD9C0'],
]

export function PageAccent() {
  const pathname = usePathname()

  useEffect(() => {
    const color = ACCENTS.find(([pattern]) => pattern.test(pathname))?.[1] ?? '#0D4A36'
    document.documentElement.style.setProperty('--page-agent-accent', color)
  }, [pathname])

  return null
}
