import { absoluteUrl } from '@/lib/site-discovery'
function rateLimitHeaders() {
  const now = Math.floor(Date.now() / 1000)
  return {
    'RateLimit-Limit': '600',
    'RateLimit-Remaining': '599',
    'RateLimit-Reset': String(now + 60),
    'Retry-After': '60',
  }
}
export async function POST(req: Request) {
  const auth = req.headers.get('authorization')
  if (!auth) {
    return new Response(JSON.stringify({ error: 'missing_credentials' }), {
      status: 401,
      headers: {
        'Content-Type': 'application/json',
        'WWW-Authenticate': `Bearer resource_metadata="${absoluteUrl('/.well-known/oauth-protected-resource')}"`,
        ...rateLimitHeaders(),
      },
    })
  }
  return new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 400, headers: { 'Content-Type': 'application/json', ...rateLimitHeaders() } })
}
export async function GET() {
  return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
    status: 405,
    headers: {
      'Content-Type': 'application/json',
      'Allow': 'POST',
      'WWW-Authenticate': `Bearer resource_metadata="${absoluteUrl('/.well-known/oauth-protected-resource')}"`,
      ...rateLimitHeaders(),
    },
  })
}
