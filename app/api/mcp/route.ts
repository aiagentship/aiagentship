import { NextRequest, NextResponse } from 'next/server'
import { toolExecutors, TOOL_DESCRIPTORS } from '@/lib/webmcp-tools'

export const runtime = 'nodejs'
export const maxDuration = 30

// Minimal MCP streamable-HTTP endpoint (JSON-RPC 2.0 over POST).
// Read-only tools: company overview, services, pricing, FAQ, contact,
// audit availability, three-pillar definitions, workflows, Agent Factory
// use cases, and AI Departments.

const SERVER_INFO = {
  name: 'ai-agentship',
  version: '4.0.0',
  description: 'Read-only tools exposing AI Agentship approved public information.',
}

function rpc(id: unknown, result: unknown) {
  return NextResponse.json({ jsonrpc: '2.0', id, result })
}
function rpcError(id: unknown, code: number, message: string) {
  return NextResponse.json({ jsonrpc: '2.0', id, error: { code, message } })
}

export async function POST(request: NextRequest) {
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
    })
  }
  if (body.method === 'notifications/initialized' || body.method === 'initialized') {
    return new NextResponse(null, { status: 202 })
  }
  if (body.method === 'tools/list') {
    return rpc(body.id, {
      tools: TOOL_DESCRIPTORS.map((tool) => ({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        annotations: tool.annotations,
      })),
    })
  }
  if (body.method === 'tools/call') {
    const params = body.params ?? {}
    const name = String(params.name ?? '')
    const args = (params.arguments ?? {}) as Record<string, unknown>
    const executor = executors[name]
    if (!executor) return rpcError(body.id, -32602, `Unknown tool: ${name}`)
    try {
      const result = await executor(args)
      return rpc(body.id, {
        content: result.content,
        structuredContent: result.structuredContent,
        isError: result.isError ?? false,
      })
    } catch (error) {
      return rpc(body.id, {
        content: [{ type: 'text', text: error instanceof Error ? error.message : 'Tool execution failed.' }],
        isError: true,
      })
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
    tools: TOOL_DESCRIPTORS.map((tool) => tool.name),
    boundaries:
      'Tools inspect public data only. They do not complete purchases, send messages, submit forms, or book appointments.',
  })
}
