import { NextResponse } from 'next/server'

const problemSchema = {
  type: 'object',
  required: ['code', 'message', 'hint'],
  properties: {
    code: { type: 'string', example: 'NOT_FOUND' },
    message: { type: 'string' },
    hint: { type: 'string' },
    requestId: { type: 'string' },
  },
}

export function GET() {
  const document = {
    openapi: '3.1.0',
    info: {
      title: 'AI Agentship API',
      version: '1.0.0',
      description: 'Public discovery API for AI Agentship. This is version 1; breaking changes use a new /v2/ path. Deprecations announce Deprecation and Sunset headers.',
    },
    servers: [{ url: 'https://aiagentship.com/v1', description: 'Stable API v1' }],
    paths: {
      '/api/agent-readiness': {
        get: {
          operationId: 'getAgentReadinessV1',
          summary: 'Get agent readiness resources',
          description: 'Returns machine-readable links for AI Agentship discovery, documentation, and integrations.',
          responses: {
            '200': {
              description: 'Agent readiness resources',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    required: ['name', 'ready', 'resources', 'capabilities'],
                    properties: {
                      name: { type: 'string' },
                      ready: { type: 'boolean' },
                      description: { type: 'string' },
                      resources: { type: 'object', additionalProperties: { type: 'string', format: 'uri' } },
                      capabilities: { type: 'array', items: { type: 'string' } },
                    },
                  },
                },
              },
            },
            '404': { description: 'Resource not found', content: { 'application/problem+json': { schema: { $ref: '#/components/schemas/Problem' } } } },
            '429': { description: 'Rate limit exceeded', headers: { 'Retry-After': { schema: { type: 'integer' } }, 'RateLimit-Limit': { schema: { type: 'integer' } }, 'RateLimit-Remaining': { schema: { type: 'integer' } }, 'RateLimit-Reset': { schema: { type: 'integer' } } }, content: { 'application/problem+json': { schema: { $ref: '#/components/schemas/Problem' } } } },
            '500': { description: 'Unexpected server error', content: { 'application/problem+json': { schema: { $ref: '#/components/schemas/Problem' } } } },
          },
        },
      },
    },
    components: { schemas: { Problem: problemSchema } },
    'x-versioning': { strategy: 'url', current: 'v1', policy: 'Breaking changes use a new version path; deprecations use Deprecation and Sunset headers.' },
    'x-cli': { status: 'not-yet-published', guidance: 'Use the documented HTTP resources until the official AI Agentship CLI is published.' },
  }

  return NextResponse.json(document, { headers: { 'Cache-Control': 'public, max-age=3600', 'RateLimit-Limit': '60', 'RateLimit-Remaining': '59', 'RateLimit-Reset': '3600' } })
}
