export type CheckStatus = 'pass' | 'warning' | 'fail' | 'not-applicable'

export type CheckResult = {
  id: string
  category: 'discovery' | 'data-quality' | 'actionability'
  title: string
  status: CheckStatus
  /** Plain-English explanation of what was found. */
  explanation: string
  /** Why it matters for AI discovery, comprehension, or action. */
  businessImpact: string
  /** Suggested fix, shown on the results page. */
  fix?: string
  /** Copy-ready code example where relevant. */
  code?: { language: string; label: string; snippet: string }
  /** Evidence: the URL the check was based on. */
  evidence?: string
}

export type AuditPage = {
  url: string
  status: number
  html: string
  title: string
  description: string
  headings: { level: number; text: string }[]
  links: string[]
  images: { alt: string; src: string }[]
  jsonLd: Record<string, unknown>[]
  hasCanonical: boolean
  hasOg: boolean
  hasTwitter: boolean
  hasMainLandmark: boolean
  hasNavLandmark: boolean
  hasFooterLandmark: boolean
  textContent: string
  wordCount: number
}

export type InfrastructureInfo = {
  /** Detected hosting/CDN platforms, e.g. ["Cloudflare", "Vercel"]. */
  hosting: string[]
  dns_provider: string | null
  nameservers: string[]
  ip_addresses: string[]
  tls_issuer: string | null
  server: string | null
  powered_by: string | null
  detected_tech: string[]
  analytics: string[]
  /** Selected response headers, values truncated. */
  headers: Record<string, string>
}

export type AuditReport = {
  id: string
  domain: string
  url: string
  createdAt: string
  score: number
  categories: {
    discovery: number
    'data-quality': number
    actionability: number
  }
  categoryLabels: { discovery: string; 'data-quality': string; actionability: string }
  checks: CheckResult[]
  pagesCrawled: string[]
  error?: string
  fixList: { priority: number; title: string; detail: string }[]
  infrastructure?: InfrastructureInfo
}
