import { absoluteUrl } from '@/lib/site-discovery'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { event_type } = body
    if (!event_type) {
      return new Response(JSON.stringify({ error: 'missing_event_type' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
    }
    return new Response(JSON.stringify({ ok: true, event_type, received: true, endpoint: absoluteUrl('/auth/events') }), { status: 200, headers: { 'Content-Type': 'application/json' } })
  } catch {
    return new Response(JSON.stringify({ error: 'invalid_request' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
}
export async function GET() {
  return new Response(JSON.stringify({ supported: ['token_issued', 'token_revoked', 'auth_failure'], endpoint: absoluteUrl('/auth/events') }), { status: 200, headers: { 'Content-Type': 'application/json' } })
}
