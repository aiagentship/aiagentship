'use client'

import { useState } from 'react'
import { track } from '@vercel/analytics/react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => ({}))
        throw new Error(body.error || 'Something went wrong. Please try again.')
      }
      setStatus('sent')
      form.reset()
      track('contact_submitted', { location: 'contact_form' })
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="glass-panel glass-strong p-8 text-center">
        <h2 className="!text-2xl">Thanks, message received.</h2>
        <p className="mt-3 text-muted-foreground">
          We reply within one business day. In the meantime, run the free Agent-Ready Website Audit for an instant
          AI-readiness score.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="glass-panel p-8 md:p-10 space-y-5">
      <div>
        <label htmlFor="lead-name" className="block text-sm font-semibold">
          Name
        </label>
        <input id="lead-name" name="name" type="text" required className="glass-input mt-2 w-full px-4 py-3 text-[15px]" />
      </div>
      <div>
        <label htmlFor="lead-email" className="block text-sm font-semibold">
          Work email
        </label>
        <input id="lead-email" name="email" type="email" required className="glass-input mt-2 w-full px-4 py-3 text-[15px]" />
      </div>
      <div>
        <label htmlFor="lead-website" className="block text-sm font-semibold">
          Company website
        </label>
        <input
          id="lead-website"
          name="website"
          type="text"
          inputMode="url"
          required
          placeholder="yourcompany.com"
          className="glass-input mt-2 w-full px-4 py-3 text-[15px]"
        />
      </div>
      <div>
        <label htmlFor="lead-goal" className="block text-sm font-semibold">
          What are you trying to improve? <span className="font-normal text-text-dim">(optional)</span>
        </label>
        <textarea id="lead-goal" name="goal" rows={4} className="glass-input mt-2 w-full px-4 py-3 text-[15px]" />
      </div>
      {status === 'error' && (
        <p role="alert" className="text-[14px]" style={{ color: 'var(--destructive)' }}>
          {error}
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="glass-button glass-button--primary w-full">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="text-[12.5px] leading-relaxed text-text-dim">
        We use your details only to reply to this enquiry. No newsletter signup, no resale of data.
      </p>
    </form>
  )
}
