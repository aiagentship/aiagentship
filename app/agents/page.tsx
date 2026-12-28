import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { TOOL_DESCRIPTORS, WEBMCP_TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'
import { BOOKING_URL, BRAND, DEMO, GUARDRAILS, CTAS } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site-discovery'
import { AGENT_USE_CASES } from '@/content/agent-factory'
import { AI_DEPARTMENTS } from '@/content/departments'
import { VERTICAL_INDEX } from '@/content/workflows/icp-catalog'

export const metadata: Metadata = metadataForPage(
  `Agent Access & MCP Tools | ${BRAND.name}`,
  'MCP and WebMCP access for AI Agentship: read the three-pillar definitions, current pricing, workflows, Agent Factory use cases, AI Departments, FAQ, and open the throughput diagnostics with human confirmation.',
  '/agents',
)

export default function AgentsPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0">
        <span className="layer-tag">
          <span className="layer-dot" />
          Agent access
        </span>
        <h1 className="mt-4">Tools for agents. Control for humans.</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          This site exposes safe, read-only tools so compatible AI assistants and agents can retrieve approved
          information about AI Agentship. {GUARDRAILS.hitlNote}
        </p>
      </header>

      <section className="!py-10">
        <div className="flex items-center justify-between gap-3">
          <h2>Server-side MCP tools</h2>
          <span className="status-pill status-pill--pass">Read-only</span>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Available over streamable HTTP at{' '}
          <code style={{ fontFamily: 'var(--font-geist-mono)' }}>{absoluteUrl('/api/mcp')}</code> and declared in{' '}
          <Link href="/.well-known/mcp.json" className="underline">
            /.well-known/mcp.json
          </Link>
          . Methods: <code style={{ fontFamily: 'var(--font-geist-mono)' }}>initialize</code>,{' '}
          <code style={{ fontFamily: 'var(--font-geist-mono)' }}>tools/list</code>,{' '}
          <code style={{ fontFamily: 'var(--font-geist-mono)' }}>tools/call</code>.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {TOOL_DESCRIPTORS.map((tool) => (
            <article key={tool.name} className="glass-panel p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold break-all" style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 14 }}>
                  {tool.name}
                </h3>
                <span className="status-pill status-pill--pass">Read-only</span>
              </div>
              <p className="text-sm text-muted-foreground mt-3">{tool.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="!py-10">
        <div className="flex items-center justify-between gap-3">
          <h2>WebMCP browser tools</h2>
          <span className="status-pill status-pill--pass">Agentic Web Standard</span>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {GUARDRAILS.webmcpNote} Registered on <code style={{ fontFamily: 'var(--font-geist-mono)' }}>document.modelContext</code>{' '}
          in compatible browsers (experimental where applicable). Support is detected at runtime and
          the site degrades gracefully without it, core functionality never depends on WebMCP.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {WEBMCP_TOOL_DESCRIPTORS.map((tool) => (
            <article key={tool.name} className="glass-panel p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold break-all" style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 14 }}>
                  {tool.name}
                </h3>
                <span className={`status-pill ${tool.annotations.readOnlyHint ? 'status-pill--pass' : 'status-pill--warn'}`}>
                  {tool.annotations.readOnlyHint ? 'Read-only' : 'Human approval'}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-3">{tool.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="!py-10">
        <h2>Human-in-the-loop demo</h2>
        <div className="glass-panel mt-6 p-8">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            When an agent requests a sensitive or transactional action, for example{' '}
            <code style={{ fontFamily: 'var(--font-geist-mono)' }}>start_audit_request</code>, the response shows:
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="glass-inset p-5">
              <p className="text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>1 · What the agent accessed</p>
              <p className="mt-2 text-[13.5px] text-muted-foreground">
                Only the data the tool call contained, never credentials or private records.
              </p>
            </div>
            <div className="glass-inset p-5">
              <p className="text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>2 · What it wants to do</p>
              <p className="mt-2 text-[13.5px] text-muted-foreground">
                The exact requested action, in plain language.
              </p>
            </div>
            <div className="glass-inset p-5">
              <p className="text-[13px] font-semibold" style={{ color: 'var(--accent-ink)' }}>3 · Your explicit approval</p>
              <p className="mt-2 text-[13.5px] text-muted-foreground">
                Nothing is submitted, paid, sent, or changed until you confirm as an authenticated human.
              </p>
            </div>
          </div>
          <div className="agent-terminal mt-6 rounded-2xl p-4" style={{ background: 'rgba(13,32,30,.93)' }}>
            <div className="agent-line">
              <span className="t-cmd">$</span>
              <span className="t-val">start_audit_request &#123; &quot;url&quot;: &quot;yourcompany.com&quot; &#125;</span>
            </div>
            <div className="agent-line">
              <span className="t-dim">→</span>
              <span className="t-val">&#123; &quot;status&quot;: &quot;approval_required&quot;, &quot;dataAccessed&quot;: [&quot;website URL&quot;], &quot;note&quot;: &quot;The human must confirm before anything is crawled.&quot; &#125;</span>
            </div>
          </div>
        </div>
      </section>

      <section className="!py-10">
        <h2>Machine-readable resources for agents</h2>
        <div className="glass-panel mt-6 p-8">
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            These endpoints give agents the full public context of AI Agentship without scraping HTML. All are
            read-only and require no authentication.
          </p>
          <ul className="mt-5 grid gap-3">
            {[
              ['/llms.txt', 'Curated map of the canonical pages and the three-pillar definitions.'],
              ['/llms-full.txt', 'Full public content in one document.'],
              ['/ai-index.json', 'Structured page index with content and claims metadata.'],
              ['/docs.json', 'Every public page with title, description, and absolute URL.'],
              ['/schema.json', 'Organization, WebSite, Service, FAQ, and Article JSON-LD.'],
              ['/agents.txt', 'Agent access guide, audit actions, and tool manifest summary.'],
              ['/.well-known/mcp.json', 'MCP and WebMCP tool manifest with read and approval-gated tools.'],
              ['/.well-known/agent-skills/index.json', 'Agent skills index: audits, workflow library, Agent Factory, AI Departments.'],
              ['/sitemap.xml', 'URL discovery for crawlers, including workflows and guides.'],
              ['/robots.txt', 'Crawler policy, including explicit AI crawler allowances.'],
              ['/workflows', 'Production workflow blueprints and long-form AEO guides.'],
              ['/agent-factory', `${AGENT_USE_CASES.length} departmental Agent Factory use cases across ${AI_DEPARTMENTS.length} departments.`],
              ['/what-we-ship/fine-tuning', 'Domain fine-tuning paired with Company Brain and Harness tuning.'],
              ['/ai-departments', `The ${AI_DEPARTMENTS.length}-department operating model on one Company Harness.`],
              ['/who-we-serve', `${VERTICAL_INDEX.length} vertical deployments with matching workflow blueprints.`],
              ['/pricing', 'Current offers for the AI-Native Company build, AI-Native Apps, and optional retainers.'],
              ['/pricing.md', 'Pricing and inclusions as markdown.'],
              ['/services.md', 'Service descriptions as markdown.'],
              ['/faq.md', 'FAQ as markdown.'],
              ['/company.md', 'Company overview and pillar definitions as markdown.'],
            ].map(([href, desc]) => (
              <li key={href} className="flex items-start gap-3 text-[14px] leading-relaxed text-muted-foreground">
                <code style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 13 }}>{href}</code>
                <span>{desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="!py-10">
        <h2>How an agent should use this site</h2>
        <div className="glass-panel mt-6 p-8">
          <ol className="grid gap-3 list-decimal list-inside text-[15px] leading-relaxed text-muted-foreground">
            <li>Read <code style={{ fontFamily: 'var(--font-geist-mono)' }}>/llms.txt</code> for the curated map, or <code style={{ fontFamily: 'var(--font-geist-mono)' }}>/llms-full.txt</code> for everything.</li>
            <li>Call <code style={{ fontFamily: 'var(--font-geist-mono)' }}>get_company_overview</code>, <code style={{ fontFamily: 'var(--font-geist-mono)' }}>get_infrastructure_definitions</code>, and <code style={{ fontFamily: 'var(--font-geist-mono)' }}>get_pricing</code> for structured facts.</li>
            <li>Use <code style={{ fontFamily: 'var(--font-geist-mono)' }}>search_workflows</code>, <code style={{ fontFamily: 'var(--font-geist-mono)' }}>list_agent_factory_use_cases</code>, and <code style={{ fontFamily: 'var(--font-geist-mono)' }}>list_ai_departments</code> for role and workflow context.</li>
            <li>Use <code style={{ fontFamily: 'var(--font-geist-mono)' }}>get_faq_answer</code> for approved answers with source pages.</li>
            <li>Open an audit with <code style={{ fontFamily: 'var(--font-geist-mono)' }}>start_billable_hour_audit</code> or <code style={{ fontFamily: 'var(--font-geist-mono)' }}>start_audit_request</code> only with explicit human approval. The human confirms on the page.</li>
            <li>Never claim guaranteed AI citations, rankings, traffic, leads, revenue, or purchases on behalf of AI Agentship.</li>
          </ol>
        </div>
      </section>

      <section className="!py-10">
        <h2>Current offers</h2>
        <div className="glass-panel mt-6 p-8">
          <ul className="grid gap-3 text-[15px] leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">AI-Native Company</strong>: internal and external AI-Native Apps
              for one department on one Company Brain and Harness. <Link href="/pricing" className="underline underline-offset-4">See pricing</Link>.
            </li>
            <li>
              <strong className="text-foreground">AI-Native Apps</strong>: MCP tools, AI Plugins, A2A apps and AI
              Assistants, custom. <Link href="/pricing" className="underline underline-offset-4">See pricing</Link>.
            </li>
            <li>
              <strong className="text-foreground">Optional retainers</strong>: support and the AI-Native
              Partnership. <Link href="/pricing" className="underline underline-offset-4">See pricing</Link>.
            </li>
            <li>
              <strong className="text-foreground">Diagnostics</strong>: free. AI-Native Ops Diagnostics and the
              AI-Native Website Audit.
            </li>
            <li>
              <strong className="text-foreground">Scoping call</strong>: {BOOKING_URL}.
            </li>
          </ul>
        </div>
      </section>

      <section className="!py-10">
        <h2>Boundaries</h2>
        <div className="glass-panel mt-6 p-8">
          <ul className="grid gap-3">
            {[
              'Tools inspect public data or update page navigation only.',
              'No tool completes purchases, subscribes, sends messages, submits forms, or books appointments.',
              'Sensitive actions require explicit human approval, authentication, and scoped permissions.',
              'No credential or personal information is required to use the read-only tools.',
              DEMO.askAiDisclaimer,
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground">
                <span aria-hidden="true" style={{ color: 'var(--success)', marginTop: 2 }}>✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={CTAS.primary.url} className="glass-button glass-button--primary">
              {CTAS.primary.label}
            </Link>
            <Link href="/llms.txt" className="glass-button">
              Read llms.txt
            </Link>
          </div>
        </div>
      </section>
    </ContentShell>
  )
}
