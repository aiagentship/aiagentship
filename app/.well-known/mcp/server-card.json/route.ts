export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const origin = new URL(request.url).origin
  return Response.json({ serverInfo: { name: 'AI Agentship public discovery', version: '1.0.0' }, description: "Public discovery metadata for AI Agentship's Intelligent Systems for dashboards, research, reporting, and decision support.", transport: { type: 'streamable-http', endpoint: `${origin}/`, authentication: 'none' }, capabilities: { tools: false, resources: false, prompts: false } }, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
