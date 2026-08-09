export const dynamic = 'force-static'

export function GET() {
  const body = `# AI Agentship authentication\n\nAI Agentship currently exposes a public marketing site and does not expose a protected API or agent registration endpoint.\n\n## Contact\n\nTo discuss an agent integration or organization-level Knowledge System, visit https://aiagentship.com/#contact.\n\n## DNS-AID guidance\n\nDNS-AID records require control of the production DNS zone and DNSSEC signing. Before publishing, add the provider-recommended SVCB/HTTPS records under _index._agents.aiagentship.com or _a2a._agents.aiagentship.com, pointing to the production discovery endpoint. Verify the records with a DNSSEC-validating resolver; this application does not fabricate or publish DNS records.\n`
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
