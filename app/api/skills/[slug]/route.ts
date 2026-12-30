// Raw Markdown for every lead magnet, so agents and curl can fetch it cleanly:
// GET /api/skills/<slug>.md  (the .md suffix is optional)
import { getLeadMagnet, leadMagnetMarkdown, LEAD_MAGNETS } from '@/lib/lead-magnets'

export function generateStaticParams() {
  return LEAD_MAGNETS.flatMap((magnet) => [{ slug: magnet.slug }, { slug: magnet.slug + '.md' }])
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug: rawSlug } = await params
  const slug = String(rawSlug || '').replace(/\.md$/, '')
  const magnet = getLeadMagnet(slug)
  if (!magnet) {
    return new Response('# Not found\n\nNo lead magnet at this path. See https://www.aiagentship.com/skills for the full library.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    })
  }
  return new Response(leadMagnetMarkdown(magnet), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}