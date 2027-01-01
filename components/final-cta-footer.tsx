import Link from 'next/link'
import { BRAND, NAV_LINKS } from '@/lib/offer'
import { TrackLink } from '@/components/track-link'

const FOOTER_NAV: Record<string, { label: string; href: string }[]> = {
  Offer: [
    { label: 'Delivery OS', href: '/delivery-os' },
    { label: 'Company Brain', href: '/what-we-ship/company-brain' },
    { label: 'Company Harness', href: '/what-we-ship/company-harness' },
    { label: 'Precision RAG & Fine-Tuning', href: '/what-we-ship/fine-tuning' },
    { label: 'Agentic Document Processing', href: '/what-we-ship/document-processing' },
    { label: 'AI-Native Websites', href: '/what-we-ship/ai-native-websites' },
    { label: 'Agent Factory', href: '/agent-factory' },
    { label: 'AI Departments', href: '/ai-departments' },
    { label: 'Workflows', href: '/workflows' },
    { label: 'Who We Serve', href: '/who-we-serve' },
    { label: 'Pricing', href: '/pricing' },
  ],
  Explore: [
    { label: 'Service-as-Software Audit', href: '/diagnostics/ai-native-ops' },
    { label: 'AI-Native Website Audit', href: '/diagnostics/ai-native-website' },
    { label: 'All Diagnostics', href: '/diagnostics' },
    { label: 'How it works', href: '/how-it-works' },
    { label: 'Glossary', href: '/glossary' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
  ],
  'Agent apps': [
    { label: 'Agent Factory', href: '/agent-factory' },
    { label: 'AI Departments', href: '/ai-departments' },
    { label: 'Production Workflows', href: '/workflows' },
    { label: 'Agent Cookbook', href: '/agent-cookbook' },
    { label: 'Agent Skill Generator', href: '/agent-skills' },
    { label: 'AI Cost Estimator', href: '/ai-cost-estimator' },
    { label: 'Model Recommender', href: '/model-recommender' },
    { label: 'Agent access & MCP tools', href: '/agents' },
  ],
  'For agents': [
    { label: 'darla-agent@agentmail.to', href: 'mailto:darla-agent@agentmail.to' },
    { label: 'API Documentation', href: '/api/mcp' },
    { label: 'Developer Docs', href: '/agents' },
    { label: 'agents.txt', href: '/agents.txt' },
    { label: 'llms.txt', href: '/llms.txt' },
    { label: 'llms-full.txt', href: '/llms-full.txt' },
    { label: 'ai-index.json', href: '/ai-index.json' },
    { label: 'docs.json', href: '/docs.json' },
    { label: 'schema.json', href: '/schema.json' },
    { label: 'MCP manifest', href: '/.well-known/mcp.json' },
    { label: 'Agent skills index', href: '/.well-known/agent-skills/index.json' },
    { label: 'company.md', href: '/company.md' },
    { label: 'services.md', href: '/services.md' },
    { label: 'pricing.md', href: '/pricing.md' },
    { label: 'faq.md', href: '/faq.md' },
    { label: 'security.md', href: '/security.md' },
  ],
}

export function Footer() {
  return (
    <footer className="glass-panel glass-footer">
      <div className="mx-auto max-w-7xl px-6 py-12 space-y-10">
        <div>
      <p className="section-eyebrow mb-4" style={{ color: '#111111' }}>Who We Serve</p>
      <p className="max-w-4xl font-tech text-[15px] leading-relaxed text-slate-600">
        <span className="text-slate-900">Primary example showcase: Accounting, R&amp;D Tax Credit &amp; Fractional CFO advisory firms</span>
        <span aria-hidden="true"> · </span>
        Open to all document-heavy professional services firms: B2B expert operators, legal practices, agencies, consulting, regulatory &amp; compliance, recruitment and M&amp;A advisory, turning proprietary knowledge into Service Apps their clients’ AI agents subscribe to.
      </p>
      <Link href="/who-we-serve" className="mt-3 inline-flex text-[13px] font-semibold text-slate-900 hover:underline">Explore who we serve →</Link>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="" width={28} height={28} className="rounded-full" />
              <span className="text-sm font-semibold">AI Agentship</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">{BRAND.corePromise}</p>
            <Link href="/diagnostics/ai-native-ops" className="glass-button glass-button--primary">
              Audit Your Service-as-Software Potential →
            </Link>
          </div>
          {Object.entries(FOOTER_NAV).map(([section, links]) => (
            <nav key={section} aria-label={`Footer ${section}`}>
              <p className="section-eyebrow mb-4">{section}</p>
              <div className="flex flex-col gap-3">
                {links.map((link) => (
                  link.href.startsWith('mailto:') ? (
                    <a key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {link.label}
                    </Link>
                  )
                ))}
              </div>
            </nav>
          ))}
        </div>
        <div className="border-t border-hairline pt-8 space-y-4 text-sm text-muted-foreground">
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="font-medium text-foreground hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="font-medium text-foreground hover:underline">Terms &amp; Conditions</Link>
            <Link href="/refund-policy" className="font-medium text-foreground hover:underline">Refund Policy</Link>
          </nav>
          <div className="flex flex-wrap justify-between gap-4">
            <p>&copy; 2026 AI Agentship. All rights reserved.</p>
            <p>
              We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases. Humans stay in
              control of high-risk actions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
