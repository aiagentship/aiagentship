'use client'

import { useMemo, useState } from 'react'

export type LeadMagnetCard = {
  slug: string
  kind: 'skill' | 'teardown'
  title: string
  category: string
  target_buyer: string
  monetization_model: string
  summary: string
  markdown: string
}

const MCP_CONFIG = `{
  "mcpServers": {
    "aiagentship": { "url": "https://www.aiagentship.com/api/mcp" }
  }
}`

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'skill', label: 'SKILL.md Playbooks' },
  { id: 'teardown', label: 'Vertical Teardowns' },
] as const

type TabId = (typeof TABS)[number]['id']

export function LeadMagnetLibrary({ magnets }: { magnets: LeadMagnetCard[] }) {
  const [tab, setTab] = useState<TabId>('all')
  const [copied, setCopied] = useState<string>('')

  const visible = useMemo(() => (tab === 'all' ? magnets : magnets.filter((m) => m.kind === tab)), [magnets, tab])

  async function copy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      window.setTimeout(() => setCopied(''), 1600)
    } catch {
      setCopied('')
    }
  }

  return (
    <div>
      {/* MCP config bar */}
      <div id="mcp" className="scroll-mt-24 rounded-2xl border border-slate-900 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">CONNECT YOUR AGENT</p>
            <p className="mt-1 text-[14px] font-semibold text-slate-900">MCP endpoint: https://www.aiagentship.com/api/mcp</p>
          </div>
          <button type="button" onClick={() => copy('mcp-config', MCP_CONFIG)} className="glass-button glass-button--primary">
            {copied === 'mcp-config' ? 'Copied!' : 'Copy MCP Server Config'}
          </button>
        </div>
        <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11.5px] leading-relaxed text-slate-700">{MCP_CONFIG}</pre>
      </div>

      {/* Filter tabs */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Lead magnet filters">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-10 rounded-full border px-4 text-[13px] font-semibold transition-colors ${tab === t.id ? 'border-[#0D4A36] bg-[#0D4A36] text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-900'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {visible.map((magnet) => {
          const mcpCall = `Call get_lead_magnet(slug='${magnet.slug}') on https://www.aiagentship.com/api/mcp`
          return (
            <article key={magnet.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-tech rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] uppercase tracking-wide text-slate-600">{magnet.category}</span>
                <span className="font-tech rounded-full border border-[#0D4A36]/25 bg-[#F1F7F3] px-2.5 py-1 text-[10px] uppercase tracking-wide text-[#0D4A36]">{magnet.kind === 'skill' ? 'SKILL.md' : 'TEARDOWN'}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{magnet.title}</h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{magnet.summary}</p>
              <p className="mt-3 text-[12px] text-slate-500"><strong>For:</strong> {magnet.target_buyer}</p>
              <p className="mt-1 text-[12px] text-slate-500"><strong>Monetization:</strong> {magnet.monetization_model}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => copy(magnet.slug + ':md', magnet.markdown)} className="glass-button glass-button--primary !min-h-10">
                  {copied === magnet.slug + ':md' ? 'Copied!' : 'Copy SKILL.md'}
                </button>
                <button type="button" onClick={() => copy(magnet.slug + ':mcp', mcpCall)} className="glass-button !min-h-10">
                  {copied === magnet.slug + ':mcp' ? 'Copied!' : 'Copy MCP Call'}
                </button>
                <a href={`/api/skills/${magnet.slug}.md`} className="glass-button !min-h-10">Raw .md</a>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}