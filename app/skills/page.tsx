import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { FinalCta } from '@/components/home/conversion'
import { FREE_SKILLS } from '@/lib/free-skills'
import { BRAND } from '@/lib/offer'
import { metadataForPage } from '@/lib/seo'

export const metadata: Metadata = metadataForPage(
  `Free Agent Skills & MCP Tools | ${BRAND.name}`,
  'Free agent skills and MCP tools from AI Agentship: callable service software for AI agents. Connect our MCP servers, run a free website agent audit, and read SKILL.md packs.',
  '/skills',
)

const MCP_SERVERS = [
  {
    name: 'Agentship MCP',
    url: 'https://www.aiagentship.com/api/mcp',
    body: 'Read-only tools for company overview, services, pricing, FAQ, contact options, audit availability, infrastructure definitions, workflows, Agent Factory use cases, AI Departments, plus the free audit_website tool.',
    tools: ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer', 'get_contact_options', 'check_audit_availability', 'get_infrastructure_definitions', 'search_workflows', 'list_agent_factory_use_cases', 'list_ai_departments', 'audit_website'],
  },
  {
    name: 'Agentship Docs MCP',
    url: 'https://www.aiagentship.com/api/docs-mcp',
    body: 'Search and read the AI Agentship documentation: guides, articles and reference content, so an agent can answer questions from our docs over the same protocol it uses to act.',
    tools: ['docs_search', 'docs_get', 'docs_list'],
  },
]

const CONFIG_SNIPPET = `{
  "mcpServers": {
    "aiagentship": { "url": "https://www.aiagentship.com/api/mcp" },
    "aiagentship-docs": { "url": "https://www.aiagentship.com/api/docs-mcp" }
  }
}`

const DEMOS = [
  {
    title: 'Audit your firm’s website',
    body: 'See your site the way an AI agent sees it: discovery, data quality and actionability, with the top fixes.',
    prompt: 'Use the AI Agentship MCP. Call audit_website on my firm’s website <your-firm.com>. Give me the score, the three categories and the top fixes in plain language.',
  },
  {
    title: 'Score your Service App readiness',
    body: 'Which of your services can become software your clients’ agents subscribe to?',
    prompt: 'Use the AI Agentship MCP. Call get_service_app_readiness_audit, ask me each question using its exact option strings, then call score_service_app_readiness with my answers and present my first Service App, monetization model and studio track.',
  },
  {
    title: 'Plan your Service App deployment',
    body: 'A 30-day plan to ship one Service App inside your own infrastructure.',
    prompt: 'Use the AI Agentship MCP. Call plan_service_app_deployment with my deliverable <x>, approval channel <y>, sign-off requirement <z>, systems <a, b> and team size <n>. Walk me through the four weeks and the gates.',
  },
]

export default function SkillsPage() {
  return (
    <ContentShell>
      <header className="page-hero !px-0 !pt-0 text-center">
        <span className="section-eyebrow font-tech">FREE AGENT SKILLS // MCP TOOLS</span>
        <h1 className="mx-auto mt-3 max-w-4xl">Free skills and MCP tools your AI agent can call</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
          The same callable service software we build for clients, given away as lead magnets. Connect an MCP server, run a free website agent audit, and read the SKILL.md packs.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#mcp" className="glass-button glass-button--primary">Connect the MCP servers</a>
          <Link href="/diagnostics/ai-native-ops" className="glass-button">Audit Your Service-as-Software Potential →</Link>
        </div>
      </header>

      <section id="mcp" className="py-12 px-6" aria-labelledby="mcp-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">01 // FREE MCP SERVERS</span>
          <h2 id="mcp-h" className="mt-2">Two hosted MCP servers, no key required</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Streamable HTTP, JSON-RPC 2.0. Read-only by default. Your agent calls them directly.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {MCP_SERVERS.map((server) => (
              <article key={server.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">MCP SERVER</p>
                <h3 className="mt-2 text-xl font-semibold">{server.name}</h3>
                <p className="mt-1 break-all rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[12px] text-slate-700">{server.url}</p>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{server.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {server.tools.map((t) => <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-600">{t}</span>)}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
            <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">CLAUDE CODE / CURSOR / ANY MCP CLIENT</p>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] leading-relaxed text-slate-700">{CONFIG_SNIPPET}</pre>
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="demos-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">02 // RUN IT ON YOUR FIRM</span>
          <h2 id="demos-h" className="mt-2">Three prompts that produce your outcome, not ours</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Paste one into your own agent once it is connected. Each runs against your firm and returns something you can take to a partner: an audit, a prescription, a deployment plan for your infrastructure.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {DEMOS.map((demo) => (
              <article key={demo.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">PROMPT</p>
                <h3 className="mt-2 text-lg font-semibold">{demo.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{demo.body}</p>
                <pre className="mt-4 flex-1 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11.5px] leading-relaxed text-slate-700">{demo.prompt}</pre>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="skills-h">
        <div className="mx-auto max-w-7xl">
          <span className="section-eyebrow font-tech">03 // FREE SKILLS</span>
          <h2 id="skills-h" className="mt-2">SKILL.md packs, free to copy</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">Each skill teaches an agent a repeatable method. Read the raw SKILL.md at its URL, paste it into your agent, or install it into your skills folder.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {FREE_SKILLS.map((skill) => (
              <Link key={skill.slug} href={`/skills/${skill.slug}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-slate-900">
                <p className="font-tech text-[10px] uppercase tracking-wide text-slate-500">{skill.category}</p>
                <h3 className="mt-2 text-lg font-semibold">{skill.name}</h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{skill.description}</p>
                <span className="mt-4 font-mono text-[12px] text-[#0D4A36]">/skills/{skill.slug} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-6" aria-labelledby="why-h">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <span className="section-eyebrow font-tech">04 // WHY WE GIVE THESE AWAY</span>
          <h2 id="why-h" className="mt-2">The proof is the call.</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">
            An agent that calls our MCP, audits a site and returns a score has already experienced the product. When your firm wants its own expertise packaged the same way, that is a Service App - Track 1 of our studio. Start with the free audit; the paid step is the build.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">Run the free Service-as-Software Audit →</Link>
            <Link href="/pricing" className="glass-button">See the two studio tracks</Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </ContentShell>
  )
}