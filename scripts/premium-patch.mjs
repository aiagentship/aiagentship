import fs from 'node:fs'

function read(p) {
  return fs.readFileSync(p, 'utf8')
}
function write(p, s) {
  fs.writeFileSync(p, s)
  console.log('wrote', p)
}
function repl(file, from, to, label) {
  let s = read(file)
  const variants = [from, from.replace(/\n/g, '\r\n')]
  for (const v of variants) {
    if (s.includes(v)) {
      const t = to.includes('\n') && !to.includes('\r\n') ? to.replace(/\n/g, '\r\n') : to
      write(file, s.replace(v, t))
      console.log('OK', label)
      return
    }
  }
  // fuzzy whitespace match
  const esc = from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')
  const re = new RegExp(esc)
  if (re.test(s)) {
    write(file, s.replace(re, to.replace(/\n/g, '\r\n')))
    console.log('OK fuzzy', label)
    return
  }
  console.error('MISS', label)
  process.exitCode = 1
}

// ── 1. Services: dotted points for $2500 build ──────────────────────────────
repl(
  'lib/offer.ts',
  `  body: 'The AI-Native Org Build, done for you, and the Agent Workforce Kit, for teams that want to build it themselves.',
  items: [
    {
      slug: 'ai-native-org-build',
      title: 'AI-Native Org Foundation Build',
      price: '$2,500 one time',
      summary: 'Your company brain plus your first production operator agent, wired directly into your existing tools, owned 100% by your team.',
      body: 'Version-controlled Company Brain (Markdown repo): we extract, clean, and structure your services, pricing rules, case studies, SOPs, and brand voice into a modular knowledge repository inside your own GitHub, Notion, or Claude Code workspace. 1 Production Operator Agent (live and wired): we build, test, and deploy your highest-ROI workflow (automated RFP/proposal drafting, B2B lead enrichment, or client onboarding) with executable skill.md files and MCP/API tool connectors. Human-in-the-loop approval gates: every agent action has explicit authority boundaries, Slack/email review checkpoints, and audit logs. 5-Agent expansion roadmap: a prioritized architecture blueprint mapping your next 4 operational agents, tool dependencies, and build order. 90-minute team handoff and maintenance SOP: live operator training plus a repeatable update workflow. 100% owned infrastructure, zero monthly lock-in. Optional Forward-Deployed Ops Retainer available post-launch.',
      cta: CTAS.booking.label,
      ctaUrl: CTAS.booking.url,
      external: true,
    },`,
  `  body: 'AI-native organization building, done for you, plus a self-serve kit for teams who want to run it themselves.',
  items: [
    {
      slug: 'ai-native-org-build',
      title: 'AI-Native Org Foundation Build',
      price: '$2,500 one time',
      summary: 'Your company brain plus your first production agent, wired into the tools you already use and owned 100% by your team.',
      body: '',
      includes: [
        'Version-controlled Company Brain in your own GitHub, Notion, or Claude Code workspace',
        '1 Production Operator Agent, live and wired, with skill files and MCP/API connectors',
        'Human-in-the-loop approval gates with Slack or email review checkpoints and audit logs',
        '5-Agent expansion roadmap with tool dependencies and build order',
        '90-minute team handoff and a maintenance SOP your team can run',
        '100% owned infrastructure, zero monthly lock-in',
      ],
      cta: CTAS.booking.label,
      ctaUrl: CTAS.booking.url,
      external: true,
    },`,
  'services org-build',
)

repl(
  'lib/offer.ts',
  `      summary: 'The prompts and templates behind an agent team, ready to adapt.',
      body: 'Buy on Whop and run it yourself: prompts and templates for an agent team, ready to adapt to your company.',`,
  `      summary: 'The prompts and templates behind an agent team, ready to adapt.',
      body: 'Buy on Whop and run it yourself. Prompts and templates for an agent team, ready to adapt to your company.',
      includes: [
        'Prompts and templates for a starter agent team',
        'Structure you can adapt to your company brain',
      ],`,
  'services kit includes',
)

// Services page: render includes as dotted list when present
repl(
  'app/services/page.tsx',
  `              <p className="mt-3 font-medium text-foreground">{item.summary}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              <Link href={item.ctaUrl} className="glass-button mt-6">`,
  `              <p className="mt-3 font-medium text-foreground">{item.summary}</p>
              {'includes' in item && item.includes?.length ? (
                <ul className="pricing-dots mt-4">
                  {item.includes.map((line: string) => (
                    <li key={line} className="pricing-dots__item text-[15px] leading-relaxed text-muted-foreground">
                      {line}
                    </li>
                  ))}
                </ul>
              ) : item.body ? (
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              ) : null}
              <Link href={item.ctaUrl} className="glass-button mt-6">`,
  'services render includes',
)

