// Service App MCP endpoint template.
// Copy this folder into the firm's Next.js project and replace the tools.
import { NextRequest, NextResponse } from 'next/server'
import { SERVICE_TOOLS, toolByName } from '@/lib/service-app/tools'
import { requestPartnerApproval } from '@/lib/service-app/approval'
import { readCaller, recordCall } from '@/lib/service-app/meter'
import { openTask, transition } from '@/lib/service-app/tasks'

export const runtime = 'nodejs'
export const maxDuration = 60

const SERVER_INFO = {
  name: 'com.example/service-app',
  version: '1.0.0',
  description: 'A task completion server: one firm\'s expertise, completed as delegated tasks for AI agents.',
}

const INSTRUCTIONS =
  'This is a task completion server. Each tool call is a delegated task: you send the work, it returns completed work, an approval request, or a failure with a task id. Use tools/list to see the services, and get_task_status to follow a task. Results that leave the firm require partner sign-off.'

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

  if (body.method === 'initialize') {
    return rpc(body.id, {
      protocolVersion: '2025-03-26',
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
      instructions: INSTRUCTIONS,
    })
  }
  if (body.method === 'notifications/initialized' || body.method === 'initialized') {
    return new NextResponse(null, { status: 202 })
  }
  if (body.method === 'tools/list') {
    return rpc(body.id, {
      tools: SERVICE_TOOLS.map((tool) => ({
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
    const tool = toolByName(name)
    if (!tool) return rpcError(body.id, -32602, `Unknown tool: ${name}`)

    const caller = readCaller(request)
    const usage = recordCall(caller, 1)
    const task = openTask({
      tool: tool.name,
      caller,
      sources: Array.isArray(args.sources) ? (args.sources as unknown[]).map(String) : [],
    })

    try {
      const result = await tool.execute(args)
      if (tool.requiresApproval) {
        transition(task.id, 'needs_approval')
        const approval = await requestPartnerApproval({
          tool: tool.name,
          summary: result.content.slice(0, 240),
          channel: process.env.SERVICE_APP_APPROVAL_CHANNEL || 'Slack',
        })
        if (approval.decision === 'reject') {
          transition(task.id, 'rejected')
          return rpc(body.id, {
            content: [{ type: 'text', text: 'Rejected by partner. Nothing was released.' }],
            isError: true,
            _meta: { task: { id: task.id, state: 'rejected' } },
          })
        }
      }
      transition(task.id, 'completed')
      return rpc(body.id, {
        content: [{ type: 'text', text: result.content }],
        structuredContent: result.structured,
        isError: false,
        _meta: { usage, task: { id: task.id, state: 'completed' } },
      })
    } catch (error) {
      transition(task.id, 'failed')
      return rpc(body.id, {
        content: [{ type: 'text', text: error instanceof Error ? error.message : 'Tool execution failed.' }],
        isError: true,
        _meta: { task: { id: task.id, state: 'failed' } },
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
    tools: SERVICE_TOOLS.map((tool) => tool.name),
  })
}
