import { structuredData } from '@/lib/site-discovery'
import { discoveryJson } from '@/lib/discovery-response'
export function GET() { return discoveryJson(structuredData) }
