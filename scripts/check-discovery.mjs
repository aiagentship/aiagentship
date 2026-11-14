import assert from 'node:assert/strict'
const args = process.argv.slice(2)
const base = new URL(args[args.indexOf('--base-url') + 1] || 'https://www.aiagentship.com')
if (!['http:', 'https:'].includes(base.protocol)) throw new Error('Use an HTTP(S) base URL.')
const get = async (path, headers = {}) => { const response = await fetch(new URL(path, base), { headers }); assert.equal(response.status, 200, path); return response }
const decode = value => value.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')

const sitemap = await (await get('/sitemap.xml')).text()
assert.ok(!sitemap.includes('#'), 'Sitemap must not include fragment URLs.')

const index = await (await get('/ai-index.json')).json()
const schema = await (await get('/schema.json')).json()
assert.ok(schema['@graph'].some(item => item['@type'] === 'FAQPage'), 'FAQPage schema')
assert.ok(schema['@graph'].some(item => item['@type'] === 'Organization'), 'Organization schema')
assert.ok(schema['@graph'].some(item => item['@type'] === 'Service'), 'Service schema')

for (const page of index.pages) {
  const html = await (await get(page.path, { Accept: 'text/html' })).text()
  assert.equal(decode(html.match(/<title>(.*?)<\/title>/s)?.[1] || ''), page.title, page.path + ' title')
  assert.ok(html.includes('rel="canonical"'), page.path + ' canonical')
  assert.ok(sitemap.includes(page.url), page.path + ' sitemap entry')
  const markdown = await get(page.path, { Accept: 'text/markdown' })
  assert.ok(markdown.headers.get('content-type')?.includes('text/markdown'), page.path + ' markdown type')
  assert.ok((await markdown.text()).length > 200, page.path + ' markdown length')
}

for (const path of ['/agents.txt', '/Agents.txt', '/llms.txt', '/llms-full.txt', '/docs.json', '/index.md', '/robots.txt', '/company.md', '/services.md', '/pricing.md', '/faq.md', '/security.md', '/contact.md']) await get(path)

const robots = await (await get('/robots.txt')).text()
for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'PerplexityBot']) assert.ok(robots.includes(agent), 'robots.txt allows ' + agent)

const manifest = await (await get('/.well-known/mcp.json')).json()
assert.ok(manifest.remoteHttpMcpServer && manifest.remoteHttpMcpServer.url, 'remote MCP server declared')
for (const tool of ['get_company_overview', 'get_services', 'get_pricing', 'get_faq_answer', 'get_contact_options', 'check_audit_availability']) {
  assert.ok(manifest.tools.some(t => t.name === tool), 'MCP tool ' + tool)
}
for (const tool of ['get_company_overview', 'get_service_details', 'get_pricing', 'get_faq_answer', 'start_audit_request']) {
  assert.ok(manifest.webmcpTools.some(t => t.name === tool), 'WebMCP tool ' + tool)
}
assert.equal(new Set(manifest.tools.map(tool => tool.name)).size, manifest.tools.length, 'unique tool names')
assert.ok(manifest.tools.every(tool => tool.annotations.readOnlyHint === true), 'MCP tools read-only')

const mcpList = await (await get('/api/mcp')).json()
assert.ok(mcpList.tools.includes('get_company_overview'), 'MCP endpoint lists tools')

const full = await (await get('/llms-full.txt')).text()
assert.ok(full.includes('$2,500 one time') || full.includes('From $2,500'), 'llms-full mentions org build price')
assert.ok(full.includes('Agent-Ready Website Audit'), 'llms-full mentions audit')
assert.ok(full.includes('No false guarantees') || full.includes('do not guarantee') || full.includes('No claim of'), 'llms-full carries claims discipline')
assert.ok(!full.includes('Research Intelligence Starter'), 'old offer language absent')

const auditPage = await (await get('/audit', { Accept: 'text/html' })).text()
assert.ok(auditPage.includes('AI-Readiness') || auditPage.includes('AI-readiness'), 'audit page present')

console.log(`Discovery audit passed: ${index.pages.length} canonical pages, ${manifest.tools.length} MCP tools, ${manifest.webmcpTools.length} WebMCP tools, schema, Markdown layer, crawler policy, and current offers.`)
