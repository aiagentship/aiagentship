import { headers } from 'next/headers'
import { absoluteUrl } from '@/lib/site-discovery'

export default async function NotFound() {
  const headersList = await headers()
  const accept = headersList.get('accept') || ''
  const wantsMarkdown = accept.includes('text/markdown') || accept === '*/*' || !accept

  const links = [
    { label: 'Homepage', href: absoluteUrl('/') },
    { label: 'llms.txt', href: absoluteUrl('/llms.txt') },
    { label: 'Sitemap', href: absoluteUrl('/sitemap.xml') },
    { label: 'Contact', href: absoluteUrl('/contact') },
    { label: 'Diagnostics', href: absoluteUrl('/diagnostics') },
  ]

  const body = `# Not Found

The requested page was not found on AI Agentship.

Visit ${absoluteUrl('/')} for the homepage, or ${absoluteUrl('/llms.txt')} for a machine-readable index of public pages. See ${absoluteUrl('/sitemap.xml')} for the full sitemap.

## Helpful links

${links.map((l) => `- [${l.label}](${l.href})`).join('\n')}

---
AI Agentship — AI-Native Operations for document-heavy firms.
`

  return (
    <main style={{ fontFamily: 'system-ui, monospace', padding: '2rem', lineHeight: 1.6, color: '#1a1a1a', maxWidth: 640, margin: '0 auto', whiteSpace: 'pre-wrap' }}>
      {body}
    </main>
  )
}
