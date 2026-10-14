import { homeMarkdown } from '@/lib/site-discovery'
import { discoveryText } from '@/lib/discovery-response'
export function GET() { return discoveryText(homeMarkdown(), 'text/markdown') }
