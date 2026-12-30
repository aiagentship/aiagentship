import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ContentShell } from '@/components/content-shell'
import { CompanyHarnessDeployment } from '@/components/company-harness-deployment'
import { INDUSTRIES, getIndustry, harnessNameFor, deploymentPricingFor } from '@/lib/industries'
import { domainTrainingFor } from '@/lib/industries/domain-training'
import { nicheCopyFor } from '@/lib/industries/niche-copy'
import { GuidedByAgent } from '@/components/guided-by-agent'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => INDUSTRIES.map((v) => ({ slug: v.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const v = getIndustry(slug)
  if (!v) return {}
  return metadataForPage(
    `${v.name}: AI-Native Operations | ${BRAND.name}`,
    `AI-Native Operations for ${v.name}: agent-led document operations, file management and decision intelligence, deployed inside your own infrastructure. See the document operations workflow, cross-document checks, approval gates and deployment scope.`,
    `/who-we-serve/${v.slug}`,
  )
}

export default async function WhoWeServePage({ params }: Props) {
  const { slug } = await params
  const v = getIndustry(slug)
  if (!v) notFound()
  const training = domainTrainingFor(v.slug)
  const copy = nicheCopyFor(v.slug, v.name, v.harnessName ?? harnessNameFor(v.slug))
  const guide = copy.recommendedStartingPillar === 'Agentic Document Processing'
    ? { name: 'Accounting Agent', role: 'ACCOUNTING // DOCUMENT OPS', image: '/agents/accounting.png', accent: '#C9A6E8' }
    : copy.recommendedStartingPillar === 'Agent Factory Harness'
      ? { name: 'Operations Agent', role: 'OPERATIONS // WORKFLOW TRIAGE', image: '/agents/operations.png', accent: '#9AD9A8' }
      : { name: 'Project Management Agent', role: 'PROJECT_OPS // SCOPE', image: '/agents/project-management.png', accent: '#8FB8DC' }

  return (
    <ContentShell>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-text-dim">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/who-we-serve" className="hover:text-foreground">Who We Serve</Link>
        <span aria-hidden="true">/</span>
        <span>{v.name}</span>
      </nav>

      <header className="page-hero !px-0 !pt-6">
        <span className="glass-chip glass-chip--accent">{v.name} · AI-Native Operations · Document Operations &amp; File Management</span>
        <h1 className="mt-4">AI-Native Operations for {v.name}.</h1>
        <p className="mt-3 max-w-3xl text-lg" style={{ color: 'var(--accent-ink)' }}>
          We deploy agent-led document operations, file management and decision intelligence into your internal and external operations, inside your own infrastructure. {(v.harnessName ?? harnessNameFor(v.slug))}. {v.heroSub}
        </p>
      </header>

      <section className="!py-8" aria-labelledby="problem-outcome-h">
        <h2 id="problem-outcome-h" className="sr-only">Problem and outcome</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="glass-panel p-6">
            <span className="section-eyebrow">The problem</span>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{copy.problem}</p>
          </article>
          <article className="glass-panel p-6">
            <span className="section-eyebrow">The outcome</span>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{copy.outcome}</p>
          </article>
        </div>
      </section>

      <CompanyHarnessDeployment niche={v.name} harnessName={v.harnessName ?? harnessNameFor(v.slug)} />

      <section className="!py-8" aria-labelledby="analyst-h">
        <div className="glass-panel glass-strong p-8">
          <span className="section-eyebrow">AI-Native Operations · Internal + External</span>
          <h2 id="analyst-h" className="mt-3">Agent-led document operations, evaluated on the job.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">
            Forward-Deployed Architects configure the Company Brain and Company Harness around your firm&rsquo;s documents, file conventions and approval rules. Agents read cited evidence from the Company Brain, extract and reconcile from the source files, and prepare work for one-click approval. Every agent role has explicit inputs, outputs, quality bars, permissions, escalation rules, a cost target, and a human feedback loop that sharpens it with every edit.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">The job</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Own one document-heavy workflow end to end: intake, file organization, extraction, reconciliation, review or delivery.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">The evidence</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Cite the source page for every extracted field, show assumptions, reconcile totals, flag exceptions, and keep an audit trail. Numbers are checked, not invented.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">The evaluation</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Score documents processed, citation accuracy, exception rate, rework, reviewer time, approval latency and cost per document.</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/workflows" className="glass-button">Document operations workflows →</Link>
            <Link href="/ai-departments" className="glass-button">All AI Departments →</Link>
          </div>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="domain-training-h">
        <div className="glass-panel glass-strong p-8">
          <span className="section-eyebrow">Document Operations &amp; Human Approval</span>
          <h2 id="domain-training-h" className="mt-3">How we deploy AI-Native Operations for {v.name}</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Forward-Deployed Architects map your document operations, set the file conventions and approval rules, and configure the Company Brain and Company Harness on real examples from your firm.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">Where document operations break first</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.tribal ?? `Generic models miss the firm-specific rules and document edge cases behind ${v.name} work.`}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">Company Brain &amp; document registry</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.corpus ?? `Firm SOPs, prior work, schemas, document types, naming rules, approval rules and existing ${v.name} files.`}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">First AI-Native App</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.flagship ?? `${v.workflow.input} to ${v.workflow.output}.`}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">Human approval gate</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.hitl ?? 'A qualified human approves at the Slack or Telegram gate; edits feed back into SKILL.md and the evaluation set.'}</p>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
            <Link href="/agent-factory" className="glass-button">Agent Factory Use Cases</Link>
          </div>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="business-h">
        <h2 id="business-h">Document Operations &amp; Key Document Activity</h2>
        <p className="mt-2 text-[14px] text-text-dim">Where the document operations chain breaks between file arrival and final sign-off.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass-panel p-6">
            <h3 className="text-base font-semibold">How the firm creates value</h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{v.revenueEngine}</p>
          </div>
          <div className="glass-panel p-6">
            <h3 className="text-base font-semibold">High-Volume Document Activities</h3>
            <ul className="mt-3 space-y-2">
              {v.keyActivities.map((a, i) => (
                <li key={i} className="text-[14.5px] leading-relaxed text-muted-foreground">• {a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>


      <section className="!py-8" aria-labelledby="workflow-h">
        <h2 id="workflow-h">End-to-end document workflow architecture</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: '01. Ingestion', text: v.workflow.input },
            { label: '02. Vision parsing and deterministic rules', text: v.workflow.extraction },
            { label: '03. Cross-document validation', text: v.workflow.validation },
            { label: '04. One-click approval gate and final deliverable', text: v.workflow.output },
          ].map((s) => (
            <li key={s.label} className="glass-panel p-5">
              <p className="text-[12px] font-semibold" style={{ color: 'var(--accent-ink)' }}>{s.label}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="!py-8" aria-labelledby="checks-h">
        <h2 id="checks-h">Cross-document checks we automate</h2>
        <ul className="mt-4 space-y-2">
          {v.discrepancies.map((c, i) => (
            <li key={i} className="deliverable">
              <span className="deliverable-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="text-[14.5px] leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="!py-8" aria-labelledby="deploy-h">
        <h2 id="deploy-h">Deployment and pricing</h2>
        <div className="mt-6 glass-panel glass-strong p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="glass-chip glass-chip--accent">{(v.deploymentPricing ?? deploymentPricingFor(v.slug)).tier}</span>
              <h3 className="mt-3 text-xl font-semibold">{(v.deploymentPricing ?? deploymentPricingFor(v.slug)).price}</h3>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">{(v.deploymentPricing ?? deploymentPricingFor(v.slug)).body}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
          </div>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="faq-h">
        <h2 id="faq-h">Frequently asked questions</h2>
        <div className="mt-5 space-y-3">
          {v.faqs.map((faq) => (
            <details key={faq.q} className="glass-panel glass-faq-item">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15.5px] font-semibold">
                {faq.q}
                <span aria-hidden="true" className="text-text-dim">+</span>
              </summary>
              <div className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      <GuidedByAgent
        name={guide.name}
        role={guide.role}
        image={guide.image}
        accent={guide.accent}
        href="/diagnostics/ai-native-ops"
        cta="Audit Your Service-as-Software Potential →"
      >
        For {v.name}, we start with one high-value workflow, prove it against your real documents, and expand from evidence. This page is a map of the work, not a promise of a specific business outcome.
      </GuidedByAgent>

      <section className="!pt-6">
        <div className="glass-panel glass-strong p-8 text-center md:p-12">
          <h2 className="mx-auto max-w-2xl">Want this workflow running on your real files?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted-foreground">
            Start with one high-value workflow. We map your Company Brain, scope the document pipeline, and show you exactly what runs first. No rip-and-replace.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Audit Your Service-as-Software Potential →</Link>
            <Link href="/pricing" className="glass-button">See pricing</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
