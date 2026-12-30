import { NextResponse } from 'next/server'

// OpenAPI description of the public HTTP surface. The MCP servers speak
// JSON-RPC 2.0; this documents the endpoints agents and developers can call.
export function GET() {
  return NextResponse.json({
    openapi: '3.1.0',
    info: {
      title: 'AI Agentship API',
      version: '1.0.0',
      summary: 'Public endpoints of AI Agentship: MCP service software, audits, blueprints and skills.',
      description:
        'AI Agentship is a Forward-Deployed AI Application Development Studio. The MCP endpoints expose read-only tools, the Service-as-Software Readiness Audit, the website agent audit and the lead magnet library. Audits are compute-only: they store nothing and send no email.',
      contact: { name: 'AI Agentship', email: 'chat@aiagentship.com', url: 'https://www.aiagentship.com' },
    },
    servers: [{ url: 'https://www.aiagentship.com', description: 'Production' }],
    paths: {
      '/api/mcp': {
        get: { operationId: 'mcpInfo', summary: 'Describe the MCP server', responses: { '200': { description: 'Server name, transport, tool names and instructions.' } } },
        post: {
          operationId: 'mcpJsonRpc',
          summary: 'MCP JSON-RPC 2.0 (streamable HTTP)',
          description: 'Methods: initialize, tools/list, tools/call. Tools include read tools, audit_website, audit_ai_native_website, evaluate_service_readiness, list_lead_magnets, get_lead_magnet and plan_service_app_deployment. Rate limited per IP.',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/JsonRpcRequest' } } } },
          responses: { '200': { description: 'JSON-RPC response.' }, '429': { description: 'Rate limit exceeded.' } },
        },
      },
      '/api/docs-mcp': {
        post: {
          operationId: 'docsMcpJsonRpc',
          summary: 'Documentation MCP JSON-RPC',
          description: 'Methods: initialize, tools/list, tools/call. Tools: docs_search, docs_get, docs_list.',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/JsonRpcRequest' } } } },
          responses: { '200': { description: 'JSON-RPC response.' } },
        },
      },
      '/api/audit': {
        post: {
          operationId: 'submitAudit',
          summary: 'Submit an audit (diagnostic) or run a website crawl',
          description: 'With audit_type: submits a completed diagnostic. With url only: crawls the site and returns the AI-native website score. Submissions send a blueprint email; the website crawl does not.',
          requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { audit_type: { type: 'string' }, url: { type: 'string' }, email: { type: 'string' }, company_name: { type: 'string' } } } } } },
          responses: { '200': { description: 'Accepted or scored.' }, '400': { description: 'Invalid request.' }, '429': { description: 'Rate limit exceeded.' } },
        },
      },
      '/api/diagnostics-pdf': {
        post: {
          operationId: 'renderBlueprintPdf',
          summary: 'Render the Service-as-Software Blueprint PDF',
          description: 'Returns an A4 PDF for a completed audit model. Used by the email workflow.',
          requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { model: { type: 'object' } }, required: ['model'] } } } },
          responses: { '200': { description: 'PDF bytes.', content: { 'application/pdf': {} } }, '400': { description: 'Invalid model.' } },
        },
      },
      '/api/skills/{slug}': {
        get: {
          operationId: 'getLeadMagnet',
          summary: 'Raw Markdown for a lead magnet (the .md suffix is optional)',
          parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' }, description: 'Lead magnet slug, for example contract-redline-guard.md' }],
          responses: { '200': { description: 'Markdown.', content: { 'text/markdown': {} } }, '404': { description: 'Unknown slug.' } },
        },
      },
      '/api/blueprint': {
        get: {
          operationId: 'downloadBlueprint',
          summary: 'Stream a privately stored blueprint PDF',
          parameters: [{ name: 'path', in: 'query', required: true, schema: { type: 'string' }, description: 'Blob pathname from the blueprint email.' }],
          responses: { '200': { description: 'PDF bytes.', content: { 'application/pdf': {} } }, '404': { description: 'Not found.' } },
        },
      },
      '/ask': {
        get: {
          operationId: 'ask',
          summary: 'Answer a question from this site',
          parameters: [{ name: 'query', in: 'query', required: true, schema: { type: 'string' } }],
          responses: { '200': { description: 'Answer with cited passages.' } },
        },
      },
      '/llms.txt': { get: { operationId: 'llmsTxt', summary: 'Machine-readable site index', responses: { '200': { description: 'Markdown.', content: { 'text/plain': {} } } } } },
      '/agents.txt': { get: { operationId: 'agentsTxt', summary: 'Agent access guide', responses: { '200': { description: 'Markdown.', content: { 'text/plain': {} } } } } },
    },
    components: {
      schemas: {
        JsonRpcRequest: {
          type: 'object',
          required: ['jsonrpc', 'method'],
          properties: {
            jsonrpc: { const: '2.0' },
            id: { oneOf: [{ type: 'string' }, { type: 'number' }, { type: 'null' }] },
            method: { type: 'string', examples: ['initialize', 'tools/list', 'tools/call'] },
            params: { type: 'object' },
          },
        },
      },
    },
  })
}