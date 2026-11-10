'use client'

// Renders a Mermaid diagram client-side, with a readable fallback when the
// diagram cannot be parsed (never a blank box).

import { useEffect, useId, useState } from 'react'

type Props = { chart: string; className?: string }

export function MermaidView({ chart, className }: Props) {
  const containerId = useId().replace(/[^a-zA-Z0-9]/g, '')
  const [svg, setSvg] = useState<string>('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const mermaid = (await import('mermaid')).default
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'neutral',
          fontFamily: 'inherit',
        })
        const { svg: rendered } = await mermaid.render(`m${containerId}`, chart)
        if (!cancelled) setSvg(rendered)
      } catch {
        if (!cancelled) setFailed(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [chart, containerId])

  if (failed) {
    return (
      <pre className={`glass-inset overflow-x-auto p-4 text-[12.5px] leading-relaxed ${className ?? ''}`}>
        {chart}
      </pre>
    )
  }

  if (!svg) {
    return <div className={`glass-inset h-40 animate-pulse ${className ?? ''}`} aria-hidden="true" />
  }

  return (
    <div
      className={`glass-inset overflow-x-auto p-4 ${className ?? ''}`}
      // The SVG is produced by mermaid from our own validated diagram string.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
