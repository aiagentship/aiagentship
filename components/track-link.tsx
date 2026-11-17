'use client'

import Link from 'next/link'
import { track } from '@vercel/analytics/react'
import type { MouseEvent, ReactNode } from 'react'

type TrackLinkProps = {
  href: string
  event: string
  properties?: Record<string, string | number | boolean | null | undefined>
  className?: string
  children: ReactNode
}

// Server-rendered CTA link that reports a custom event on click.
// Navigation still happens normally; tracking is fire-and-forget.
export function TrackLink({ href, event, properties, className, children }: TrackLinkProps) {
  const onClick = (_e: MouseEvent<HTMLAnchorElement>) => {
    try {
      track(event, properties)
    } catch {
      // Analytics must never block a CTA.
    }
  }

  if (href.startsWith('http')) {
    return (
      <a href={href} className={className} onClick={onClick} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
