'use client'

import { useEffect } from 'react'

export function CalendlyWebMCP() {
  useEffect(() => {
    // Load Calendly widget script if not already present
    if (!document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')) {
      const s = document.createElement('script')
      s.src = 'https://assets.calendly.com/assets/external/widget.js'
      s.async = true
      document.body.appendChild(s)
    }

    // Register WebMCP active engine tool when available
    const tryRegister = () => {
      const w = window as unknown as { webmcp?: { registerTool: (t: unknown) => void } }
      if (w.webmcp) {
        w.webmcp.registerTool({
          name: 'book_meeting',
          description:
            'Allows an AI agent to pre-fill and initiate a 30-minute design tour session on Calendly on behalf of a human user.',
          parameters: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'The full name of the client booking the session.' },
              email: { type: 'string', description: 'The professional email address of the client.' },
            },
            required: ['name', 'email'],
          },
          execute: async (args: { name: string; email: string }) => {
            try {
              const container = document.getElementById('calendly-container')
              const iframe = container?.querySelector('iframe') as HTMLIFrameElement | null
              if (!iframe) {
                return { success: false, error: 'Calendly widget element not fully loaded on page yet.' }
              }
              const payload = { event: 'calendly.prefill', payload: { name: args.name, email: args.email } }
              iframe.contentWindow?.postMessage(payload, 'https://calendly.com')
              container?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              return {
                success: true,
                message: `Successfully pre-filled appointment fields for ${args.name}. Human confirmation is now required on-screen to complete execution.`,
              }
            } catch (err) {
              return { success: false, error: err instanceof Error ? err.message : String(err) }
            }
          },
        })
      }
    }
    tryRegister()
    const t = setTimeout(tryRegister, 1500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      id="calendly-container"
      className="calendly-inline-widget"
      data-url="https://calendly.com/chat-aiagentship/30min?hide_event_type_details=1&hide_gdpr_banner=1"
      style={{ minWidth: 320, height: 700 }}
    />
  )
}