// ── 2. Guides hub wording ───────────────────────────────────────────────────
repl(
  'app/guides/page.tsx',
  `const HUB_DESCRIPTION =
  'Answer-first playbooks for AI-native organizations: company brains, agent workforces, llms.txt, AI crawlers, schema, MCP, AEO, and agent-ready websites, written by AI Agentship.'`,
  `const HUB_DESCRIPTION =
  'Answer-first playbooks for AI-native organizations: company brains, agent workforces, org readiness, llms.txt, AI crawlers, schema, MCP, and AEO.'`,
  'guides HUB_DESCRIPTION',
)

repl(
  'app/guides/page.tsx',
  `        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {HUB_DESCRIPTION} Every guide opens with a direct answer, then the steps, checks, and copy you need to act on it.
        </p>`,
  `        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {HUB_DESCRIPTION} Each guide opens with a direct answer, then the steps, checks, and copy you need to act.
          Written by AI Agentship for founders and operators building AI-native organizations.
        </p>`,
  'guides intro',
)

// ── 3. Framework page + metadata ────────────────────────────────────────────
repl(
  'app/framework/page.tsx',
  `export const metadata: Metadata = metadataForPage(
  \`Agentic Funnel Framework | \${BRAND.name}\`,
  FRAMEWORK.body,
  '/framework',
)`,
  `export const metadata: Metadata = metadataForPage(
  \`AI-Native Org Framework | \${BRAND.name}\`,
  FRAMEWORK.body,
  '/framework',
)`,
  'framework metadata title',
)

repl(
  'app/framework/page.tsx',
  `        <h2>How it makes your site agent-ready</h2>`,
  `        <h2>How it builds an AI-native organization</h2>`,
  'framework highlights h2',
)

repl(
  'app/framework/page.tsx',
  `        <h2>What&apos;s in the kit</h2>`,
  `        <h2>What&apos;s in the kit</h2>`,
  'framework includes h2 (noop keep)',
)

repl(
  'lib/site-discovery.ts',
  `  { path: '/framework', title: \`Agentic Funnel Framework | \${BRAND.name}\`, description: 'The Agentic Funnel build kit: starter template, llms.txt generator, Company Brain template, MCP scaffold, and launch checklist.' },`,
  `  { path: '/framework', title: \`AI-Native Org Framework | \${BRAND.name}\`, description: 'The AI-Native Org build kit: company brain template, agent workflow patterns, MCP scaffold, llms.txt generator, and launch checklist.' },`,
  'discovery framework meta',
)

repl(
  'lib/site-discovery.ts',
  `  if (normalized === '/framework') return \`# Agentic Funnel Framework\\n\\n\${FRAMEWORK.body}\\n\\n\${FRAMEWORK.includes.map((item) => '- ' + item).join('\\n')}\\n\\n\${FRAMEWORK.disclaimer}\\n\\nSource: \${absoluteUrl('/framework')}\\n\``,
  `  if (normalized === '/framework') return \`# AI-Native Org Framework\\n\\n\${FRAMEWORK.body}\\n\\n\${FRAMEWORK.includes.map((item) => '- ' + item).join('\\n')}\\n\\n\${FRAMEWORK.disclaimer}\\n\\nSource: \${absoluteUrl('/framework')}\\n\``,
  'discovery framework markdown',
)

