'use client'

import { useMemo, useState } from 'react'
import { AGENT_FACTORY_DEPARTMENTS, AGENT_FACTORY_INDUSTRIES, AGENT_USE_CASES } from '@/content/agent-factory'

export function AgentFactoryDirectory({ initialDepartment = 'All' }: { initialDepartment?: string }) {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState(initialDepartment)
  const [industry, setIndustry] = useState('All')

  const filtered = useMemo(() => AGENT_USE_CASES.filter((useCase) => {
    const haystack = `${useCase.title} ${useCase.department} ${useCase.summary} ${useCase.job} ${useCase.output} ${useCase.industries.join(' ')} ${useCase.brainSources.join(' ')}`.toLowerCase()
    return (!query.trim() || haystack.includes(query.trim().toLowerCase()))
      && (department === 'All' || useCase.department === department)
      && (industry === 'All' || useCase.industries.includes(industry))
  }), [query, department, industry])

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <label htmlFor="af-search" className="block text-sm font-semibold">Search {AGENT_USE_CASES.length} use cases</label>
        <input id="af-search" name="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by job, output, or source…" className="glass-input mt-2 w-full px-4 py-3" autoComplete="off" />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label htmlFor="af-department" className="text-sm font-semibold">Department<select id="af-department" name="department" value={department} onChange={(e) => setDepartment(e.target.value)} className="glass-input mt-2 w-full px-3 py-3"><option value="All">All departments</option>{AGENT_FACTORY_DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}</select></label>
          <label htmlFor="af-industry" className="text-sm font-semibold">Industry<select id="af-industry" name="industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className="glass-input mt-2 w-full px-3 py-3">{AGENT_FACTORY_INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}</select></label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick department filters">{AGENT_FACTORY_DEPARTMENTS.slice(0, 8).map((d) => <button key={d} type="button" onClick={() => setDepartment(d)} aria-pressed={department === d} className={`glass-chip cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold ${department === d ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{d}</button>)}</div>
      </div>
      <p className="mt-4 text-[13px] text-slate-500" aria-live="polite">{filtered.length} use cases</p>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((useCase) => (
          <article key={useCase.slug} id={useCase.slug} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{useCase.department} · <code className="normal-case">{useCase.skill}.md</code></p>
            <h3 className="mt-2 text-base font-semibold leading-snug break-words">{useCase.title}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{useCase.summary}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{useCase.industries.map((i) => <span key={i} className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">{i}</span>)}</div>
            <details className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <summary className="cursor-pointer text-[12.5px] font-semibold text-slate-800">Use case detail</summary>
              <dl className="mt-2 space-y-2 text-[12.5px] leading-relaxed text-muted-foreground">
                <div><dt className="font-semibold text-slate-700">The job</dt><dd>{useCase.job}</dd></div>
                <div><dt className="font-semibold text-slate-700">Company Brain sources</dt><dd>{useCase.brainSources.join(', ')}</dd></div>
                <div><dt className="font-semibold text-slate-700">Tools</dt><dd>{useCase.tools.join(', ')}</dd></div>
                <div><dt className="font-semibold text-slate-700">Output</dt><dd>{useCase.output}</dd></div>
                <div><dt className="font-semibold text-slate-700">Approval</dt><dd>{useCase.approval}</dd></div>
                <div><dt className="font-semibold text-slate-700">Training &amp; Feedback Loop</dt><dd>HITL edits at the approval gate update {useCase.skill}.md and the golden eval set.</dd></div>
                <div><dt className="font-semibold text-slate-700">Measured by</dt><dd>{useCase.metric}</dd></div>
              </dl>
            </details>
            <p className="mt-3 font-mono text-[10px] text-slate-400">harness / {useCase.department.toLowerCase().replace(/[^a-z0-9]+/g, '-')} / {useCase.slug}</p>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center text-muted-foreground"><p>No use cases match.</p><button type="button" className="glass-button mt-3" onClick={() => { setQuery(''); setDepartment('All'); setIndustry('All') }}>Reset filters</button></div>}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">All departments</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setDepartment('All')} aria-pressed={department === 'All'} className="glass-chip cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold hover:border-slate-900">All</button>
          {AGENT_FACTORY_DEPARTMENTS.map((d) => <button key={d} type="button" onClick={() => setDepartment(d)} aria-pressed={department === d} className={`glass-chip cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold ${department === d ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{d}</button>)}
        </div>
      </div>
    </div>
  )
}
