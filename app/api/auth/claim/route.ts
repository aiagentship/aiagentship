import { absoluteUrl } from '@/lib/site-discovery'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { claim_type, assertion } = body
    if (!claim_type) {
      return new Response(JSON.stringify({ error: 'missing_claim_type' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
    }
    return new Response(JSON.stringify({ ok: true, claim_type, claimed: true, endpoint: absoluteUrl('/auth/claim') }), { status: 200, headers: { 'Content-Type': 'application/json' } })
  } catch {
    return new Response(JSON.stringify({ error: 'invalid_request' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
}
export async function GET() {
  return new Response(JSON.stringify({ supported: ['identity_assertion', 'service_auth'], endpoint: absoluteUrl('/auth/claim') }), { status: 200, headers: { 'Content-Type': 'application/json' } })
}
