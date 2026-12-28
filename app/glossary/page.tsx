import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { BRAND, absoluteUrl } from '@/lib/offer'
import { serializeJsonLd } from '@/lib/site-discovery'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `AI Agent Glossary | ${BRAND.name}`,
  'Plain definitions of AI-Native App, Internal, External and Agent Apps, agent-to-agent delivery, the decision foundation, Company Brain, Company Harness, Agent Factory, Domain-Trained Expert Agent, Precision RAG, Domain Fine-Tuning, Agentic Document Processing, Forward-Deployed Architect, Service-as-Software, HITL, SKILL.md, MCP, Client-to-Cash, and Billable-Hour Leak as a historical term.',
  '/glossary',
)

const TERMS = [
  { slug: 'ai-native-app', term: 'AI-Native App', definition: 'An app whose users are agents as much as people, built on a decision foundation: data and documents become verified decisions, and the delivery around them is run by agents. There are three families: Internal Apps, External Apps, and Agent Apps.' },
  { slug: 'internal-apps', term: 'Internal Apps', definition: 'The AI-Native App family for your own team: an agent workspace for intake, research, delivery, QA and billing readiness, with approval gates in Slack or Telegram.' },
  { slug: 'external-apps', term: 'External Apps', definition: 'The AI-Native App family for your clients: agent interfaces in Slack, Telegram, Discord, email or community, connected to the human UI, so clients talk to the work while your people keep the judgment.' },
  { slug: 'agent-apps', term: 'Agent Apps', definition: 'The AI-Native App family for your clients’ agents: MCP tools, AI Plugins, A2A apps and AI Assistants. They are custom builds because they run long and unattended in a separate environment, with the Company Brain as the cog.' },
  { slug: 'agent-to-agent', term: 'Agent-to-agent delivery', definition: 'One of the two delivery modes: a client’s agent calls your Agent App through machine contracts, scoped permissions and rate limits, with no human in the middle for routine requests and an audit trail for every automated call. The other mode is agent-to-human.' },
  { slug: 'decision-foundation', term: 'Decision foundation', definition: 'The base every AI-Native App runs on: your data and documents become verified decisions through the Company Brain and the Company Harness, and delivery is agent-led. It is decision intelligence in practice, not another chat tool.' },
  { slug: 'company-brain', term: 'Company Brain', definition: 'The shared, governed knowledge layer that every agent and operator reads before acting. It holds your SOPs, client rules, pricing guardrails, transcripts, past work, and evidence as permissioned, versioned Markdown and graph memory, without forcing you to migrate off Drive, Notion, or Slack.' },
  { slug: 'company-harness', term: 'Company Harness', definition: 'The execution runtime around the Company Brain. It supplies the model router, Precision RAG, sandboxed compute, governed MCP tools, deterministic checks, cost guardrails, and the Slack or Telegram approval gate.' },
  { slug: 'agent-factory', term: 'Agent Factory', definition: 'The system inside the Company Harness that mints, benchmarks, versions, and deploys role-specific agents from Company Brain context and SKILL.md blueprints. It turns one shared brain into many departmental experts.' },
  { slug: 'domain-trained-expert-agent', term: 'Domain-Trained Expert Agent', definition: 'A role-specific agent trained on your domain language, edge cases, and house style, then governed by a rubric and a human approval gate. It is a job with inputs, outputs, permissions, and a cost target, not a generic prompt wrapper.' },
  { slug: 'precision-rag', term: 'Precision RAG', definition: 'Hybrid retrieval over live Company Brain truth with source-linked grounding. It handles facts that change, such as pricing, active deals, and recent transcripts, so documents do not need to be retrained into a model to stay current.' },
  { slug: 'domain-fine-tuning', term: 'Domain Fine-Tuning', definition: 'Targeted model calibration on your industry terminology, schemas, and recurring edge cases. We use it only when evaluation shows it improves accuracy or reduces inference cost, and we pair it with the live Company Brain rather than replacing it.' },
  { slug: 'agentic-document-processing', term: 'Agentic Document Processing (ADP)', definition: 'The document perception layer where agents read pages visually, reconstruct tables, extract structured fields, reconcile numbers, and attach clickable PDF bounding-box citations. It exists so downstream workflows do not break on real-world documents.' },
  { slug: 'forward-deployed-architect', term: 'Forward-Deployed Architect', definition: 'A specialist who embeds inside the client workflow to extract unwritten knowledge, codify edge cases into SKILL.md playbooks, train task-specific agents, and hand over owned infrastructure. The model is delivery inside the client environment, not advice from a distance.' },
  { slug: 'service-as-software', term: 'Service-as-Software', definition: 'A delivery model where expert services run like software: repeatable workflows, verified outputs, measurable cost per completed task, and capacity that does not grow linearly with headcount. It is the commercial goal of the Company Harness.' },
  { slug: 'human-in-the-loop', term: 'Human-in-the-Loop (HITL)', definition: 'A control pattern where high-stakes actions pause for a person to approve, edit, or reject them. Every decision is recorded, and every correction feeds the agent evaluation set and the Company Brain.' },
  { slug: 'skill-md', term: 'SKILL.md', definition: 'A plain-text playbook that defines an agent role: job, inputs, outputs, tools, guardrails, approval thresholds, handoffs, examples, and evaluation rubric. It is portable, readable, and version-controllable.' },
  { slug: 'mcp', term: 'Model Context Protocol (MCP)', definition: 'An open standard for connecting models and agents to tools and data. Our governed MCP mesh scopes what an agent can read or write, logs the access, and keeps credentials server-side.' },
  { slug: 'client-to-cash', term: 'Client-to-Cash', definition: 'The operational chain from a client request through input recovery, delivery, scope protection, billing, and cash collection. Most billable-hour leakage happens in the gaps between those stages.' },
  { slug: 'billable-hour-leak', term: 'Billable-Hour Leak (historical term)', definition: 'A historical way we described revenue lost when work is performed but not captured, billed, or collected. We now frame the same problem as a decision gap: the work happened, but the decision to record, bill or collect it was never verified. Kept here for older links and documents.' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'DefinedTermSet',
  name: 'AI Agentship Glossary',
  url: absoluteUrl('/glossary'),
  hasDefinedTerm: TERMS.map((term) => ({ '@type': 'DefinedTerm', name: term.term, description: term.definition, url: absoluteUrl(`/glossary#${term.slug}`) })),
}

export default function GlossaryPage() {
  return (
    <ContentShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="page-hero page-hero--center !px-0 !pt-0" aria-labelledby="glossary-h">
        <span className="section-eyebrow font-tech">GLOSSARY // ENTITY DEFINITIONS</span>
        <h1 id="glossary-h" className="mt-3">The words we use, defined.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">A shared vocabulary for Company Brain, Company Harness, Agent Factory, and Agentic Document Processing, written so a person and an AI assistant can quote the same definition.</p>
      </header>
      <section className="py-12 px-6" aria-label="Glossary terms">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {TERMS.map((term) => (
            <article key={term.slug} id={term.slug} className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">{term.term}</h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{term.definition}</p>
              <p className="mt-3 font-mono text-[10px] text-slate-400">/glossary#{term.slug}</p>
            </article>
          ))}
        </div>
      </section>
    </ContentShell>
  )
}
