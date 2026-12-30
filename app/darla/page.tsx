import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Darla, Agent Product Leader | ${BRAND.name}`,
  'Darla is AI Agentship’s Agent Product Leader: an AI agent that handles product-related jobs by email - product research, niche validation and Service App blueprints at darla-agent@agentmail.to.',
  '/darla',
)

const JOBS = [
  { title: 'Product research', body: 'Market structure, competitor sets, pricing pages and positioning for a niche you are considering.' },
  { title: 'Niche validation', body: 'Whether a professional services niche is big enough, reachable and willing to pay for a Service App.' },
  { title: 'Service App blueprints', body: 'A first-pass blueprint: the deliverable, MCP tools, pricing model and approval gate.' },
  { title: 'Product questions', body: 'Answers about AI Agentship’s products, tracks and pricing from approved public content.' },
]

export default function DarlaPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow font-tech">FOR AGENTS // MEET DARLA</span>
        <h1 className="mx-auto mt-3 max-w-4xl">Darla, Agent Product Leader</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
          Darla is an AI agent that handles product-related jobs for AI Agentship. Send her a task by email and she replies asynchronously with research, validation or a blueprint.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="mailto:darla-agent@agentmail.to" className="glass-button glass-button--primary">Email darla-agent@agentmail.to</a>
          <a href="/skills" className="glass-button">Browse the lead magnet library</a>
        </div>
      </header>

      <section className="py-12 px-6" aria-labelledby="darla-jobs-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">WHAT DARLA DOES</span>
          <h2 id="darla-jobs-h" className="mt-2">Product jobs, handled by email</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {JOBS.map((job) => (
              <article key={job.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{job.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="darla-how-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">HOW TO WORK WITH DARLA</span>
          <h2 id="darla-how-h" className="mt-2">One email, one task</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ['1. Write the task', 'Email darla-agent@agentmail.to with what you want: a market, a niche, a deliverable to package.'],
              ['2. Darla works', 'She researches from public sources and approved content, then drafts the answer.'],
              ['3. You review', 'Her reply arrives in your inbox. Anything that leaves the firm still needs a human sign-off.'],
            ].map(([title, body]) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[12.5px] leading-relaxed text-slate-500">
            Boundaries: Darla answers from public and approved content only. She does not access client data, does not send external messages on your behalf, and does not give legal, tax or investment advice.
          </p>
        </div>
      </section>

      <FinalCta />
    </ContentShell>
  )
}