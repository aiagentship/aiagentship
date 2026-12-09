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
    `${v.name}: ${harnessNameFor(v.slug)
} | ${BRAND.name}`,
    `${v.heroSub} See the Domain-Trained Expert Agent role, end-to-end workflow, cross-document checks, evaluation rubric, numeric outputs, and deployment options.`,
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
        <span className="glass-chip glass-chip--accent">{v.name} · Domain-Tuned Model + Industry Company Brain &amp; Harness</span>
        <h1 className="mt-4">Run {v.name} With a Domain-Trained Expert Agent Inside Your Company Harness.</h1>
        <p className="mt-3 max-w-3xl text-lg" style={{ color: 'var(--accent-ink)' }}>
          {(v.harnessName ?? harnessNameFor(v.slug))}. {v.heroSub}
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
          <span className="section-eyebrow">Domain-Trained Expert Agent</span>
          <h2 id="analyst-h" className="mt-3">A Domain-Trained Expert Agent, evaluated on the job.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">
            Forward Deployed Operators train the agent on your domain. It retrieves cited evidence from the Company Brain, applies your firm&rsquo;s frameworks, reconciles the numbers, and produces a draft for one-click approval. It is not a vague AI employee; it has explicit inputs, outputs, quality bars, permissions, escalation rules, a cost target, and a HITL feedback loop that sharpens it with every edit.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">The job</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Own one high-value workflow end to end, prepare verified work, and hand off with owners, dates, and citations.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">The evidence</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Cite sources, show assumptions, reconcile totals, flag exceptions, and state calibration. Numbers in deliverables are checked, not invented.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">The evaluation</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">Score completion, numeric accuracy, citation quality, rework, reviewer time, approval latency, escalation rate, customer outcomes, and cost per completed task.</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/agent-factory" className="glass-button">Agent Factory use cases →</Link>
            <Link href="/ai-departments" className="glass-button">All AI Departments →</Link>
          </div>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="domain-training-h">
        <div className="glass-panel glass-strong p-8">
          <span className="section-eyebrow">Domain Training &amp; HITL Calibration</span>
          <h2 id="domain-training-h" className="mt-3">How we train your {v.name} Expert Agent</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Forward Deployed Operators extract the unwritten rules, codify them into SKILL.md, and calibrate the agent with your team on real work.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">Unwritten Tribal Knowledge &amp; Failure Mode</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.tribal ?? `Generic models miss the firm-specific rules and edge cases behind ${v.name} work.`}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">Pre-Built Domain Training Corpus</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.corpus ?? `Firm SOPs, prior work, schemas, approval rules, and existing documents in ${v.name}.`}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">Flagship Task &amp; Workflow</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.flagship ?? `${v.workflow.input} to ${v.workflow.output}.`}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-semibold">HITL Checkpoint &amp; Feedback Loop</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{training?.hitl ?? 'A qualified human approves at the Slack or Telegram gate; edits feed back into SKILL.md and the evaluation set.'}</p>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/diagnostics/billable-hour-leak" className="glass-button glass-button--primary">Get My Billable-Hour Leak Audit →</Link>
            <Link href="/agent-factory" className="glass-button">Agent Factory Use Cases</Link>
          </div>
        </div>
      </section>

      <section className="!py-8" aria-labelledby="business-h">
        <h2 id="business-h">Business Model &amp; Key Document Activity</h2>
        <p className="mt-2 text-[14px] text-text-dim">Where revenue gets trapped between file arrival and final sign-off.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass-panel p-6">
            <h3 className="text-base font-semibold">The Revenue Engine</h3>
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
            <Link href="/diagnostics/billable-hour-leak" className="glass-button glass-button--primary">Get My Billable-Hour Leak Audit →</Link>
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
        href="/diagnostics/billable-hour-leak"
        cta="Get My Billable-Hour Leak Audit →"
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
            <Link href="/diagnostics/billable-hour-leak" className="glass-button glass-button--primary">Get My Billable-Hour Leak Audit →</Link>
            <Link href="/diagnostics/billable-hour-leak" className="glass-button">Get My Billable-Hour Leak Audit →</Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
