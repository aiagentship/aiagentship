// Canonical pricing for aiagentship.com.
// Core promise: "Restructure your service firm for AI agents in 5 days."
// Productize your service as Agent Apps.
//
// Three offers:
//   Track 1 - 5-Day Service App Sprint: $25,000 standard, $12,500 Founding Firm rate
//             (50% off, first 8 firms, January 2027), split into two payments.
//   Track 2 - Full AI-Native App: starting at $50,000, custom scoped, milestone-based.
//   Entry   - Agentship Intel & Builder Engine: $250/month via Whop, free trial.
//
// /pricing, the homepage #pricing section, llms.txt, llms-full.txt, pricing.md,
// structured data and the MCP get_pricing tool all read this file.
import { BOOKING_URL } from './offer.ts'

export const AGENTSHIP_INTEL_WHOP_URL = 'https://whop.com/ai-agentship-com/agentship-intel-mcp/'

export const FOUNDING_FIRM_OFFER = {
  badge: 'Q1 2027 FOUNDING FIRM COHORT · 8 SPOTS ONLY',
  copy: 'We are selecting 8 Accounting, R&D Tax, and Fractional CFO advisory firms in January 2027 to restructure for AI agents at 50% off ($12,500) in exchange for anonymized deployment benchmarks.',
  cohort: 'January 2027',
  spots: 8,
  standardPrice: '$25,000',
  foundingPrice: '$12,500',
  discountLabel: '50% Off · First 8 Firms',
} as const

export const DELIVERY_ENGINE_PRICING = {
  h2: 'Restructure your service firm for AI agents in 5 days.',
  body: 'Productize your service as Agent Apps. Run one practice area through the 5-Day Service App Sprint, build the full AI-Native App, or start with Agentship Intel if you are building it yourself. You own the stack.',
  banner: FOUNDING_FIRM_OFFER,
  tiers: [
    {
      id: 'service-app-sprint',
      name: '5-Day Service App Sprint',
      badge: 'TRACK 1 · MOST POPULAR',
      price: '$25,000',
      standardPrice: '$25,000',
      foundingPrice: '$12,500',
      foundingLabel: '50% Off · First 8 Firms',
      meta: '5 business days · 1 core practice area · headless Service App',
      body: 'Restructure 1 core practice area into a headless Service App in 5 business days, with a partner sign-off gate and a subscription your clients’ AI agents can join from Day 5.',
      paymentTerms: '$6,250 upfront to lock your sprint week · $6,250 on Day 5 after passing your historical test files.',
      bestFor: 'Accounting, R&D Tax Credit & Fractional CFO advisory firms, and any document-heavy professional services firm ready to productize one repeatable service.',
      monthly: 'Optional support retainer quoted in writing.',
      popular: true,
      includes: [
        'Restructure 1 core practice area (e.g., R&D Tax Credit studies or Fractional CFO monthly close) into a headless Service App in 5 business days.',
        'Private knowledge vault (company-brain/ + SKILL.md rules) extracted from your partners, 100% owned on your server.',
        'Deterministic PDF & financial table shredding with bounding-box page citations.',
        'Dual-door agent access: MCP endpoint (Claude, Codex, Cursor) + async AgentMail / Slack interface.',
        '1-click Approve · Edit · Reject partner sign-off cards in Slack or Telegram.',
        'Turnkey subscription & credit gating via Whop so your clients’ AI agents can subscribe from Day 5.',
      ],
      cta: 'Claim 1 of 8 Founding Sprint Spots →',
      href: BOOKING_URL,
    },
    {
      id: 'full-ai-native-app',
      name: 'Full AI-Native App',
      badge: 'TRACK 2 · FULL LIFECYCLE',
      price: '$50,000',
      meta: 'Starting at $50,000 · Custom Scoped · Milestone-Based',
      body: 'The complete AI-Native App across multiple practice areas, with the client portal, the partner approval cockpit and deep integrations inside your own infrastructure.',
      bestFor: 'Firms that want the complete commercial software line or firm operating system across multiple practice areas.',
      monthly: 'Ongoing lifecycle retainer quoted in writing.',
      popular: false,
      includes: [
        'Everything in Track 1 across multiple practice areas.',
        'Custom client-facing web portal & internal partner approval cockpit.',
        'Deep CRM, ERP, and accounting software integrations + custom SLA & ongoing lifecycle retainer.',
      ],
      cta: 'Scope a Full AI-Native App →',
      href: BOOKING_URL,
    },
    {
      id: 'agentship-intel',
      name: 'Agentship Intel & Builder Engine',
      badge: 'ENTRY TIER · DIY BUILDERS',
      price: '$250 / month',
      meta: 'via Whop · Free Trial Available',
      body: 'For technical founders and DIY builders testing our document intelligence, market research, and SKILL.md builder tools inside Claude Code or OpenCode. 100% of your subscription credits toward a custom Studio sprint.',
      bestFor: 'Technical founders and DIY builders testing the tools before a Studio sprint.',
      monthly: 'Free trial available · cancel anytime.',
      popular: false,
      includes: [],
      cta: 'Start Free Trial on Whop →',
      href: AGENTSHIP_INTEL_WHOP_URL,
    },
  ],
  faqs: [
    { q: 'What is free?', a: 'The diagnostics are free: the Service-as-Software Readiness Audit and the AI-Native Website Audit. Each returns a score, your first Service App candidate and a monetization model.' },
    { q: 'What does the 5-Day Service App Sprint cost?', a: 'The standard price is $25,000. The Q1 2027 Founding Firm cohort of 8 firms gets 50% off: $12,500. Track 1 includes the headless Service App, the private knowledge vault, MCP and AgentMail/Slack access, partner approval cards and Whop subscription gating.' },
    { q: 'How does payment work for the 5-Day Service App Sprint?', a: '$6,250 upfront to lock your sprint week and $6,250 on Day 5 after passing your historical test files.' },
    { q: 'Is there a founding offer?', a: 'Yes. We are selecting 8 Accounting, R&D Tax, and Fractional CFO advisory firms in January 2027 to restructure for AI agents at 50% off ($12,500, standard $25,000) in exchange for anonymized deployment benchmarks.' },
    { q: 'What does the Full AI-Native App cost?', a: 'Starting at $50,000, custom scoped and milestone-based. It includes everything in Track 1 across multiple practice areas, a custom client-facing web portal and internal partner approval cockpit, deep CRM, ERP and accounting integrations, a custom SLA and an ongoing lifecycle retainer.' },
    { q: 'What is Agentship Intel & Builder Engine?', a: 'The DIY builder entry tier: $250 per month via Whop with a free trial. It gives technical founders and DIY builders access to our document intelligence, market research and SKILL.md builder tools inside Claude Code or OpenCode. 100% of your subscription credits toward a custom Studio sprint.' },
    { q: 'Won’t selling to AI agents cannibalize our billable hours?', a: 'It shifts where revenue comes from. Agents handle first-pass questions on metered calls; partners keep judgment and sign-off. You set the price per call and the tier that includes partner review.' },
    { q: 'How do we protect liability when an agent calls our expertise?', a: 'Partner sign-off gates on every release, responses scoped to approved precedents in the Company Brain, and an audit trail on every call. Nothing external is sent without human approval.' },
    { q: 'Do our clients need special software to subscribe?', a: 'No. A Service App is an MCP service their existing AI agent (Claude, ChatGPT, Copilot or a custom harness) can call. Nothing new to install.' },
    { q: 'Do we own the system?', a: 'Yes. 100% of the Company Brain, SKILL.md playbooks and integration code live in your infrastructure. Retainers are optional.' },
  ],
} as const
