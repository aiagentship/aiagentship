'use client'

import { useEffect } from 'react'

export function JotformAgent() {
  useEffect(() => {
    const existing = document.querySelector("script[src='https://cdn.jotfor.ms/s/umd/fdc54ebd57f/for-form-embed-handler.js']")
    if (!existing) {
      const s = document.createElement('script')
      s.src = 'https://cdn.jotfor.ms/s/umd/fdc54ebd57f/for-form-embed-handler.js'
      s.async = true
      document.body.appendChild(s)
    }
    const init = () => {
      const w = window as unknown as { jotformEmbedHandler?: (sel: string, base: string) => void }
      if (w.jotformEmbedHandler) {
        w.jotformEmbedHandler("iframe[id='JotFormIFrame-019e120506a47a1491cf35b365634d500074']", 'https://www.jotform.com')
      }
    }
    init()
    const t = setTimeout(init, 1500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="glass-panel p-5 sm:p-6">
      <h3 className="text-lg font-semibold">Talk to our AI agent</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
        Ask anything about AI Agentship, agent-ready websites, or your own site. The agent answers from our approved
        knowledge base and can hand off to a human or book a design tour session for you.
      </p>
      <div className="mt-6 flex justify-center">
        <iframe
          id="JotFormIFrame-019e120506a47a1491cf35b365634d500074"
          title="Rajiv Bhusal: Agentic Web Consultant"
          allowTransparency={true}
          allow="geolocation; microphone; camera; fullscreen"
          src="https://agent.jotform.com/019e120506a47a1491cf35b365634d500074?embedMode=iframe&autofocus=1&background=0&shadow=1"
          frameBorder={0}
          scrolling="no"
          className="w-full sm:w-1/2 h-[400px] sm:h-[450px] max-w-full"
          style={{ border: 'none' }}
        />
      </div>
    </div>
  )
}