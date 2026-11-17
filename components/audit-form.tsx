'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { track } from '@vercel/analytics/react'
import { AUDIT_SECTION } from '@/lib/offer'

type Props = {
  variant?: 'hero' | 'section'
  id?: string
}

export function AuditForm({ variant = 'section', id = 'audit-form' }: Props) {
  const router = useRouter()
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  function normalize(input: string) {
    const trimmed = input.trim()
    if (!trimmed) return ''
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const target = normalize(url)
    try {
      const parsed = new URL(target)
      if (!parsed.hostname.includes('.')) throw new Error('invalid')
    } catch {
      setError('Enter a valid website URL, like yourcompany.com')
      return
    }
    setError('')
    track('audit_started', { variant })
    router.push(`/audit?url=${encodeURIComponent(target)}`)
  }

  return (
    <form onSubmit={onSubmit} className={variant === 'hero' ? '' : 'glass-panel glass-inset p-5 sm:p-6'}>
      <label htmlFor={`${id}-url`} className="block text-sm font-semibold">
        {AUDIT_SECTION.inputLabel}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          id={`${id}-url`}
          type="text"
          inputMode="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={AUDIT_SECTION.placeholder}
          className="glass-input min-w-0 flex-1 px-4 py-3 text-[15px] w-full"
          required
        />
        <button type="submit" className="glass-button glass-button--primary whitespace-nowrap w-full sm:w-auto">
          {AUDIT_SECTION.button}
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-[13px]" style={{ color: 'var(--destructive)' }} role="alert">
          {error}
        </p>
      ) : (
        <p className="mt-3 text-[13px] text-text-dim">{AUDIT_SECTION.microcopy}</p>
      )}
    </form>
  )
}
