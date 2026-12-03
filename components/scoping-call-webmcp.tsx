'use client'

import { BUILD_TIER_LABEL, BOOKING_URL } from '@/lib/offer'

export function ScopingCallWebMCP() {
  return (
    <a
      href={BOOKING_URL}
      className="glass-button glass-button--primary"
    >
      Book 15-minute scoping call for {BUILD_TIER_LABEL}
    </a>
  )
}
