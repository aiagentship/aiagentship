// Canonical pricing. Two ways to build:
// 1. AI-Native Operations: service-as-software, internal and external operations.
// 2. AI-Native Apps: the AI product (AI SaaS), custom build plus subscription.
// /pricing renders this file. Every other surface links here instead of quoting.
import { BOOKING_URL } from './offer.ts'

export const DELIVERY_ENGINE_PRICING = {
  h2: 'Two ways to build. One is the operation, one is the app.',
  body: 'Start with the free AI-Native Ops Diagnostics. Build the AI-Native Operations for one department, internal and external, for $10,000 with a 2-payment plan. Or build an AI-Native App as an AI product, custom. Retainers are optional, and you own the stack.',
  line: {
    eyebrow: '[ PRICING // AI-NATIVE OPERATIONS + AI-NATIVE APPS ]',
    title: 'BUILD',
    tagline: 'The operation, or the app.',
    body: 'One Company Brain and Company Harness underneath both. The Operations build installs agent-led document operations, file management and decision intelligence in your own infrastructure. The App build turns one capability into a product your clients or their agents use directly.',
  },
  tiers: [
    {
      name: '01 // AI-Native Operations',
      badge: 'SERVICE-AS-SOFTWARE · INTERNAL + EXTERNAL',
      price: '$10,000',
      meta: 'One-off build · 2-payment plan (2 x $5,000)',
      body: 'We deploy AI-Native Operations into one department, inside and out: agent-led document operations, file management and decision intelligence on a Company Brain and Company Harness you own. One internal app for your team and one external app for your clients, live in two weeks.',
      bestFor: 'Document-heavy firms that want one department running as an AI-native operation, then expand across the next department on the same foundation.',
      monthly: 'Optional retainer: $2,500/mo support or $7,500/mo Partnership. Self-serve runtime from $500/mo.',
      popular: true,
      includes: [
        'Company Brain: seven collections, permissioned, version-controlled',
        'Governed Company Harness with deterministic verification',
        'Agentic Document Processing: extraction with page-level citations',
        'Internal App: agent workspace for your team',
        'External App: agent interface in Slack, Telegram, Discord, email or the community',
        'Client document intake, file organization and a document registry',
        'Slack or Telegram approval gates with citations',
        '30-day hypercare, AI-Native Ops re-score and full ownership of the stack',
      ],
      cta: 'Run the free AI-Native Ops Diagnostics →',
      href: '/diagnostics/ai-native-ops',
    },
    {
      name: '02 // AI-Native Apps',
      badge: 'AI PRODUCT · AI SAAS',
      price: 'Custom',
      meta: 'One-off build + optional retainer',
      body: 'An AI product your clients use, or their agents call directly: MCP tools, AI Plugins, A2A apps or AI Assistants. Custom because it runs long and unattended in its own environment, with the Company Brain as the cog.',
      bestFor: 'Firms with a repeatable document-heavy capability that should be a product, not a project.',
      monthly: 'Subscription quoted in writing: per tenant or usage-based. Optional retainer.',
      popular: false,
      includes: [
        'MCP tool, AI Plugin, A2A app or AI Assistant',
        'Long-running production environment, not a local app',
        'Company Brain as the cog of the product',
        'Scoped permissions, rate limits, idempotency and an audit trail',
        'Agent-to-human or agent-to-agent delivery',
        'Subscription: per tenant or usage-based',
        'Optional retainer for evals, updates and support',
        'Self-serve entry: $250/mo Agentship Intel MCP on Whop',
      ],
      cta: 'Book the App scoping call →',
      href: BOOKING_URL,
    },
  ],
  faqs: [
    { q: 'What is free?', a: 'The diagnostics are free: AI-Native Ops Diagnostics and the AI-Native Website Audit. Each returns a readiness score and a first AI-Native App recommendation.' },
    { q: 'What does $10,000 include?', a: 'The AI-Native Operations build for one department: Company Brain, Company Harness, approval gates, connectors, one internal app and one external app. It is paid as 2 x $5,000, at kickoff and at handoff. Additional departments and apps are quoted in writing.' },
    { q: 'Is the retainer required?', a: 'No. You own the stack at handoff. The $2,500/mo support retainer and the $7,500/mo Partnership are optional, and self-hosting is documented.' },
    { q: 'Why are AI-Native Apps custom?', a: 'An MCP tool, AI Plugin, A2A app or AI Assistant has to run long and unattended. It starts in a separate environment with the Company Brain as the cog, and carries scoped permissions, rate limits, idempotency and an audit trail. That scope is quoted, and it is sold as a subscription, per tenant or by usage.' },
    { q: 'Do you offer success-based pricing?', a: 'Only as a capped discount on the build fee, never as the whole deal. We do not take uncapped upside on your business.' },
    { q: 'Do you price by headcount or seats?', a: 'No. Agents are the users. We scope by apps deployed, agent roles configured and orchestrated token throughput.' },
    { q: 'Do we own the system?', a: 'Yes. 100% of the Company Brain, SKILL.md playbooks and integration code live in your infrastructure. Retainers are optional.' },
  ],
} as const
