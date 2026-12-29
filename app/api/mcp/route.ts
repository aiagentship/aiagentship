import { NextRequest, NextResponse } from 'next/server'
import { toolExecutors, TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'
import { absoluteUrl } from '@/lib/site-discovery'
import { crawlSite } from '@/lib/audit/crawler'
import { runChecks, categoryScore, totalScore, buildFixList } from '@/lib/audit/engine'

export const runtime = 'nodejs'
export const maxDuration = 30

// Minimal MCP streamable-HTTP endpoint (JSON-RPC 2.0 over POST).
// Read-only tools: company overview, services, pricing, FAQ, contact,
// audit availability, three-pillar definitions, workflows, Agent Factory
// use cases, and AI Departments.

const SERVER_INFO = {
  name: 'ai-agentship',
  version: '4.1.0',
  description:
    'Read-only tools exposing AI Agentship approved public information, plus the callable Service-as-Software Readiness Audit Service App: get_service_app_readiness_audit (questions), score_service_app_readiness (compute-only scoring and blueprint prescription; stores nothing, sends nothing, books nothing), and get_service_app_install (how an agent connects and calls the audit).',
}

const INSTRUCTIONS =
  'This MCP server exposes read-only tools for AI Agentship public information and the Service-as-Software Readiness Audit Service App. Use tools/list to discover available tools, then tools/call to invoke them. Scoring tools are compute-only: they store nothing, send no email, submit no form and book no call. No authentication is required for read operations; a human still submits the audit or books a call on the destination page.'

function rpc(id: unknown, result: unknown, headersInit?: HeadersInit) {
  return NextResponse.json({ jsonrpc: '2.0', id, result }, { headers: headersInit })
}
function rpcError(id: unknown, code: number, message: string, headersInit?: HeadersInit) {
  return NextResponse.json({ jsonrpc: '2.0', id, error: { code, message } }, { headers: headersInit })
}

function rateLimitHeaders() {
  const now = Math.floor(Date.now() / 1000)
  return {
    'RateLimit-Limit': '600',
    'RateLimit-Remaining': '599',
    'RateLimit-Reset': String(now + 60),
    'Retry-After': '60',
  }
}

export async function POST(request: NextRequest) {
  const auth = request.headers.get('authorization')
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
      ],
    }, headers)
  }
  if (body.method === 'tools/call') {
    const params = body.params ?? {}
    const name = String(params.name ?? '')
    const args = (params.arguments ?? {}) as Record<string, unknown>
    if (name === 'audit_website') {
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
  return NextResponse.json({
    ...SERVER_INFO,
    protocol: 'mcp',
    transport: 'streamable-http',
    usage: 'POST JSON-RPC 2.0: initialize, tools/list, tools/call. Read-only public information; no authentication required.',
    instructions: INSTRUCTIONS,
    tools: TOOL_DESCRIPTORS.map((tool) => tool.name),
    boundaries:
      'Tools inspect public data only. They do not complete purchases, send messages, submit forms, or book appointments.',
  }, { headers: rateLimitHeaders() })
}
