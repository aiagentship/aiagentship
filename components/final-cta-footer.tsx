import Link from 'next/link'
import { BRAND, NAV_LINKS, WORKFORCE_KIT_URL } from '@/lib/offer'
import { TrackLink } from '@/components/track-link'

const FOOTER_NAV: Record<string, { label: string; href: string }[]> = {
  Offer: [
    { label: 'Services', href: '/services' },
    { label: 'Org Audit', href: '/ai-native-org-audit' },
    { label: 'AI-Native Org Demos', href: '/ai-native-org' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Site Audit', href: '/audit' },
    { label: 'Agent Workforce Kit ($350)', href: WORKFORCE_KIT_URL },
  ],
  Explore: [
    { label: 'Guides', href: '/guides' },
    { label: 'Framework', href: '/framework' },
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
  ],
  'Agent apps': [
    { label: 'Agent Cookbook', href: '/agent-cookbook' },
    { label: 'Agent Skill Generator', href: '/agent-skills' },
    { label: 'AI Cost Estimator', href: '/ai-cost-estimator' },
    { label: 'Model Recommender', href: '/model-recommender' },
  ],
  'For agents': [
    { label: 'Agent access & MCP tools', href: '/agents' },
    { label: 'llms.txt', href: '/llms.txt' },
    { label: 'company.md', href: '/company.md' },
    { label: 'services.md', href: '/services.md' },
    { label: 'pricing.md', href: '/pricing.md' },
    { label: 'faq.md', href: '/faq.md' },
    { label: 'security.md', href: '/security.md' },
    { label: 'contact.md', href: '/contact.md' },
  ],
}

export function Footer() {
  return (
    <footer className="glass-panel glass-footer">
      <div className="mx-auto max-w-7xl px-6 py-12 space-y-10">
        <div>
      <p className="section-eyebrow mb-4" style={{ color: '#0F3D3E' }}>Who we serve</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: 'VC & Venture Capital Deal Teams', href: '/industries/venture-capital' },
          { label: 'Private Equity (PE) Deal Teams', href: '/industries/private-equity' },
          { label: 'M&A & Corporate Development', href: '/industries/mergers-acquisitions' },
          { label: 'Accounting, Tax & Audit Firms', href: '/industries/accounting-audit' },
          { label: 'Consulting & Advisory Firms', href: '/industries/consulting-advisory' },
          { label: 'B2B Sales & Enterprise Revenue Teams', href: '/industries/b2b-sales' },
          { label: 'Digital & Creative Agencies', href: '/industries/digital-agencies' },
          { label: 'Commercial Insurance Brokers', href: '/industries/commercial-insurance' },
          { label: 'Logistics & Freight Forwarders', href: '/industries/logistics-freight' },
          { label: 'Construction & Commercial Real Estate', href: '/industries/construction-real-estate' },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="text-sm font-medium hover:underline" style={{ color: '#0F3D3E' }}>
            {item.label}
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
            <TrackLink
              href="https://whop.com/ai-agentship-com/ai-native-org-kit/"
              event="kit_cta_click"
              properties={{ location: 'footer' }}
              className="glass-button glass-button--primary"
            >
              Get free AI-Native Org Kit
            </TrackLink>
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
        <div className="border-t border-hairline pt-8 flex flex-wrap justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; 2026 AI Agentship. All rights reserved.</p>
          <p>
            We do not guarantee AI citations, rankings, traffic, leads, revenue, or purchases. Humans stay in
            control of high-risk actions.
          </p>
        </div>
      </div>
    </footer>
  )
}