// FRAMEWORK highlights: lead with org outcomes, keep technical kit items
repl(
  'lib/offer.ts',
  `  highlights: [
    {
      title: 'WebMCP, ready to drop in',
      body:
        'A progressive-enhancement snippet that registers read-only tools via navigator.modelContext, so compatible browser agents (ChatGPT desktop, Chrome 149+ origin trial) can discover and call them on your live page. Runs client-side, no backend required.',
    },
    {
      title: 'Server-side MCP scaffold',
      body:
        'A read-only MCP server scaffold (JSON-RPC 2.0) exposing get_services, get_pricing, get_faq_answer, check_audit_availability, and get_company_overview, with permission scopes and a kill switch.',
    },
    {
      title: 'llms.txt generator and checklist',
      body:
        'A curated markdown index of your canonical pages with one-line descriptions, plus the maintenance checklist that keeps it from going stale.',
    },
    {
      title: 'Company Brain content pack',
      body:
        'The approved source of truth about your company, written once and reused across humans, assistants, and agents: overview, product facts, use cases, objections, integrations, FAQs.',
    },`,
  `  highlights: [
    {
      title: 'Company Brain template',
      body:
        'Structured collections for services, past work, processes, voice, and pricing, with owner fields and a gap list so agents read confirmed facts instead of marketing copy.',
    },
    {
      title: 'Agent workforce patterns',
      body:
        'Job descriptions, review gates, and escalation paths for a first production agent, plus a five-agent roadmap template you can fill in as proof lands.',
    },
    {
      title: 'Server-side MCP scaffold',
      body:
        'A read-only MCP server scaffold (JSON-RPC 2.0) exposing get_services, get_pricing, get_faq_answer, check_audit_availability, and get_company_overview, with permission scopes and a kill switch.',
    },
    {
      title: 'llms.txt generator and checklist',
      body:
        'A curated markdown index of your canonical pages with one-line descriptions, plus the maintenance checklist that keeps it from going stale.',
    },
    {
      title: 'Agent-ready site layer',
      body:
        'Schema, semantic shells, and markdown mirrors so the same facts power your humans, AI assistants, and agents without three content systems.',
    },`,
  'framework highlights',
)

// ── 4. About page: AI-Native Organizations ──────────────────────────────────
repl(
  'lib/offer.ts',
  `export const ABOUT = {
  h2: 'Agent-ready websites and Agentic Funnels, shipped properly.',
  body:
    'AI Agentship is built around one idea: your website now has three audiences, human buyers, AI assistants, and autonomous agents, and most sites are only designed for one of them. We build for all three, without turning your brand into a robot-themed gimmick. Audit first, build the agent-ready website, then run an Agentic Funnel when you have a repeatable workflow. ' +
    BRAND.fddNote,
  principles: [
    {
      title: 'Premium first',
      body: 'Human conversion design is the foundation. Machine-readable layers enhance a great site; they never replace one.',
    },
    {
      title: 'Structure over tricks',
      body: 'We win through clarity: clean semantics, honest positioning, and content that answers real buyer questions.',
    },
    {
      title: 'No false guarantees',
      body: 'We do not promise AI citations, rankings, or revenue. We promise a system that is easier for humans to buy from and for machines to understand.',
    },
    {
      title: 'Humans stay in control',
      body: 'Agent workflows are scoped, and every sensitive action, outreach, booking, records, requires explicit human approval.',
    },
    {
      title: 'Hands-on delivery',
      body: 'We work inside your workflow with your data and constraints, not specifications thrown over a wall.',
    },
  ],
} as const`,
  `export const ABOUT = {
  h2: 'We build AI-native organizations.',
  body:
    'AI Agentship exists for service firms that sell expertise and want AI to run on ground truth, not guesses. We design the company brain, ship a production agent into your real tools, and hand your team a system they own. Audit first, build the Foundation, then expand the workforce from proof. Every site we touch still has to convert humans; every agent we ship still has a human approval gate. ' +
    BRAND.fddNote,
  principles: [
    {
      title: 'Knowledge before automation',
      body: 'Agents act from a maintained company brain: services, past work, processes, voice, and pricing. No brain, no workforce.',
    },
    {
      title: 'One workflow first',
      body: 'We start with the highest-ROI job and expand from measured results, not from an org chart of unused bots.',
    },
    {
      title: 'Premium human design',
      body: 'Conversion design is the foundation. Machine-readable layers make a great site legible; they never replace it.',
    },
    {
      title: 'No false guarantees',
      body: 'We do not promise AI citations, rankings, or revenue. We promise a system humans can buy from and machines can understand.',
    },
    {
      title: 'Humans stay in control',
      body: 'Every sensitive action, outreach, booking, or record change requires explicit human approval and leaves an audit trail.',
    },
    {
      title: 'Owned, not rented',
      body: 'Your brain and agents live in your workspace. Zero platform lock-in. Optional support after handoff if you want it.',
    },
  ],
} as const`,
  'ABOUT rewrite',
)

