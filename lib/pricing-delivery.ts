// Canonical pricing. Two development lifecycles:
// 1. Service Apps: package one practice area as agent-callable service software.
// 2. AI-Native Apps: complete commercial software or a firm operating system.
// /pricing renders this file. Every other surface links here instead of quoting.
import { BOOKING_URL } from './offer.ts'

export const DELIVERY_ENGINE_PRICING = {
  h2: 'Two development lifecycles. One Service App, or the full AI-Native App.',
  body: 'Start with the free Service-as-Software Readiness Audit. Track 1 ships one Service App: a fixed build fee per service plus a monthly rule-tuning retainer. Track 2 builds the complete AI-Native App: full product architecture plus a lifecycle retainer. You own the stack either way.',
  line: {
    eyebrow: '[ PRICING // SERVICE APPS + AI-NATIVE APPS ]',
    title: 'BUILD',
    tagline: 'The subscription, or the product.',
    body: 'Both tracks run on the same Company Brain and domain-specific Company Harness. Track 1 turns one repeatable advisory deliverable into callable service software your clients’ agents subscribe to. Track 2 builds the whole commercial product around your firm.',
  },
  tiers: [
    {
      name: '01 // Service Apps Lifecycle',
      badge: 'TRACK 1 · AGENT SUBSCRIPTIONS',
      price: '$10,000',
      foundingOffer: 'Founding offer: 50% off ($5,000) for the first 10 clients, in exchange for a public case study.',
      meta: 'Fixed build fee per Service App · monthly rule-tuning retainer',
      body: 'We package one practice area as a Service App: MCP service software your clients’ AI agents call, with your proprietary rules in the Company Brain and partner sign-off gates on every release. Fast to launch, recurring revenue from day one. The 5-Day Service App Sprint ships the first version.',
      bestFor: 'Firms with one repeatable, rule-based advisory deliverable and clients already using AI tools.',
      monthly: 'Monthly rule-tuning retainer quoted in writing. Optional support retainer.',
      popular: true,
      includes: [
        'Service App scoped to one repeatable deliverable',
        'MCP server with named tools your clients’ agents call',
        'Company Brain connectors: zero migration off your systems',
        'Partner sign-off gate: Approve · Edit · Reject in Slack, Teams or Telegram',
        'Subscription or metered-call monetization wired',
        'SKILL.md rules extracted from your experts + golden eval set',
        '30-day hypercare and full ownership of the stack',
      ],
      cta: 'Audit Your Service-as-Software Potential →',
      href: '/diagnostics/ai-native-ops',
    },
    {
      name: '02 // AI-Native Apps Lifecycle',
      badge: 'TRACK 2 · FULL PRODUCT',
      price: 'Custom',
      meta: 'Full product architecture + lifecycle retainer',
      body: 'The complete AI-Native App: internal agent workspace, client-facing interfaces, and agent-native apps on one foundation, plus the Company Brain and domain-specific Company Harness that run it. For firms building a commercial software line or an operating system.',
      bestFor: 'Firms that want the full system: every department on one Harness, internal and external.',
      monthly: 'Lifecycle retainer quoted in writing. Optional Partnership retainer.',
      popular: false,
      includes: [
        'Internal App: agent workspace for your team',
        'External Apps: client interfaces in Slack, Telegram, Discord, email or web',
        'Agent Apps: MCP tools, A2A apps and AI Assistants',
        'Company Brain: permissioned, version-controlled, owned by you',
        'Domain-specific Company Harness with deterministic verification',
        'Agent Factory: mint and retrain governed Agent Jobs',
        'Scoped permissions, rate limits, idempotency and an audit trail',
        'Lifecycle retainer for evals, updates and support',
      ],
      cta: 'Book the full-product scoping call →',
      href: BOOKING_URL,
    },
  ],
  faqs: [
    { q: 'What is free?', a: 'The diagnostics are free: the Service-as-Software Readiness Audit and the AI-Native Website Audit. Each returns a score, your first Service App candidate and a monetization model.' },
    { q: 'Is there a founding offer?', a: 'Yes. The Service App Sprint is $10,000, and the first 10 clients get 50% off ($5,000) in exchange for a public case study.' },
    { q: 'Won’t selling to AI agents cannibalize our billable hours?', a: 'It shifts where revenue comes from. Agents handle first-pass questions on metered calls; partners keep judgment and sign-off. You set the price per call and the tier that includes partner review.' },
    { q: 'How do we protect liability when an agent calls our expertise?', a: 'Partner sign-off gates on every release, responses scoped to approved precedents in the Company Brain, and an audit trail on every call. Nothing external is sent without human approval.' },
    { q: 'Do our clients need special software to subscribe?', a: 'No. A Service App is an MCP service their existing AI agent (Claude, ChatGPT, Copilot or a custom harness) can call. Nothing new to install.' },
    { q: 'Do you offer success-based pricing?', a: 'Only as a capped discount on the build fee, never as the whole deal. We do not take uncapped upside on your business.' },
    { q: 'Do we own the system?', a: 'Yes. 100% of the Company Brain, SKILL.md playbooks and integration code live in your infrastructure. Retainers are optional.' },
  ],
} as const