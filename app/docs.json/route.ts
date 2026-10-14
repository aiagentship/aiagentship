import { PUBLIC_PAGES, absoluteUrl } from '@/lib/site-discovery'
import { discoveryJson } from '@/lib/discovery-response'
export function GET() { return discoveryJson({ name: 'AI Agentship public content', pages: PUBLIC_PAGES.map(page => ({ ...page, url: absoluteUrl(page.path) })) }) }
