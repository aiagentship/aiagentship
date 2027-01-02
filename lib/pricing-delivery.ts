// Canonical pricing for aiagentship.com.
// Core promise: "Restructure your service firm for AI agents in 5 days."
// Productize your service as Agent Apps.
//
// Three offers:
//   Track 1 (core offer) - 5-Day AI-Native Service Firm Sprint: $25,000 standard,
//             $12,500 Founding Cohort rate (50% off, first 10 firms, January 2027),
//             paid $6,250 upfront and $6,250 on Day 5 after passing historical test files.
//   Track 2 (enterprise expansion) - Full AI-Native Firm: $50,000+, custom scoped,
//             milestone-based, with a sandboxed eval and retraining harness.
//   DIY entry tier - Agentship Intel & Builder Engine: $250/month via Whop with a free
//             trial; 100% of subscription payments credit toward a Studio sprint.
//
// /pricing, the homepage #pricing section, llms.txt, llms-full.txt, pricing.md,
// structured data and the MCP get_pricing tool all read this file.
import { BOOKING_URL } from './offer.ts'

export const AGENTSHIP_INTEL_WHOP_URL = 'https://whop.com/ai-agentship-com/agentship-intel-mcp/'

export const FOUNDING_FIRM_OFFER = {
  badge: 'Q1 2027 FOUNDING FIRM COHORT · 10 SPOTS ONLY',
  copy: 'We are selecting 10 Accounting, R&D Tax, and Fractional CFO advisory firms in January 2027 to restructure for AI agents at 50% off ($12,500) in exchange for anonymized deployment benchmarks.',
  cohort: 'January 2027',
  spots: 10,
  standardPrice: '$25,000',
  foundingPrice: '$12,500',
  discountLabel: '50% Off · First 10 Firms',
} as const

