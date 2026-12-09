import Link from 'next/link'
import { BRAND, NAV_LINKS, WORKFORCE_KIT_URL } from '@/lib/offer'
import { INDUSTRIES } from '@/lib/industries'
import { TrackLink } from '@/components/track-link'

const FOOTER_NAV: Record<string, { label: string; href: string }[]> = {
  Offer: [
    { label: 'Company Brain', href: '/what-we-ship/company-brain' },
    { label: 'Company Harness', href: '/what-we-ship/company-harness' },
    { label: 'Precision RAG & Fine-Tuning', href: '/what-we-ship/fine-tuning' },
    { label: 'Agentic Document Processing', href: '/what-we-ship/document-processing' },
    { label: 'Agent Factory', href: '/agent-factory' },
    { label: 'AI Departments', href: '/ai-departments' },
    { label: 'Workflows', href: '/workflows' },
    { label: 'Who We Serve', href: '/who-we-serve' },
    { label: 'Pricing', href: '/pricing' },
  ],
  Explore: [
    { label: 'Billable-Hour Leak Audit', href: '/audits/revenue/billable-hour-leak' },
    { label: 'Client Input & Intake Audit', href: '/audits/revenue/client-input-intake' },
    { label: 'Scope & Margin Leak Audit', href: '/audits/revenue/scope-margin-leak' },
    { label: 'Delivery & Deadline Risk Audit', href: '/audits/revenue/delivery-deadline-risk' },
    { label: 'All Audits', href: '/audits' },
    { label: 'How it works', href: '/how-it-works' },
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
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {INDUSTRIES.map((industry) => (
          <Link key={industry.slug} href={`/who-we-serve/${industry.slug}`} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:border-slate-900 hover:bg-slate-50 hover:no-underline" style={{ color: '#111111', fontFamily: 'var(--font-sans)' }}>
            {industry.name}
          </Link>
        ))}
      </div>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="" width={28} height={28} className="rounded-full" />
              <span className="text-sm font-semibold">AI Agentship</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">{BRAND.corePromise}</p>
            <Link href="/ai-native-org" className="glass-button glass-button--primary">
              AI-Native Org Kit
            </Link>
          </div>
          {Object.entries(FOOTER_NAV).map(([section, links]) => (
            <nav key={section} aria-label={`Footer ${section}`}>
              <p className="section-eyebrow mb-4">{section}</p>
              <div className="flex flex-col gap-3">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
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
