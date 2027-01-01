import { NextRequest, NextResponse } from 'next/server'
import { absoluteUrl } from '@/lib/site-discovery'
import { articleMarkdown, guidesIndexMarkdown, llmsFull, aiIndex, markdownForPath } from '@/lib/site-discovery'

export const runtime = 'nodejs'
export const maxDuration = 30

const SERVER_INFO = {
  name: 'com.aiagentship/docs-mcp',
  version: '1.0.0',
  description: 'Documentation MCP server for AI Agentship: search and read guides, articles, and reference content.',
}

const INSTRUCTIONS =
  'This MCP server exposes documentation content for AI Agentship. Use docs_list to browse all available documentation pages, docs_search to find content by keyword, and docs_get to read the full markdown content of a specific page by URL path. All tools are read-only and do not modify data.'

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

  if (body.method === 'initialize') {
    return rpc(body.id, {
      protocolVersion: '2025-03-26',
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
      instructions: INSTRUCTIONS,
    }, headers)
  }
  if (body.method === 'notifications/initialized' || body.method === 'initialized') {
    return new NextResponse(null, { status: 202, headers })
  }
  if (body.method === 'tools/list') {
    const DOCS_TOOLS = [
      {
        name: 'docs_search',
        description: 'Search AI Agentship documentation and guides by keyword. Returns matching doc titles, descriptions, and URLs.',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', maxLength: 160, description: 'Keywords to search for in documentation titles and descriptions.' },
          },
          required: ['query'],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
      },
      {
        name: 'docs_get',
        description: 'Read the full markdown content of a documentation page or guide by URL path.',
        inputSchema: {
          type: 'object',
          properties: {
            path: { type: 'string', maxLength: 200, description: 'The doc path, e.g. /guides/llms-txt or /what-we-ship/company-brain.' },
          },
          required: ['path'],
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
      },
      {
        name: 'docs_list',
        description: 'List all available documentation pages, guides, and reference content with titles and URLs.',
        inputSchema: {
          type: 'object',
          properties: {},
          additionalProperties: false,
        },
        annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
      },
    ]
    return rpc(body.id, {
      tools: DOCS_TOOLS.map((tool) => ({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        annotations: tool.annotations,
      })),
    }, headers)
  }
  if (body.method === 'tools/call') {
    const params = body.params ?? {}
    const name = String(params.name ?? '')
    const args = (params.arguments ?? {}) as Record<string, unknown>
    try {
      let result: { content: string; structuredContent?: Record<string, unknown> }
      if (name === 'docs_search') {
        const query = String(args.query ?? '').toLowerCase()
        const index = aiIndex()
        const matches = index.pages.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.path.toLowerCase().includes(query),
        )
        result = {
          content: JSON.stringify(
            matches.map((m) => ({ title: m.title, description: m.description, url: m.url, path: m.path })),
            null,
            2,
          ),
          structuredContent: { matches: matches.length, results: matches },
        }
      } else if (name === 'docs_get') {
        const path = String(args.path ?? '')
        const content = markdownForPath(path)
        if (!content) {
          return rpcError(body?.id ?? null, -32602, `No documentation found at path: ${path}`)
        }
        result = {
          content,
          structuredContent: { path, content },
        }
      } else if (name === 'docs_list') {
        const index = aiIndex()
        result = {
          content: JSON.stringify(
            index.pages.map((p) => ({ title: p.title, description: p.description, url: p.url, path: p.path })),
            null,
            2,
          ),
          structuredContent: { count: index.pages.length, pages: index.pages },
        }
      } else {
        return rpcError(body?.id ?? null, -32602, `Unknown tool: ${name}`)
      }
      return rpc(body?.id ?? null, {
        content: [{ type: 'text', text: result.content }],
        structuredContent: result.structuredContent,
        isError: false,
      }, headers)
    } catch (error) {
      return rpc(body?.id ?? null, {
        content: [{ type: 'text', text: error instanceof Error ? error.message : 'Tool execution failed.' }],
        isError: true,
      }, headers)
    }
  }
  return rpcError(body?.id ?? null, -32601, `Method not found: ${body?.method ?? ''}`)
}

export async function GET() {
  // MCP Streamable HTTP: no SSE stream on GET, so answer 405 Method Not Allowed
  // per spec (returning 200 JSON makes MCP clients reconnect in a tight loop).
  return NextResponse.json({
    ...SERVER_INFO,
    protocol: 'mcp',
    transport: 'streamable-http',
    usage: 'POST JSON-RPC 2.0: initialize, tools/list, tools/call. Read-only documentation content; no authentication required.',
    instructions: INSTRUCTIONS,
    tools: ['docs_search', 'docs_get', 'docs_list'],
    boundaries: 'Tools inspect public documentation content only. They do not complete purchases, send messages, submit forms, or book appointments.',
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
