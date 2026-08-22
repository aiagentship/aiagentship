import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({ openapi: '3.1.0', info: { title: 'AI Agentship API', version: '1.0.0', description: 'Public discovery and contact API for AI Agentship.' }, servers: [{ url: 'https://aiagentship.com' }], paths: { '/api/agent-readiness': { get: { operationId: 'getAgentReadiness', summary: 'Get agent readiness resources', description: 'Returns machine-readable links for AI Agentship discovery, documentation, and integration resources.', responses: { '200': { description: 'Agent readiness resources', content: { 'application/json': { schema: { type: 'object', properties: { name: { type: 'string' }, resources: { type: 'array', items: { type: 'string', format: 'uri' } } }, required: ['name', 'resources'] } } } } } } } } }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
