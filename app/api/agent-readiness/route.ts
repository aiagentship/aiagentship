import { NextResponse } from 'next/server'

const headers = { 'Cache-Control': 'public, max-age=300', 'RateLimit-Limit': '60', 'RateLimit-Remaining': '59', 'RateLimit-Reset': '300' }

export function GET() {
  return NextResponse.json({ name: 'AI Agentship', ready: true, description: 'Governed Knowledge Systems that train AI agents on how organizations operate.', resources: { agents: 'https://aiagentship.com/agents.txt', llms: 'https://aiagentship.com/llms.txt', developerPortal: 'https://aiagentship.com/developers', agentCard: 'https://aiagentship.com/.well-known/agent-card.json', apiCatalog: 'https://aiagentship.com/.well-known/api-catalog', openapi: 'https://aiagentship.com/openapi.json', auth: 'https://aiagentship.com/auth.md' }, capabilities: ['agent-training', 'knowledge-systems', 'agentops-governance', 'tool-governance', 'multi-team-implementation'] }, { headers })
}

export function OPTIONS() { return new NextResponse(null, { status: 204, headers: { ...headers, Allow: 'GET, OPTIONS' } }) }

export function POST() { return NextResponse.json({ code: 'METHOD_NOT_ALLOWED', message: 'This resource only supports GET.', hint: 'Send a GET request to /api/agent-readiness.', documentation: 'https://aiagentship.com/developers' }, { status: 405, headers: { ...headers, Allow: 'GET, OPTIONS', 'Content-Type': 'application/problem+json' } }) }
