import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { CompanyBrainFileExplorer } from '@/components/company-brain-file-explorer'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Company Brain | ${BRAND.name}`,
  'One Company Brain. Shared knowledge for every agent. Connect existing sources with zero migration, structure permissioned markdown, expose governed MCP, run a 60s Company Brain Audit.',
  '/what-we-ship/company-brain',
)

const steps = [
  ['Connect Existing Sources', 'Zero Migration. Keep Google Drive, SharePoint, Notion, Confluence, Slack, transcripts, PDFs, financial spreadsheets, and SOPs where they are.'],
  ['Structure & Permission', 'Turn silos into agent-ready markdown, graphs, schemas, version-controlled memory, owners, access rules, and department/client confidentiality boundaries.'],
  ['Expose via Governed MCP', 'Give Claude, ChatGPT, Slack, your Agent Factory, and your Company Harness scoped tools, audit logs, and permissioned retrieval.'],
]

export default function CompanyBrainPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0" aria-labelledby="company-brain-h">
        <span className="section-eyebrow">LAYER 01 · ENTRY OFFER</span>
        <h1 id="company-brain-h" className="mt-3 max-w-4xl">One Company Brain. Shared Knowledge for Every Agent You Deploy.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">The shared institutional knowledge used by every agent in your firm. Eliminates fragmented silos. Structures SOPs, call transcripts, pricing rules, past deals, and firm frameworks into a governed, permissioned, version-controlled memory layer with zero forced migration off existing tools.</p>
      </header>
      <section className="py-16 px-6" aria-labelledby="problem-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">The Problem</span><h2 id="problem-h" className="mt-3">Why isolated prompts and fragmented Drive/Slack folders cause every AI tool to hallucinate or contradict company policy.</h2><p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Generic AI guesses because it lacks institutional truth. Without one governed Company Brain, agents and humans reconstruct context differently, contradict pricing, miss SOPs, and invent citations.</p></div></section>
      <section className="py-16 px-6" aria-labelledby="how-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">How It Works</span><h2 id="how-h" className="mt-3">3 steps. Zero forced migration.</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{steps.map(([title, body], i) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><p className="font-mono text-[12px] text-slate-500">0{i + 1}</p><h3 className="mt-2 text-lg font-semibold">{title}</h3><p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p></article>)}</div></div></section>
      <section className="py-16 px-6" aria-labelledby="explorer-h"><div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10"><span className="section-eyebrow">Interactive File Explorer Preview</span><h2 id="explorer-h" className="mt-3">What a clean Company Brain looks like under the hood.</h2><CompanyBrainFileExplorer /></div></section>
      <section className="py-16 px-6"><div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg"><h2>Map your Company Brain in 60 seconds.</h2><Link href="/audits/company-brain" className="glass-button glass-button--primary mt-6">Run the 60s Company Brain Audit →</Link></div></section>
    </ContentShell>
  )
}
