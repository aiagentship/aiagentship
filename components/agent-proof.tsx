'use client'

import { useState } from 'react'

const MCP_CONFIG = `{
  "mcpServers": {
    "aiagentship": { "url": "https://www.aiagentship.com/api/mcp" }
  }
}`

export function AgentProof() {
  const [copied, setCopied] = useState(false)

  async function copyConfig() {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="agent-proof" className="py-14 px-6 scroll-mt-24" aria-labelledby="agent-proof-h">
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-900 bg-white p-6 shadow-sm md:p-10">
        <span className="section-eyebrow font-tech">AGENT-TO-AGENT // LIVE PROOF</span>
        <h2 id="agent-proof-h" className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
          Let your AI agent call our studio directly - via MCP or email.
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-slate-600">
          aiagentship.com is built as a live Service App for AI agents. Connect your agent (Claude, Codex, Cursor, or custom) to our MCP endpoint for real-time tool calls - or have your agent email{' '}
          <a href="mailto:darla-agent@agentmail.to" className="font-semibold text-[#0D4A36] underline underline-offset-4">darla-agent@agentmail.to</a>{' '}
          to request product research, niche validation, and Service App blueprints asynchronously. Experience firsthand how your own firm&rsquo;s expertise becomes callable by every client&rsquo;s AI agent.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={copyConfig} className="glass-button glass-button--primary">
            {copied ? 'Copied!' : 'Copy MCP Connection Config'}
          </button>
          <a href="mailto:darla-agent@agentmail.to" className="glass-button">Email darla-agent@agentmail.to</a>
          <a href="/.well-known/mcp.json" className="glass-button">View Live MCP Manifest</a>
        </div>
        <p className="mt-4 font-mono text-[11px] text-slate-500">Endpoint: https://www.aiagentship.com/api/mcp · streamable HTTP · no key for read tools</p>
      </div>
    </section>
  )
}