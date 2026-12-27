import { absoluteUrl } from '@/lib/site-discovery'
export function GET() {
  return Response.json(
    {
      keys: [
        {
          kty: 'OKP',
          crv: 'Ed25519',
          kid: 'aiagentship-web-bot-auth-1',
          nbf: 1798268666,
          exp: 1830534266,
          x: 'placeholder-ed25519-public-key-base64url-replace-with-real-key',
        },
      ],
    },
    { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' } },
  )
}
