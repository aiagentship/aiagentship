import { servicesMarkdown } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() { return discoveryText(servicesMarkdown(), 'text/markdown') }
