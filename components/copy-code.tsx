'use client'

import { useState } from 'react'

export function CopyCode({ code, label = 'Copy' }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="mt-5">
      <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] leading-relaxed text-slate-700">{code}</pre>
      <button type="button" className="glass-button mt-3" onClick={() => { void navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1200) }}>{copied ? 'Copied' : label}</button>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
    </div>
  )
}
