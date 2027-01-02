import { NextRequest, NextResponse } from 'next/server'
import { toolExecutors, TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'
import { absoluteUrl } from '@/lib/site-discovery'
import { crawlSite } from '@/lib/audit/crawler'
import { runChecks, categoryScore, totalScore, buildFixList } from '@/lib/audit/engine'
import { LEAD_MAGNETS, getLeadMagnet, leadMagnetMarkdown } from '@/lib/lead-magnets'
import { readinessFor } from '@/lib/diagnostics'
import { REVENUE_AUDITS } from '@/content/revenue-audits'

export const runtime = 'nodejs'
export const maxDuration = 30

// Minimal MCP streamable-HTTP endpoint (JSON-RPC 2.0 over POST).
// Read-only tools: company overview, services, pricing, FAQ, contact,
// audit availability, three-pillar definitions, workflows, Agent Factory
// use cases, and AI Departments.

const SERVER_INFO = {
  name: 'ai-agentship',
  version: '4.2.0',
  description:
    'Read-only tools exposing AI Agentship approved public information, plus the callable Service-as-Software Readiness Audit Service App: get_service_app_readiness_audit (questions), score_service_app_readiness (compute-only scoring and blueprint prescription; stores nothing, sends nothing, books nothing), and get_service_app_install (how an agent connects and calls the audit).',
}

const INSTRUCTIONS =
  'This MCP server exposes read-only tools for AI Agentship public information and the Service-as-Software Readiness Audit Service App. Use tools/list to discover available tools, then tools/call to invoke them. Pricing (call get_pricing for full details): AI Agentship restructures your service firm for AI agents in 5 days. The 5-Day AI-Native Service Firm Sprint is $25,000 standard, $12,500 Founding Firm rate (50% off, first 10 firms, January 2027), paid $6,250 upfront and $6,250 on Day 5 after passing your historical test files. The Full AI-Native Firm starts at $50,000, and Agentship Intel & Builder Engine is $250/month via Whop with a free trial. Scoring tools are compute-only: they store nothing, send no email, submit no form and book no call. No authentication is required for read operations; a human still submits the audit or books a call on the destination page.'

function rpc(id: unknown, result: unknown, headersInit?: HeadersInit) {
  return NextResponse.json({ jsonrpc: '2.0', id, result }, { headers: headersInit })
}
function rpcError(id: unknown, code: number, message: string, headersInit?: HeadersInit) {
  return NextResponse.json({ jsonrpc: '2.0', id, error: { code, message } }, { headers: headersInit })
}

function rateLimitHeaders() {
  const now = Math.floor(Date.now() / 1000)
  return {
    'RateLimit-Limit': '120',
    'RateLimit-Remaining': '119',
    'RateLimit-Reset': String(now + 900),
    'Retry-After': '900',
  }
}

// Per-instance in-memory limiter: best effort across serverless instances.
const mcpBuckets = new Map<string, number[]>()
const MCP_WINDOW_MS = 15 * 60 * 1000
const MCP_LIMIT = 120
const CRAWL_LIMIT = 10
function overLimit(key: string, limit: number): boolean {
  const now = Date.now()
  const list = (mcpBuckets.get(key) ?? []).filter((t) => now - t < MCP_WINDOW_MS)
  if (list.length >= limit) {
    mcpBuckets.set(key, list)
    return true
  }
  list.push(now)
  mcpBuckets.set(key, list)
  return false
}

export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization')
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (overLimit(`mcp:${ip}`, MCP_LIMIT)) {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Rate limit exceeded. Try again later.' } },
      { status: 429, headers: rateLimitHeaders() },
    )
  }
  const headers: Record<string, string> = {
    ...rateLimitHeaders(),
    ...(auth ? {} : { 'WWW-Authenticate': `Bearer resource_metadata="${absoluteUrl('/.well-known/oauth-protected-resource')}"` }),
  }
  let body: { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> }
  try {
    body = await request.json()
  } catch {
    return rpcError(null, -32700, 'Parse error')
  }
  if (body.jsonrpc !== '2.0' || typeof body.method !== 'string') {
    return rpcError(body.id ?? null, -32600, 'Invalid request')
  }

  const executors = toolExecutors()

  if (body.method === 'initialize') {
    return rpc(body.id, {
      protocolVersion: '2025-03-26',
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
      instructions: INSTRUCTIONS,
    })
  }
  if (body.method === 'notifications/initialized' || body.method === 'initialized') {
    return new NextResponse(null, { status: 202, headers })
  }
  if (body.method === 'tools/list') {
    return rpc(body.id, {
      tools: [
        ...TOOL_DESCRIPTORS.map((tool) => ({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          annotations: tool.annotations,
        })),
        {
          name: 'audit_website',
          description: 'Free AI-agent readiness audit of any website: scores discovery, data quality and actionability (0-100) and returns the top fixes. Read-only; crawls public pages only.',
          inputSchema: {
            type: 'object',
            properties: {
              url: { type: 'string', maxLength: 300, description: 'Website URL to audit, for example acme.com.' },
            },
            required: ['url'],
            additionalProperties: false,
          },
          annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
        },
        {
          name: 'audit_ai_native_website',
          description: 'Free AI-Native Website Audit: inspects a target URL for agent-readability (llms.txt, agents.txt, MCP readiness, structured data) and returns a 0-100 readiness score with an action plan. Read-only.',
          inputSchema: {
            type: 'object',
            properties: { url: { type: 'string', maxLength: 300, description: 'Website URL to audit, for example acme.com.' } },
            required: ['url'],
            additionalProperties: false,
          },
          annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
        },
        {
          name: 'evaluate_service_readiness',
          description: 'Score a professional services firm for Service-as-Software readiness and return the prescription: first Service App, pricing options, studio track and recurring capacity estimate. Compute-only: stores nothing, sends nothing.',
          inputSchema: {
            type: 'object',
            properties: {
              firm_type: { type: 'string', maxLength: 120, description: 'Firm type.' },
              firm_size: { type: 'string', maxLength: 40, description: 'Team size.' },
              who_buys: { type: 'string', maxLength: 120, description: 'Who buys: enterprise teams running AI tools, SMBs, regulated organizations, or a mix.' },
              repeatable_deliverable: { type: 'string', maxLength: 120, description: 'The repeatable advisory deliverable.' },
              unbilled_quick_questions: { type: 'string', maxLength: 40, description: 'How often partners answer unbilled quick questions: Rarely, Weekly, Daily or Constantly.' },
              missing_docs_days: { type: 'string', maxLength: 40, description: 'Days stalled on missing client inputs.' },
              clients_use_ai: { type: 'string', maxLength: 120, description: 'Whether clients already use AI for first-pass reviews.' },
              partner_signoff_required: { type: 'string', maxLength: 120, description: 'Which outputs require partner sign-off.' },
              approval_channel: { type: 'string', maxLength: 40, description: 'Slack, Microsoft Teams, Telegram or Email.' },
            },
            additionalProperties: false,
          },
          annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
        },
        {
          name: 'list_lead_magnets',
          description: 'List the free SKILL.md playbooks and vertical teardowns in the lead magnet library, with slug, title, category and summary. Read-only.',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
        },
        {
          name: 'get_lead_magnet',
          description: 'Download one lead magnet as raw Markdown by its slug (from list_lead_magnets). Read-only.',
          inputSchema: {
            type: 'object',
            properties: { slug: { type: 'string', maxLength: 120, description: 'Lead magnet slug, e.g. contract-redline-guard.' } },
            required: ['slug'],
            additionalProperties: false,
          },
          annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
        },
        {
          name: 'plan_service_app_deployment',
          description: 'Generate a phased Service App deployment plan for a professional services firm, designed to run in the firm’s own infrastructure: Company Brain connectors over their systems, MCP tools, approval gates and a 30-day launch sequence. Compute-only: stores nothing, sends nothing.',
          inputSchema: {
            type: 'object',
            properties: {
              repeatable_deliverable: { type: 'string', maxLength: 120, description: 'The repeatable advisory deliverable, e.g. Contract review & redlining, Tax return prep & review, Due diligence data rooms, Compliance evidence & filings, Financial statement tie-outs, Proposal & RFP responses.' },
              approval_channel: { type: 'string', maxLength: 40, description: 'Where agents pause for human sign-off: Slack, Microsoft Teams, Telegram or Email.' },
              partner_signoff_required: { type: 'string', maxLength: 120, description: 'Which outputs require partner sign-off, e.g. All client deliverables, Financial statements & filings, Legal opinions & contracts.' },
              firm_systems: { type: 'array', items: { type: 'string', maxLength: 80 }, maxItems: 10, description: 'Where source documents live: Google Drive / SharePoint, Notion / Confluence, Slack / Microsoft Teams, CRM / ERP / Data Rooms.' },
              team_size: { type: 'string', maxLength: 40, description: 'Team size: 1–10, 11–50, 51–200 or 200+ people.' },
            },
            required: ['repeatable_deliverable'],
            additionalProperties: false,
          },
          annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
        },
      ],
    }, headers)
  }
  if (body.method === 'tools/call') {
    const params = body.params ?? {}
    const name = String(params.name ?? '')
    const args = (params.arguments ?? {}) as Record<string, unknown>
    if (name === 'plan_service_app_deployment') {
      const deliverable = String(args.repeatable_deliverable ?? '').trim() || 'Contract review & redlining'
      const channel = String(args.approval_channel ?? '').trim() || 'Slack'
      const signoff = String(args.partner_signoff_required ?? '').trim() || 'All client deliverables'
      const systems = Array.isArray(args.firm_systems) ? args.firm_systems.map(String).filter(Boolean) : ['Google Drive / SharePoint', 'Slack / Microsoft Teams']
      const team = String(args.team_size ?? '').trim() || '11–50 people'

      const toolMap: Record<string, string[]> = {
        'Contract review & redlining': ['review_contract_clause', 'redline_suggest', 'cite_precedent'],
        'Tax return prep & review': ['extract_return_fields', 'cross_check_figures', 'flag_positions'],
        'Due diligence data rooms': ['index_data_room', 'extract_key_terms', 'tie_out_figures'],
        'Compliance evidence & filings': ['map_obligation', 'check_evidence', 'prepare_filing'],
        'Financial statement tie-outs': ['parse_statements', 'reconcile_figures', 'cite_source_page'],
        'Proposal & RFP responses': ['extract_requirements', 'draft_section', 'check_compliance_matrix'],
        'Recurring advisory memos': ['draft_memo', 'cite_sources', 'route_for_approval'],
      }
      const tools = toolMap[deliverable] ?? ['review_document', 'cite_source', 'route_for_approval']
      const appName = deliverable.replace(/ & /g, ' ').replace(/[^a-zA-Z ]/g, '').trim() + ' Service App'

      const plan = {
        service_app: appName,
        model: {
          deliverable,
          team_size: team,
          brain_sources: systems,
          approval_gate: channel,
          signoff_required: signoff,
          deployment: 'Your infrastructure: your cloud, your accounts, your data. AI Agentship installs; you own.',
        },
        mcp_tools: tools,
        phases: [
          { week: 'Week 1', focus: 'Rules extraction', actions: [`Codify the rules behind ${deliverable.toLowerCase()}: inputs, exceptions, edge cases, house style.`, 'Build a golden eval set from five real completed matters.', 'Name the partner who signs off and the exact outputs that leave the firm.'] },
          { week: 'Week 2', focus: 'Company Brain + Service App MCP', actions: [`Connect ${systems.join(', ')} with zero migration.`, `Stand up the Service App MCP server with tools: ${tools.join(', ')}.`, 'Permission each source; keep client boundaries explicit.'] },
          { week: 'Week 3', focus: 'Approval gate + pricing meter', actions: [`Wire ${channel} Approve / Edit / Reject cards for: ${signoff.toLowerCase()}.`, 'Set the meter: price per call and the workspace tier that includes partner sign-off.', 'Add the audit trail on every call.'] },
          { week: 'Week 4', focus: 'First client agent + measure', actions: ['Onboard one client agent on the Service App.', 'Track calls, approvals, edits and recurring revenue.', 'Decide: next tool, next practice area, or retainer.'] },
        ],
        guardrails: [
          'A partner approves every release; an agent never approves its own action.',
          'Answers are scoped to approved precedents in the Company Brain.',
          'Every extracted field cites its source page.',
          'The first Service App is measured against five real examples before it expands.',
        ],
        you_own: ['The Company Brain content', 'The Service App code', 'The SKILL.md playbooks', 'The infrastructure and the client relationships'],
        next_step: 'Bring this plan to a scoping call: https://cal.com/rajivbhusalapp/ai-native-app-scope',
        note: 'Compute-only plan. Nothing was stored or sent. Estimates are planning ranges, not guarantees.',
      }
      return rpc(body.id, { content: [{ type: 'text', text: JSON.stringify(plan) }], structuredContent: plan, isError: false }, headers)
    }
    if (name === 'list_lead_magnets') {
      const catalog = LEAD_MAGNETS.map((magnet) => ({
        slug: magnet.slug,
        kind: magnet.kind,
        title: magnet.title,
        category: magnet.category,
        target_buyer: magnet.target_buyer,
        monetization_model: magnet.monetization_model,
        summary: magnet.summary,
        raw_markdown: absoluteUrl(`/api/skills/${magnet.slug}.md`),
      }))
      return rpc(body.id, { content: [{ type: 'text', text: JSON.stringify(catalog) }], structuredContent: { count: catalog.length, magnets: catalog }, isError: false }, headers)
    }
    if (name === 'get_lead_magnet') {
      const magnet = getLeadMagnet(String(args.slug ?? '').trim())
      if (!magnet) return rpc(body.id, { content: [{ type: 'text', text: 'Unknown slug. Call list_lead_magnets to see the available ones.' }], isError: true }, headers)
      return rpc(body.id, { content: [{ type: 'text', text: leadMagnetMarkdown(magnet) }], isError: false }, headers)
    }
    if (name === 'evaluate_service_readiness') {
      const audit = REVENUE_AUDITS[0]
      const estimate = readinessFor(audit, {
        firm_type: String(args.firm_type ?? ''),
        firm_size: String(args.firm_size ?? ''),
        who_buys: String(args.who_buys ?? ''),
        repeatable_deliverable: String(args.repeatable_deliverable ?? ''),
        unbilled_quick_questions: String(args.unbilled_quick_questions ?? ''),
        missing_docs_days: String(args.missing_docs_days ?? ''),
        clients_use_ai: String(args.clients_use_ai ?? ''),
        partner_signoff_required: String(args.partner_signoff_required ?? ''),
        approval_channel: String(args.approval_channel ?? ''),
      })
      const evaluation = {
        service: 'Service-as-Software Readiness Audit',
        internal_ops_score: estimate.internalOpsScore,
        external_legibility_score: estimate.externalLegibilityScore,
        overall_score: estimate.overallScore,
        severity: estimate.severity,
        first_service_app: estimate.firstApp,
        pricing_options: estimate.pricingOptions,
        studio_track: estimate.studioTrack,
        recurring_capacity_usd_per_year: estimate.trappedPartnerCapacityDollars,
        prescribed_deployment: estimate.prescribedFirstDeployment,
        approval_channel: estimate.approvalChannel,
        note: 'Compute-only. Nothing stored or sent. Estimates are planning ranges, not guarantees.',
      }
      return rpc(body.id, { content: [{ type: 'text', text: JSON.stringify(evaluation) }], structuredContent: evaluation, isError: false }, headers)
    }
    if (name === 'audit_website' || name === 'audit_ai_native_website') {
      if (overLimit(`crawl:${ip}`, CRAWL_LIMIT)) {
        return rpc(body.id, { content: [{ type: 'text', text: 'Crawl rate limit reached (10 per 15 minutes). Try again later.' }], isError: true }, headers)
      }
      const raw = String(args.url ?? '').trim()
      if (!raw) return rpcError(body.id, -32602, 'url is required')
      const target = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
      try {
        const crawl = await crawlSite(target)
        const checks = runChecks(crawl)
        const summary = {
          url: crawl.crawledFrom,
          score: totalScore(checks),
          categories: {
            discovery: categoryScore(checks, 'discovery'),
            'data-quality': categoryScore(checks, 'data-quality'),
            actionability: categoryScore(checks, 'actionability'),
          },
          pages_crawled: crawl.pages.length,
          top_fixes: buildFixList(checks).slice(0, 5),
          note: 'Free audit from AI Agentship MCP. The score does not predict AI citations, rankings, traffic, leads or revenue.',
        }
        return rpc(body.id, { content: [{ type: 'text', text: JSON.stringify(summary) }], structuredContent: summary, isError: false }, headers)
      } catch (error) {
        return rpc(body.id, { content: [{ type: 'text', text: error instanceof Error ? error.message : 'Audit failed.' }], isError: true }, headers)
      }
    }
    const executor = executors[name]
    if (!executor) return rpcError(body.id, -32602, `Unknown tool: ${name}`)
    try {
      const result = await executor(args)
      return rpc(body.id, {
        content: result.content,
        structuredContent: result.structuredContent,
        isError: result.isError ?? false,
      }, headers)
    } catch (error) {
      return rpc(body.id, {
        content: [{ type: 'text', text: error instanceof Error ? error.message : 'Tool execution failed.' }],
        isError: true,
      }, headers)
    }
  }
  return rpcError(body.id, -32601, `Method not found: ${body.method}`)
}

export async function GET() {
  // MCP Streamable HTTP: this server does not offer an SSE stream on GET, so per
  // the spec it must answer 405 Method Not Allowed. Returning 200 JSON here made
  // MCP clients (Claude Code, opencode, ora) reconnect in a tight loop and burn
  // Fluid Active CPU.
  return NextResponse.json({
    ...SERVER_INFO,
    protocol: 'mcp',
    transport: 'streamable-http',
    usage: 'POST JSON-RPC 2.0: initialize, tools/list, tools/call. Read-only public information; no authentication required.',
    instructions: INSTRUCTIONS,
    tools: TOOL_DESCRIPTORS.map((tool) => tool.name),
    boundaries:
      'Tools inspect public data only. They do not complete purchases, send messages, submit forms, or book appointments.',
    error: 'GET is not supported: no SSE stream is offered on this endpoint. Use POST with JSON-RPC 2.0.',
  }, {
    status: 405,
    headers: {
      Allow: 'POST',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      ...rateLimitHeaders(),
    },
  })
}
