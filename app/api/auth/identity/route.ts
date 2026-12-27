import { absoluteUrl } from '@/lib/site-discovery'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { identity_type, assertion } = body
    if (!identity_type) {
      return new Response(JSON.stringify({ error: 'missing_identity_type' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
    }
    return new Response(JSON.stringify({ ok: true, identity_type, anonymous: identity_type === 'anonymous', asserted: Boolean(assertion) }), { status: 200, headers: { 'Content-Type': 'application/json' } })
  } catch {
    return new Response(JSON.stringify({ error: 'invalid_request' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
}
export async function GET() {
  return new Response(JSON.stringify({ supported: ['anonymous', 'identity_assertion', 'service_auth'], endpoint: absoluteUrl('/auth/identity') }), { status: 200, headers: { 'Content-Type': 'application/json' } })
}
