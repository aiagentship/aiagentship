'use client'

import { useMemo, useState } from 'react'
import {
  CATALOG_MODES,
  CATALOG_MODULES,
  CATALOG_PILLARS,
  ICP_WORKFLOWS,
  ICP_WORKFLOW_ICPS,
} from '@/content/workflows/icp-catalog'

const PAGE = 48
const modeLabel = (mode: string) => (mode === 'Onboarding' ? 'Build · two-week' : 'Operated · monthly')

export function IcpWorkflowCatalog() {
  const [query, setQuery] = useState('')
  const [icp, setIcp] = useState('All')
  const [module, setModule] = useState('All')
  const [mode, setMode] = useState('All')
  const [pillar, setPillar] = useState('All')
  const [limit, setLimit] = useState(PAGE)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ICP_WORKFLOWS.filter((workflow) => {
      const haystack =
        `${workflow.title} ${workflow.icpName} ${workflow.outcome} ${workflow.agents.join(' ')} ${workflow.documents.join(' ')} ${workflow.pillar} ${workflow.module}`.toLowerCase()
      return (
        (!q || haystack.includes(q)) &&
        (icp === 'All' || workflow.icp === icp) &&
        (module === 'All' || workflow.module === module) &&
        (mode === 'All' || workflow.mode === mode) &&
        (pillar === 'All' || workflow.pillar === pillar)
      )
    })
  }, [query, icp, module, mode, pillar])

  const shown = filtered.slice(0, limit)
  const reset = () => {
    setQuery('')
    setIcp('All')
    setModule('All')
    setMode('All')
    setPillar('All')
    setLimit(PAGE)
  }

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <label htmlFor="icp-workflow-search" className="block text-sm font-semibold">
          Search {ICP_WORKFLOWS.length.toLocaleString()} document operations workflows
        </label>
        <input
          id="icp-workflow-search"
          name="q"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setLimit(PAGE)
          }}
          placeholder="Document intake, file naming, version control, tie-out, conflict check, K-1, eTMF…"
          className="glass-input mt-2 w-full px-4 py-3"
          autoComplete="off"
        />
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm font-semibold" htmlFor="icp-filter">
            Industry
            <select
              id="icp-filter"
              value={icp}
              onChange={(event) => {
                setIcp(event.target.value)
                setLimit(PAGE)
              }}
              className="glass-input mt-2 w-full px-3 py-3"
            >
              <option value="All">All {ICP_WORKFLOW_ICPS.length} industries</option>
              {ICP_WORKFLOW_ICPS.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} ({item.count})
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold" htmlFor="module-filter">
            Stage
            <select
              id="module-filter"
              value={module}
              onChange={(event) => {
                setModule(event.target.value)
                setLimit(PAGE)
              }}
              className="glass-input mt-2 w-full px-3 py-3"
            >
              <option value="All">All stages</option>
              {CATALOG_MODULES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold" htmlFor="mode-filter">
            Mode
            <select
              id="mode-filter"
              value={mode}
              onChange={(event) => {
                setMode(event.target.value)
                setLimit(PAGE)
              }}
              className="glass-input mt-2 w-full px-3 py-3"
            >
              <option value="All">Build + Operated</option>
              {CATALOG_MODES.map((item) => (
                <option key={item} value={item}>
                  {modeLabel(item)}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold" htmlFor="pillar-filter">
            Layer
            <select
              id="pillar-filter"
              value={pillar}
              onChange={(event) => {
                setPillar(event.target.value)
                setLimit(PAGE)
              }}
              className="glass-input mt-2 w-full px-3 py-3"
            >
              <option value="All">All layers</option>
              {CATALOG_PILLARS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-5 text-[13px] text-slate-500" aria-live="polite">
        {filtered.length.toLocaleString()} workflows match · showing {shown.length.toLocaleString()}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((workflow) => (
          <article
            key={workflow.slug}
            id={workflow.slug}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900"
          >
            <div className="flex flex-wrap gap-1.5">
              <span
                className={`rounded-full px-2 py-1 text-[10px] font-semibold text-white ${
                  workflow.module === 'Onboarding'
                    ? 'bg-[#0D4A36]'
                    : workflow.module === 'Handoff'
                      ? 'bg-slate-700'
                      : 'bg-slate-900'
                }`}
              >
                {workflow.module}
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">
                {modeLabel(workflow.mode)}
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">
                {workflow.pillar}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold break-words">{workflow.title}</h3>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {workflow.icpName} · {workflow.harness}
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{workflow.outcome}</p>
            <dl className="mt-4 space-y-2 text-[12.5px] leading-relaxed text-slate-600">
              <div>
                <dt className="inline font-semibold text-slate-900">Agents: </dt>
                <dd className="inline">{workflow.agents.join(' · ')}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900">Documents: </dt>
                <dd className="inline">{workflow.documents.join(' · ')}</dd>
              </div>
            </dl>
            <details className="mt-3 text-[12.5px] leading-relaxed text-slate-600">
              <summary className="cursor-pointer font-semibold text-slate-900">Checks &amp; approval</summary>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                {workflow.checks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-2">
                <strong>Approval:</strong> {workflow.approval}
              </p>
              <p className="mt-1">
                <strong>Measure:</strong> {workflow.kpi}
              </p>
            </details>
          </article>
        ))}
      </div>

      {shown.length < filtered.length && (
        <div className="mt-6 text-center">
          <button type="button" className="glass-button" onClick={() => setLimit(limit + PAGE)}>
            Load {Math.min(PAGE, filtered.length - shown.length)} more →
          </button>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center text-muted-foreground">
          No workflows match.
          <button type="button" className="glass-button mt-3 block mx-auto" onClick={reset}>
            Reset filters
          </button>
        </div>
      )}
    </div>
  )
}
