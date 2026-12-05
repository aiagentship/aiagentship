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
  ],
}

export function Footer() {
  return (
    <footer className="glass-panel glass-footer">
      <div className="mx-auto max-w-7xl px-6 py-12 space-y-10">
        <div>
      <p className="section-eyebrow mb-4" style={{ color: '#111111' }}>Who We Serve</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {[
          { label: 'Accounting, Tax & Audit Firms', href: '/who-we-serve/accounting-tax-audit' },
          { label: 'PE & VC Deal Teams', href: '/who-we-serve/pe-vc-deal-teams' },
          { label: 'M&A & Corporate Development', href: '/who-we-serve/ma-corporate-dev' },
          { label: 'Commercial Insurance Brokers', href: '/who-we-serve/commercial-insurance' },
          { label: 'Logistics & Freight Forwarders', href: '/who-we-serve/logistics-freight' },
          { label: 'Consulting & Advisory Firms', href: '/who-we-serve/consulting-advisory' },
          { label: 'B2B Sales & Enterprise Revenue', href: '/who-we-serve/b2b-sales-revops' },
          { label: 'Digital & Creative Agencies', href: '/who-we-serve/digital-creative-agencies' },
          { label: 'Construction & Commercial Real Estate', href: '/who-we-serve/construction-real-estate' },
          { label: 'Biotech & Healthcare', href: '/who-we-serve/biotech-healthcare' },
          { label: 'Manufacturing', href: '/who-we-serve/manufacturing' },
          { label: 'Automotive & Supply Chain', href: '/who-we-serve/automotive-supply-chain' },
          { label: 'Defense Tech & Contractors', href: '/who-we-serve/defense-tech' },
          { label: 'Agritech & Food Export', href: '/who-we-serve/agritech' },
          { label: 'Natural Resources & Mining', href: '/who-we-serve/natural-resources-mining' },
          { label: 'Legal & Compliance Operations', href: '/who-we-serve/legal-compliance' },
          { label: 'Recruitment Agencies & Talent Networks', href: '/who-we-serve/recruitment-talent-networks' },
          { label: 'Energy & Utilities', href: '/who-we-serve/energy-utilities' },
          { label: 'Wealth Management & Family Offices', href: '/who-we-serve/wealth-management-family-offices' },
          { label: 'Mortgage Lenders & Title Companies', href: '/who-we-serve/mortgage-lenders-title-companies' },
          { label: 'Clinical Research Organizations (CROs) & Pharma', href: '/who-we-serve/clinical-research-organizations' },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:border-slate-900 hover:bg-slate-50 hover:no-underline" style={{ color: '#111111', fontFamily: 'var(--font-sans)' }}>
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