export const DELIVERY_ENGINE_PRICING = {
  h2: 'Restructure your service firm for AI agents in 5 days.',
  body: 'Productize your service as Agent Apps. Turn one practice area into an agent-callable service with the 5-Day AI-Native Service Firm Sprint, expand to the Full AI-Native Firm, or start with Agentship Intel if you are building it yourself. You own the stack.',
  banner: FOUNDING_FIRM_OFFER,
  tiers: [
    {
      id: 'service-app-sprint',
      name: '5-Day AI-Native Service Firm Sprint',
      badge: 'TRACK 1 · CORE OFFER',
      price: '$25,000',
      standardPrice: '$25,000',
      foundingPrice: '$12,500',
      foundingLabel: '50% Off · First 10 Firms',
      meta: '5 business days · 1 core practice area · Headless Service App',
      body: 'Turn one core practice area into an agent-callable service in 5 business days: a private knowledge vault, a headless Service App, deterministic verification and evals, and partner approval gates.',
      paymentTerms: '$6,250 upfront to lock your sprint week, and $6,250 on Day 5 once the system passes your historical test files.',
      bestFor: 'Document-heavy firms (accounting, R&D tax, fractional CFO, legal, or advisory) turning one core practice area into an agent-callable service.',
      monthly: 'Optional support retainer quoted in writing.',
      popular: true,
      includes: [
        'Private Knowledge Vault: partner playbooks, pricing rules, and precedents structured on your own server.',
        'One Headless Service App: exposed via MCP tools (for clients’ AI agents) and async email/chat (for human clients).',
        'Deterministic Verification & Evals: automated math tie-outs, page-cited document extraction, and baseline test cases.',
        'Partner Approval Gate: one-click sign-off cards in Slack or Telegram so every edit updates the playbook and eval set, paired with Whop subscription gating.',
      ],
      cta: 'Claim 1 of 10 Founding Sprint Spots →',
      href: BOOKING_URL,
    },
    {
      id: 'full-ai-native-firm',
      name: 'Full AI-Native Firm',
      badge: 'TRACK 2 · ENTERPRISE EXPANSION',
      price: '$50,000',
      meta: 'Starting at $50,000 · Custom Scoped · Milestone-Based',
      body: 'The AI-native operating system across multiple departments and practice areas, with custom interfaces, deep integrations and a sandboxed eval and retraining harness.',
      bestFor: 'Established firms rolling out an AI-native operating system across multiple departments and practice areas.',
      monthly: 'Ongoing lifecycle retainer quoted in writing.',
      popular: false,
      includes: [
        'Multi-Practice Deployment: everything from the 5-Day Sprint expanded across multiple practice areas and headless apps (CRM, ERP, projects, and ledger workflows).',
        'Custom Interfaces & Integrations: a client-facing web portal, an internal partner approval cockpit, and deep connections to existing accounting and CRM tools.',
        'Sandboxed Eval & Retraining Harness: task-reset evaluation sandboxes (env_reset / env_verify wrappers) to benchmark and safely upgrade agents across edge cases, plus an optional ongoing lifecycle retainer.',
      ],
      cta: 'Scope a Full AI-Native Firm →',
      href: BOOKING_URL,
    },
    {
      id: 'agentship-intel',
      name: 'Agentship Intel & Builder Engine',
      badge: 'DIY ENTRY TIER',
      price: '$250 / month',
      meta: 'via Whop · Free Trial Available · 100% credits toward a Studio sprint',
      body: 'For technical founders and internal AI leads testing the tools before booking a custom deployment. Sold via Whop with a free trial; 100% of subscription payments are credited toward a Studio sprint.',
      bestFor: 'Technical founders and internal AI leads testing the tools before booking a custom deployment.',
      monthly: 'Free trial available · cancel anytime.',
      popular: false,
      includes: [
        'Live entity and document MCP tools inside Claude Code, Codex, or Cursor.',
        'Starter playbook templates.',
        'Evaluation cases.',
      ],
      cta: 'Start Free Trial on Whop →',
      href: AGENTSHIP_INTEL_WHOP_URL,
    },
  ],
  faqs: [
    { q: 'What is free?', a: 'The diagnostics are free: the Service-as-Software Readiness Audit and the AI-Native Website Audit. Each returns a score, your first Service App candidate and a monetization model.' },
    { q: 'What does the 5-Day AI-Native Service Firm Sprint cost?', a: 'The standard price is $25,000. The Q1 2027 Founding Firm cohort of 10 firms gets 50% off: $12,500. Track 1 ships the private knowledge vault, one headless Service App, deterministic verification and evals, and the partner approval gate with Whop subscription gating.' },
    { q: 'How does payment work for the 5-Day AI-Native Service Firm Sprint?', a: '$6,250 upfront to lock your sprint week, and $6,250 on Day 5 once the system passes your historical test files.' },
    { q: 'Is there a founding offer?', a: 'Yes. We are selecting 10 Accounting, R&D Tax, and Fractional CFO advisory firms in January 2027 to restructure for AI agents at 50% off ($12,500, standard $25,000) in exchange for anonymized deployment benchmarks.' },
    { q: 'What does the Full AI-Native Firm cost?', a: 'Starting at $50,000, custom scoped and milestone-based. Track 2 expands across multiple practice areas and headless apps, adds a client-facing web portal, an internal partner approval cockpit, deep accounting and CRM integrations, and a sandboxed eval and retraining harness (env_reset / env_verify wrappers), plus an optional ongoing lifecycle retainer.' },
    { q: 'What is Agentship Intel & Builder Engine?', a: 'The DIY entry tier: $250 per month via Whop with a free trial. Technical founders and internal AI leads get live entity and document MCP tools inside Claude Code, Codex, or Cursor, plus starter playbook templates and evaluation cases. 100% of subscription payments credit toward a Studio sprint.' },
    { q: 'Won’t selling to AI agents cannibalize our billable hours?', a: 'It shifts where revenue comes from. Agents handle first-pass questions on metered calls; partners keep judgment and sign-off. You set the price per call and the tier that includes partner review.' },
    { q: 'How do we protect liability when an agent calls our expertise?', a: 'Partner sign-off gates on every release, responses scoped to approved precedents in the Company Brain, and an audit trail on every call. Nothing external is sent without human approval.' },
    { q: 'Do our clients need special software to subscribe?', a: 'No. A Service App is an MCP service their existing AI agent (Claude, ChatGPT, Copilot or a custom harness) can call. Nothing new to install.' },
    { q: 'Do we own the system?', a: 'Yes. 100% of the Company Brain, SKILL.md playbooks and integration code live in your infrastructure. Retainers are optional.' },
  ],
} as const
