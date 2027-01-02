import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { WorkflowsExplorer } from '@/components/workflows-explorer'
import { IcpWorkflowCatalog } from '@/components/icp-workflow-catalog'
import { WORKFLOWS } from '@/content/workflows'
import { ICP_WORKFLOW_COUNT, ICP_WORKFLOW_ICPS } from '@/content/workflows/icp-catalog'
import { GUIDES } from '@/content/guides'
import { getAllInsights } from '@/lib/insights'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Document Operations Workflows | ${BRAND.name}`,
  `Document operations and file management workflows for document-heavy professional services firms: ${WORKFLOWS.length + ICP_WORKFLOW_COUNT} production workflows across ${ICP_WORKFLOW_ICPS.length} verticals, covering intake, client document recovery, file organization, extraction, approval and client delivery.`,
  '/workflows',
)

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Document Operations Workflows', url: absoluteUrl('/workflows'), numberOfItems: WORKFLOWS.length + ICP_WORKFLOW_COUNT },
    { '@type': 'ItemList', itemListElement: WORKFLOWS.map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.title, url: absoluteUrl(`/workflows/${w.slug}`) })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Workflows', item: absoluteUrl('/workflows') }] },
  ],
}

const FEATURED_SLUGS = [
  'financial-statement-tie-out-exception-detector',
  'legal-msa-redline-playbook-reviewer',
  'pe-vc-data-room-diligence-pack-builder',
]

type DocumentOpsStage = {
  stage: string
  name: string
  owns: string
  links: { label: string; href: string }[]
}

const DOCUMENT_OPERATIONS_STAGES: DocumentOpsStage[] = [
  {
    stage: 'Stage 01',
    name: 'Request & Document Intake',
    owns: 'Captures every client request and inbound file through one front door into a tracked record with a client folder, a document checklist, an owner and a deadline.',
    links: [{ label: 'Client Onboarding & Scope Creep Watchdog', href: '/workflows/client-onboarding-scope-creep-watchdog' }],
  },
  {
    stage: 'Stage 02',
    name: 'Client Document Recovery',
    owns: 'Keeps one missing-item list per engagement and chases the documents, approvals and credentials that stall work, with drafts a person approves before anything is sent.',
    links: [{ label: 'Search document recovery workflows', href: '/workflows#icp-workflows-h' }],
  },
  {
    stage: 'Stage 03',
    name: 'File Organization & Naming',
    owns: 'Normalizes client and matter folders, file names, versions and permissions across Drive, SharePoint, your DMS or portal, with a document registry agents can read.',
    links: [{ label: 'Search file organization workflows', href: '/workflows#icp-workflows-h' }],
  },
  {
    stage: 'Stage 04',
    name: 'Extraction & Reconciliation',
    owns: 'Agentic Document Processing reads PDFs, scans, tables and contracts, extracts fields with page-level citations and reconciles the numbers before a reviewer sees them.',
    links: [{ label: 'Financial Statement Tie-Out & Exception Detector', href: '/workflows/financial-statement-tie-out-exception-detector' }],
  },
  {
    stage: 'Stage 05',
    name: 'Review & Approval',
    owns: 'Deterministic checks catch missing citations, mismatched totals and stale versions, then route an Approve, Edit or Reject card to the right human in Slack or Telegram.',
    links: [{ label: 'MSA & Vendor Contract Redline Checker', href: '/workflows/legal-msa-redline-playbook-reviewer' }],
  },
  {
    stage: 'Stage 06',
    name: 'Client Delivery & Interface',
    owns: 'Delivers complete, cited work and status through the channel the client already uses: Slack, Telegram, email, portal or your AI-native website, with a human gate on every external send.',
    links: [{ label: 'Client Status Report from Transcripts', href: '/workflows/client-status-report-from-transcripts' }],
  },
  {
    stage: 'Stage 07',
    name: 'Company Brain & Document Registry',
    owns: 'Turns SOPs, transcripts, templates and prior work into versioned, permissioned knowledge and a document registry every agent reads before it acts.',
    links: [{ label: 'Raw Call & Slack Thread to Structured SOP Builder', href: '/workflows/automated-sop-company-brain-ingestion' }],
  },
  {
    stage: 'Stage 08',
    name: 'Reporting, Retention & Evidence',
    owns: 'Generates client reports, audit evidence packs, filing calendars and retention records from the document registry instead of from memory or another spreadsheet.',
    links: [{ label: 'Board Packet KPI Reconciler', href: '/workflows/board-packet-kpi-reconciler' }],
  },
]

const ICP_DOCUMENT_FOCUS = [
  { name: 'Law firms & legal operations', href: '/who-we-serve/legal-compliance', pain: 'Matter intake, conflict checks, contract versions, correspondence files and retention.' },
  { name: 'Accounting, tax & audit', href: '/who-we-serve/accounting-tax-audit', pain: 'Client document collection, K-1s and statements, workpapers, tie-outs and file versions.' },
  { name: 'Consulting & advisory', href: '/who-we-serve/consulting-advisory', pain: 'RFP and proposal files, SOW versions, discovery notes and client intake documents.' },
  { name: 'Marketing, creative & growth agencies', href: '/who-we-serve/digital-creative-agencies', pain: 'Creative briefs, SOW and change orders, asset folders, revision versions and approvals.' },
  { name: 'IT services & MSPs', href: '/who-we-serve/it-services-msps', pain: 'Client asset documents, onboarding files, SOP versions and ticket evidence.' },
  { name: 'Regulatory & compliance advisory', href: '/who-we-serve/regulatory-compliance-advisory', pain: 'Obligations, evidence files, filing calendars and exam binders.' },
  { name: 'Recruitment & executive search', href: '/who-we-serve/recruitment-talent-networks', pain: 'Candidate CVs, credential files, right-to-work documents and placement packs.' },
  { name: 'BPOs & back-office operations', href: '/who-we-serve/bpo-back-office-operations', pain: 'Client document batches, QA samples, exception logs and SLA evidence.' },
]

export default function WorkflowsPage() {
  const featured = FEATURED_SLUGS.map((slug) => WORKFLOWS.find((w) => w.slug === slug)).filter(Boolean)

  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="workflows-h">
        <span className="section-eyebrow font-tech">Document operations // File management // Workflow library</span>
        <h1 id="workflows-h" className="mt-3">Document operations and file management workflows for document-heavy firms.</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">AI-Native Operations start with the documents. Every workflow here is a unit of document operations a firm can run on a Company Brain: intake, client document recovery, file organization, extraction, review, approval and client delivery.</p>
        <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">Built for document-heavy firms: law, accounting, consulting, agencies, MSPs, compliance, recruitment and BPO. Search {ICP_WORKFLOW_COUNT.toLocaleString()} workflows across {ICP_WORKFLOW_ICPS.length} verticals, plus {WORKFLOWS.length} flagship blueprints, each with a copyable SKILL.md, deterministic checks and an approval gate.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential (3 min) →</Link>
          <Link href="/who-we-serve" className="glass-button">See who we serve →</Link>
        </div>
      </header>

      <section className="py-12 px-6" aria-labelledby="featured-workflows-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-900 bg-white p-6 shadow-sm md:p-8">
          <span className="section-eyebrow font-tech">Start here // Document-heavy workflows</span>
          <h2 id="featured-workflows-h" className="mt-3">Three document operations you can ship first.</h2>
          <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Each blueprint is a complete production workflow: inputs, document types, agent roles, deterministic checks, approval gate and a SKILL.md you can copy.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {featured.map((w) => w ? (
              <Link key={w.slug} href={`/workflows/${w.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900">
                <p className="font-tech text-[10px] font-semibold uppercase tracking-wide text-[#0D4A36]">{w.pillar}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{w.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{w.answer}</p>
                <span className="mt-3 inline-flex text-[12.5px] font-semibold text-slate-900">Open blueprint →</span>
              </Link>
            ) : null)}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="icp-doc-focus-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">[ BUILT FOR DOCUMENT-HEAVY FIRMS ]</span>
          <h2 id="icp-doc-focus-h" className="mt-2">Where document operations break first, by industry.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Same operating model, different documents. Each industry has its own file conventions, document types, review rules and approval thresholds. The workflows below are composed around those differences, not a generic automation template.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {ICP_DOCUMENT_FOCUS.map((icp) => (
              <Link key={icp.name} href={icp.href} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900">
                <h3 className="text-base font-semibold leading-snug">{icp.name}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{icp.pain}</p>
                <span className="mt-3 text-[12px] font-semibold text-[#0D4A36]">See how we serve this firm →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="documents-chain-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">[ THE DOCUMENT OPERATIONS CHAIN ]</span>
          <h2 id="documents-chain-h" className="mt-2">Eight stages from a client request to a retained record.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Every workflow sits on one stage of the client document lifecycle. Start at the stage where documents are lost or delayed today, then expand along the same Company Brain and document registry.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {DOCUMENT_OPERATIONS_STAGES.map((stage) => (
              <article key={stage.name} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">{stage.stage}</p>
                <h3 className="mt-1 text-base font-semibold">{stage.name}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{stage.owns}</p>
                <div className="mt-3 space-y-1.5">
                  {stage.links.map((link) => (
                    <Link key={link.label} href={link.href} className="block text-[12.5px] font-semibold text-slate-900 hover:underline">{link.label} →</Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="icp-workflows-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">[ WORKFLOW LIBRARY ]</span>
          <h2 id="icp-workflows-h" className="mt-2">{ICP_WORKFLOW_COUNT.toLocaleString()} document operations workflows across {ICP_WORKFLOW_ICPS.length} verticals.</h2>
          <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-muted-foreground">Each workflow is composed for one industry from its harness, document types, agent roles and deterministic checks, covering intake, client document recovery, file organization, extraction, review, approval and client delivery. Every archetype ships in two modes: a 5-Day AI-Native Service Firm Sprint build with an internal and external app, or an Operated monthly service. Filter by industry, stage, mode or layer.</p>
          <div className="mt-6"><IcpWorkflowCatalog /></div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="latest-insights-h">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="section-eyebrow font-tech">FIELD NOTES</span>
              <h2 id="latest-insights-h" className="mt-2">Document operations field notes.</h2>
            </div>
            <Link href="/workflows/insights" className="glass-button">All insights →</Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {getAllInsights().slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/workflows/insights/${post.slug}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-900">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{post.category} · {post.readingTime} min</p>
                <h3 className="mt-2 text-base font-semibold leading-snug">{post.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{post.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6"><div className="mx-auto max-w-7xl"><WorkflowsExplorer /></div></section>

      <section className="py-12 px-6" aria-labelledby="guides-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md md:p-10">
          <span className="section-eyebrow">Long-form guides</span>
          <h2 id="guides-h" className="mt-3">{GUIDES.length} technical guides</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {GUIDES.map((g) => (
              <Link key={g.slug} href={`/workflows/guides/${g.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-slate-900">
                <h3 className="text-base font-semibold">{g.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{g.answer}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