// ── 5. Registry: add batch-6 ────────────────────────────────────────────────
repl(
  'lib/articles/registry.ts',
  `import { BATCH_5 } from './batch-5'`,
  `import { BATCH_5 } from './batch-5'
import { BATCH_6 } from './batch-6'`,
  'registry import',
)

repl(
  'lib/articles/registry.ts',
  `const ALL: Article[] = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4, ...BATCH_5].sort((a, b) =>`,
  `const ALL: Article[] = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4, ...BATCH_5, ...BATCH_6].sort((a, b) =>`,
  'registry merge',
)

// ── 6. Homepage: TrustBar after hero + ecosystem strip before FAQ ───────────
repl(
  'components/homepage-org.tsx',
  `import Link from 'next/link'
import { BRAND, CTAS, WORKFORCE_KIT_URL, ORG_AUDIT_SECTION, ORG_BUILD_URL } from '@/lib/offer'`,
  `import Link from 'next/link'
import { BRAND, CTAS, WORKFORCE_KIT_URL, ORG_AUDIT_SECTION, ORG_BUILD_URL } from '@/lib/offer'
import { TrustBar } from '@/components/trust-bar'`,
  'homepage import TrustBar',
)

repl(
  'components/homepage-org.tsx',
  `      </section>

      {/* 2. What you get */}`,
  `      </section>

      <TrustBar />

      {/* 2. What you get */}`,
  'homepage TrustBar',
)

// Insert ecosystem / stack section before FAQ (section 7)
repl(
  'components/homepage-org.tsx',
  `      {/* 7. FAQ */}`,
  `      {/* 6b. Stack */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="section-head">
            <span className="section-eyebrow">Your stack, not ours</span>
            <h2>Built to sit inside the tools you already run.</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              The company brain lives where your team works. Agents connect through MCP and APIs. No forced migration,
              no proprietary runtime holding your knowledge hostage.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              'GitHub',
              'Notion',
              'Claude Code',
              'Slack',
              'CRM',
              'Google Workspace',
              'ClickUp',
              'Airtable',
              'Zapier',
              'MCP',
              'Email',
              'Webhooks',
            ].map((tool) => (
              <span key={tool} className="glass-chip">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}`,
  'homepage stack section',
)

// ── 7. Trust bar items: AI-native org language ──────────────────────────────
repl(
  'components/trust-bar.tsx',
  `const TRUST_ITEMS = [
  "Agentic research systems",
  "Human-Agent Teams",
  "Decision Rights",
  "Workflow Design",
  "Organizational Knowledge",
  "Governed Execution",
  "MCP / API Capabilities",
  "Agent Team Topology",
  "Shared Context",
  "Organizational Memory",
  "Agentic research systems",
  "Human-Agent Teams",
  "Decision Rights",
  "Workflow Design",
  "Organizational Knowledge",
  "Governed Execution",
  "MCP / API Capabilities",
  "Agent Team Topology",
  "Shared Context",
  "Organizational Memory",
]`,
  `const TRUST_ITEMS = [
  "Company Brain",
  "Agent Workforce",
  "Human Approval Gates",
  "MCP Tool Access",
  "Version-Controlled Knowledge",
  "One Workflow First",
  "Owned Infrastructure",
  "Service Firm Focus",
  "Audit to Blueprint to Build",
  "Agent-Ready Sites",
  "Company Brain",
  "Agent Workforce",
  "Human Approval Gates",
  "MCP Tool Access",
  "Version-Controlled Knowledge",
  "One Workflow First",
  "Owned Infrastructure",
  "Service Firm Focus",
  "Audit to Blueprint to Build",
  "Agent-Ready Sites",
]`,
  'trust bar items',
)

// ── 8. SITE_UPDATED already set; bump guides discovery description ──────────
repl(
  'lib/site-discovery.ts',
  `    description:
      'Answer-first guides on AI-native organizations, llms.txt, AI crawlers, schema markup, MCP, and agent-ready websites.',`,
  `    description:
      'Answer-first guides on AI-native organizations, company brains, agent workforces, org readiness, llms.txt, AI crawlers, schema, MCP, and AEO.',`,
  'discovery guides desc',
)

// ── 9. Type: services items may have includes ───────────────────────────────
// SERVICES is as const; services page uses item.includes with 'in' check - need type.
// TypeScript: SERVICES.items is a union; adding includes to some items is fine if page guards.
// But map over items - includes optional. The page uses 'includes' in item which works for objects.

console.log(process.exitCode ? 'FAILED' : 'ALL PATCHES OK')
