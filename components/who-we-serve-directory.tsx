'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { INDUSTRIES, harnessNameFor } from '@/lib/industries'
import { nicheCopyFor } from '@/lib/industries/niche-copy'

type Pillar = 'All 24 Niches' | 'Company Brain' | 'Agent Factory Harness' | 'Agentic Document Processing'
const PILLARS: Pillar[] = ['All 24 Niches', 'Company Brain', 'Agent Factory Harness', 'Agentic Document Processing']

type Stage = 'Startup / Boutique' | 'Growth Business' | 'Enterprise'
const STAGES: Stage[] = ['Startup / Boutique', 'Growth Business', 'Enterprise']
const STAGE_GUIDE: Record<Stage, string> = {
  'Startup / Boutique': 'Start with the fixed $2,500 Company Brain deployment plus optional $500/mo FinOps Care. One high-value workflow, two weeks.',
  'Growth Business': 'Layer on departmental Domain-Trained Expert Agents in the Company Harness as the first workflow proves quality and cost per completed task.',
  Enterprise: 'Deploy private VPC Company Harnesses with Precision RAG & Fine-Tuning, governed MCP, and Agentic Document Processing across departments.',
}

const WORKFLOW_FOR_INDUSTRY: Record<string, string> = {
  'accounting-tax-audit': 'financial-statement-tie-out-exception-detector',
  'pe-vc-deal-teams': 'pe-vc-data-room-diligence-pack-builder',
  'consulting-advisory': 'discovery-call-to-priced-sow-generator',
  'legal-compliance': 'legal-msa-redline-playbook-reviewer',
  'b2b-sales-revops': 'discovery-call-to-priced-sow-generator',
  'commercial-insurance': 'commercial-insurance-policy-gap-analyzer',
  'ma-corporate-dev': 'pe-vc-data-room-diligence-pack-builder',
  'digital-creative-agencies': 'client-onboarding-scope-creep-watchdog',
  'construction-real-estate': 'financial-statement-tie-out-exception-detector',
  'biotech-healthcare': 'executive-weekly-kpi-decision-brief',
  'clinical-research-organizations': 'executive-weekly-kpi-decision-brief',
  'recruitment-talent-networks': 'discovery-call-to-priced-sow-generator',
  'wealth-management-family-offices': 'financial-statement-tie-out-exception-detector',
  'mortgage-lenders-title-companies': 'financial-statement-tie-out-exception-detector',
  'defense-tech': 'rfp-go-no-go-diligence-engine',
  'government-contractors-grant-funded-research': 'rfp-go-no-go-diligence-engine',
  'export-import-customs-trade-compliance': 'commercial-insurance-policy-gap-analyzer',
  'architecture-engineering-infrastructure': 'rfp-go-no-go-diligence-engine',
  'logistics-freight': 'financial-statement-tie-out-exception-detector',
  'energy-utilities': 'competitive-regulatory-intelligence-monitor',
  'natural-resources-mining': 'competitive-regulatory-intelligence-monitor',
  'manufacturing': 'financial-statement-tie-out-exception-detector',
  'automotive-supply-chain': 'financial-statement-tie-out-exception-detector',
  'agritech': 'financial-statement-tie-out-exception-detector',
}

export function WhoWeServeDirectory() {
  const [query, setQuery] = useState('')
  const [pillar, setPillar] = useState<Pillar>('All 24 Niches')
  const [stage, setStage] = useState<Stage>('Startup / Boutique')
  const items = useMemo(() => INDUSTRIES.map((v) => ({ v, copy: nicheCopyFor(v.slug, v.name, v.harnessName ?? harnessNameFor(v.slug)) })), [])
  const filtered = useMemo(() => items.filter(({ v, copy }) => {
    const p = copy.recommendedStartingPillar ?? 'Company Brain'
    const haystack = `${v.name} ${copy.title} ${copy.problem} ${copy.harnessName}`.toLowerCase()
    return (pillar === 'All 24 Niches' || p === pillar) && (!query.trim() || haystack.includes(query.trim().toLowerCase()))
  }), [items, pillar, query])

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <label htmlFor="who-search" className="block text-sm font-semibold">Filter {INDUSTRIES.length} industries</label>
        <input id="who-search" name="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search industries…" className="glass-input mt-2 w-full px-4 py-3" autoComplete="off" />
        <div className="mt-4 flex flex-wrap gap-2">{PILLARS.map((p) => <button key={p} type="button" onClick={() => setPillar(p)} aria-pressed={pillar === p} className={`glass-chip cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold ${pillar === p ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{p}</button>)}</div>
        <p className="mt-4 text-sm font-semibold">Organization stage</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Organization stage">
          {STAGES.map((s) => <button key={s} type="button" onClick={() => setStage(s)} aria-pressed={stage === s} className={`glass-chip cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold ${stage === s ? 'border-slate-900 bg-slate-50' : 'hover:border-slate-900'}`}>{s}</button>)}
        </div>
        <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[12.5px] leading-relaxed text-slate-600">{STAGE_GUIDE[stage]} All 24 verticals serve every stage.</p>
      </div>
      <p className="mt-4 text-[13px] text-slate-500" aria-live="polite">{filtered.length} industries</p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(({ v, copy }) => (
          <article key={v.slug} className="glass-panel flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold leading-snug text-slate-900 break-words">{copy.title}</h2>
            <p className="mt-1 text-[11px] font-medium text-slate-600">{copy.harnessName}</p>
            <p className="mt-2 inline-block self-start rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Domain-Tuned Model + Industry Company Brain &amp; Harness</p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Primary Pain Point</p>
            <p className="mt-1 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{copy.primaryPainPoint ?? copy.problem}</p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Recommended Starting Pillar</p>
            <p className="mt-1 text-[13px] font-semibold text-slate-800">{copy.recommendedStartingPillar ?? 'Company Brain'}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/who-we-serve/${v.slug}`} className="glass-button text-[12px]">Industry page</Link>
              <Link href={WORKFLOW_FOR_INDUSTRY[v.slug] ? `/workflows/${WORKFLOW_FOR_INDUSTRY[v.slug]}` : '/workflows'} className="glass-button text-[12px]">Matching workflow blueprint</Link>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 text-center text-muted-foreground"><p>No industries match.</p><button type="button" className="glass-button mt-3" onClick={() => { setQuery(''); setPillar('All 24 Niches') }}>Reset filters</button></div>}
    </div>
  )
}
