'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { WORKFLOWS, WORKFLOW_INDUSTRIES, WORKFLOW_PILLARS } from '@/content/workflows'

type PillarFilter = (typeof WORKFLOW_PILLARS)[number]
type IndustryFilter = (typeof WORKFLOW_INDUSTRIES)[number]

export function WorkflowsExplorer() {
  const [query, setQuery] = useState('')
  const [pillar, setPillar] = useState<PillarFilter>('All')
  const [industry, setIndustry] = useState<IndustryFilter>('All')

  const filtered = useMemo(() => WORKFLOWS.filter((w) => {
    const haystack = `${w.title} ${w.answer} ${w.badges.join(' ')} ${w.brainSources.join(' ')} ${w.industries.join(' ')}`.toLowerCase()
    return (!query.trim() || haystack.includes(query.trim().toLowerCase()))
      && (pillar === 'All' || (pillar === 'Agent Factory & Harness' && w.pillar === 'Agent Factory & Harness') || (pillar === 'Company Brain' && w.pillar === 'Company Brain') || (pillar === 'Agentic Document Processing' && w.pillar === 'Agentic Document Processing'))
      && (industry === 'All' || (w.industries as string[]).includes(industry))
  }), [industry, pillar, query])

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <label htmlFor="workflow-search" className="block text-sm font-semibold">Search workflows</label>
        <input id="workflow-search" name="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search production workflows…" className="glass-input mt-2 w-full px-4 py-3" autoComplete="off" />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="text-sm font-semibold" htmlFor="pillar-filter">Filter by Pillar<select id="pillar-filter" name="pillar" value={pillar} onChange={(e) => setPillar(e.target.value as PillarFilter)} className="glass-input mt-2 w-full px-3 py-3">{WORKFLOW_PILLARS.map((p) => <option key={p} value={p}>{p}</option>)}</select></label>
          <label className="text-sm font-semibold" htmlFor="industry-filter">Filter by Industry<select id="industry-filter" name="industry" value={industry} onChange={(e) => setIndustry(e.target.value as IndustryFilter)} className="glass-input mt-2 w-full px-3 py-3">{WORKFLOW_INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}</select></label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick pillar filters">{WORKFLOW_PILLARS.map((p) => <button key={p} type="button" onClick={() => setPillar(p)} aria-pressed={pillar === p} className={`glass-chip cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold ${pillar === p ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{p}</button>)}</div>
      </div>
      <p className="mt-5 text-[13px] text-slate-500" aria-live="polite">{filtered.length} workflows</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((w) => (
          <article key={w.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{w.pillar}</p>
            <h2 className="mt-2 text-lg font-semibold break-words">{w.title}</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{w.answer}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">{w.badges.slice(0, 5).map((b) => <span key={b} className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">{b}</span>)}</div>
            <Link href={`/workflows/${w.slug}`} className="mt-5 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Open workflow →</Link>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center text-muted-foreground">No workflows match. Clear search or choose All. <button type="button" className="glass-button mt-3" onClick={() => { setQuery(''); setPillar('All'); setIndustry('All') }}>Reset filters</button></div>}
    </div>
  )
}
