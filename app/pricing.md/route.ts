import { pricingMarkdown } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() { return discoveryText(pricingMarkdown(), 'text/markdown') }
