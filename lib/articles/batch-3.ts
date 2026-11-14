import type { Article } from './types'

// Batch 3: commercial and technical guides (MCP, funnels, pricing).

export const BATCH_3: Article[] = [
  {
    slug: 'mcp-for-websites',
    title: 'MCP for Websites: What It Is and When You Need One',
    description:
      'Model Context Protocol lets AI agents call scoped tools on your website. What MCP is, what a website MCP endpoint looks like, and when the cost is justified.',
    category: 'Technical',
    keywords: ['mcp for websites', 'model context protocol website', 'website mcp server', 'mcp endpoint'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '2 min read',
    answer:
      'MCP (Model Context Protocol) is an open standard that lets AI agents discover and call scoped tools on your systems. A website MCP endpoint exposes read-only tools like get_pricing, check_audit_availability, or fetch_case_study behind explicit permission boundaries, so compatible agents can answer questions about your business accurately without guessing. You need one when agents are a real distribution channel for you; most firms start with the context layer (schema, llms.txt) and add MCP later.',
    takeaways: [
      'MCP is a protocol, not a product: an open standard for agents to call scoped tools.',
      'A website MCP endpoint exposes read-only tools (pricing, availability, docs) with explicit permission scopes.',
      'Start with the context layer, schema, llms.txt, published pricing, and add MCP only when agents are a real channel.',
      'Every sensitive action (payments, emails, record changes) stays behind human approval.',
    ],
    sections: [
      {
        h2: 'What MCP is',
        paragraphs: [
          'Model Context Protocol (MCP) is an open standard for connecting AI agents to external systems. An MCP server publishes a list of tools, each with a name, a description, and a typed input schema; an agent that supports the protocol can discover those tools and call them with arguments the server validates. Think of it as an API designed for models instead of for other code: the descriptions are written for an LLM, the inputs are constrained, and the outputs are structured enough to be quoted.',
          'MCP is not a website feature by default. It is a protocol that a server implements. Your website can host that server, on a path, a subdomain, or a separate service, and the tools it exposes can read from the same data your site reads from: pricing, service descriptions, availability, documentation.',
        ],
      },
      {
        h2: 'What "MCP for a website" actually means',
        paragraphs: [
          'In practice, "MCP for a website" means a small set of read-only tools that let a compatible agent answer questions about your business without scraping your pages. A visitor (or an agent acting on their behalf) asks "what does this company charge for a build?" and the agent calls get_pricing instead of guessing from a pricing page that may have changed since training.',
          'The tools are scoped deliberately. A sensible starting set looks like:',
        ],
        list: [
          '`get_services`, service names, one-line descriptions, and starting prices.',
          '`get_pricing`, the full offer ladder with inclusions and best-fit notes.',
          '`check_audit_availability`, whether the free audit is currently accepting new domains.',
          '`fetch_case_study`, anonymized examples by industry or service type.',
          '`get_company_facts`, positioning, industries served, and contact paths.',
        ],
      },
      {
        h2: 'When you need it',
        paragraphs: [
          'Most firms do not need MCP on day one. The context layer, semantic HTML, schema markup, llms.txt, published pricing, and FAQ pages, already lets assistants answer accurately, and it serves human readers too. MCP becomes worth the cost when three conditions hold: agents are a real distribution channel for you (buyers research vendors through assistants), your pricing and service details change often enough that scraping lags behind reality, and you have data an agent cannot reach by fetching a page, availability, inventory, or scoped customer-specific facts.',
          'If those are not true yet, ship the context layer first and revisit. Adding MCP before the context layer is solid is putting a sharper door on a house with no walls.',
        ],
      },
      {
        h2: 'Permissions and safety',
        paragraphs: [
          'The single most important rule: MCP tools on a marketing site are read-only by default. An agent may retrieve facts; it may not send emails, change records, charge cards, or book meetings without a human approving each step. That is not a limitation of the protocol, MCP supports write tools, it is a policy choice, and it is the one that keeps your business out of trouble.',
          'Practical guardrails: scope every tool to the minimum data it needs, authenticate callers where the tool touches anything non-public, log every invocation, and keep a kill switch. Payments, outreach, and any record mutation require explicit human approval, authentication, and scoped permissions, always.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the [free Agent-Ready Website Audit](/audit) to see whether your context layer is solid enough to justify MCP at all, it scores Discovery, Data Quality, and Actionability. If the score is strong and agents are a real channel, scope an endpoint as part of a [Full Agentic Funnel Build](/pricing) ($15,000-$25,000) or a [Managed Agentic Growth System](/pricing) (from $7,500/mo). Either way, start by talking it through on a [30-minute design tour session](https://calendly.com/chat-aiagentship/30min).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is MCP the same as an API?',
        a: 'MCP is an API with conventions aimed at models: tool descriptions written for an LLM, typed input schemas, and structured outputs. Your existing API can usually back an MCP server with a thin adapter layer, you do not need to rebuild your backend.',
      },
      {
        q: 'Does adding MCP get me cited more by AI assistants?',
        a: 'Not directly. MCP helps agents that already support the protocol answer accurately; it does not change whether an assistant retrieves your site in the first place. Retrieval is driven by the context layer, schema, llms.txt, published pricing, clear answers, which should come first.',
      },
      {
        q: 'Can agents use MCP to take actions on my site?',
        a: 'Technically yes, but on a marketing site they should not. Keep tools read-only and require human approval for anything sensitive: emails, payments, bookings, and record changes. That boundary is the whole point of a safe agentic funnel.',
      },
    ],
    related: ['webmcp-explained', 'get-cited-by-ai-search', 'agent-ready-website-checklist'],
    cta: 'booking',
  },
  {
    slug: 'webmcp-explained',
    title: 'WebMCP Explained: Browser-Side Tools for AI Agents',
    description:
      'WebMCP exposes scoped, browser-side tools to AI agents visiting your site. What it is, how it differs from server MCP, and when it is worth shipping.',
    category: 'Technical',
    keywords: ['webmcp', 'web mcp', 'browser mcp', 'in-browser agent tools'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '2 min read',
    answer:
      'WebMCP is the browser-side counterpart to MCP: instead of an agent calling a server, the agent (or an in-page assistant) calls tools running in the visitor’s browser, scoped to that page and that session. It is useful for interactive demos, calculators, and page-specific actions where server calls would be overkill, and it inherits the same rule: read-only by default, human approval for anything sensitive.',
    takeaways: [
      'WebMCP runs tools in the browser, scoped to the page and session.',
      'Use it for interactive demos, calculators, and page-specific read-only actions.',
      'It complements server MCP; it does not replace it.',
      'Same safety rule: read-only by default, approval for sensitive steps.',
    ],
    sections: [
      {
        h2: 'What WebMCP is',
        paragraphs: [
          'WebMCP is the browser-side counterpart to MCP. Where server MCP lets an agent call tools on your backend, WebMCP lets an agent (or an in-page assistant) call tools that run in the visitor’s browser, scoped to the current page and session. The tool has access to what the page already has, rendered data, form state, client-side calculations, without a round trip to your server.',
          'That makes it a good fit for experiences that are already client-side: pricing calculators, interactive demos, configuration builders, and page-specific lookups. It is a poor fit for anything needing authoritative data, authentication, or persistence.',
        ],
      },
      {
        h2: 'WebMCP vs server MCP',
        paragraphs: [
          'The two are complementary, not competing. Server MCP is where the truth lives: pricing, availability, case studies, company facts. WebMCP is where the interaction lives: the calculator the visitor is playing with, the demo they are clicking through, the form they are filling out. A mature site uses both, server MCP for facts, WebMCP for the experience layer.',
          'The difference that matters is trust. Server tools can be authenticated and audited centrally. Browser tools run in an untrusted environment, so they must be treated as hints, not authority, and they should never be the only path to a sensitive action.',
        ],
      },
      {
        h2: 'When it is worth shipping',
        paragraphs: [
          'Ship WebMCP when three things are true: you have a genuinely interactive element on the page (a calculator, a configurator, a live demo), visitors ask questions about that element, and answering those questions server-side would be slow or unnecessary. If your site is mostly text and forms, skip it, schema and llms.txt will do more for you at a fraction of the cost.',
          'Concretely, WebMCP earns its keep on:',
        ],
        list: [
          'Pricing calculators where inputs change the answer in real time.',
          'Interactive product or service demos that run entirely in the browser.',
          'Configuration builders (packages, scopes, tiers) that visitors share.',
          'Page-specific lookups that do not need authoritative backend data.',
        ],
      },
      {
        h2: 'Safety and limits',
        paragraphs: [
          'The same rule applies: read-only by default, human approval for anything sensitive. Browser tools cannot be trusted with secrets, payments, or record changes, and they should not be the only confirmation of a high-risk action. Treat WebMCP as an experience enhancement, not a control plane.',
          'Also accept its limits honestly: not every agent supports it, and the standard is still settling. Build it so the page works perfectly without it, and never make a conversion depend on an agent being present.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Most firms should not start here. Start with the [free audit](/audit) and the context layer; if your site scores well and you have a real interactive element worth exposing, WebMCP becomes a line item in a [Full Agentic Funnel Build](/pricing). Talk scope on a [30-minute design tour session](https://calendly.com/chat-aiagentship/30min).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is WebMCP a replacement for server MCP?',
        a: 'No. They cover different layers: server MCP for authoritative facts, WebMCP for in-browser interaction. A site that needs both uses both; a site that needs neither should skip both and invest in the context layer first.',
      },
      {
        q: 'Does WebMCP work in every browser and for every agent?',
        a: 'No. Support varies by browser and by agent, and the standard is still settling. Build the page so it works fully without WebMCP, and treat any agent enhancement as progressive enhancement rather than a dependency.',
      },
      {
        q: 'Is WebMCP safe to ship on a public site?',
        a: 'Yes, if you follow the read-only rule and expose no secrets, payments, or record changes. Browser code is public by definition, so anything shipped through WebMCP must be safe for anyone to see and call.',
      },
    ],
    related: ['mcp-for-websites', 'how-ai-assistants-see-your-website', 'get-cited-by-ai-search'],
    cta: 'booking',
  },
  {
    slug: 'agentic-funnel-vs-traditional-funnel',
    title: 'Agentic Funnel vs Traditional Funnel',
    description:
      'A traditional funnel optimizes for sessions and form fills. An agentic funnel optimizes for understanding and agent-assisted execution. Side-by-side comparison with honest limits.',
    category: 'Foundations',
    keywords: ['agentic funnel vs traditional funnel', 'traditional marketing funnel', 'ai funnel comparison'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '2 min read',
    answer:
      'A traditional funnel optimizes for sessions: traffic in, form fills out, humans do the rest. An agentic funnel optimizes for understanding, because the summarizing step now happens in a model, and adds agent-assisted qualification, research-enriched outreach, intake, booking, and follow-up behind human approval gates. The website stays the source of truth; agents work from it. Most firms start by auditing and fixing the context layer, not by replacing the funnel.',
    takeaways: [
      'Traditional funnels optimize for sessions and form fills; agentic funnels optimize for understanding and execution.',
      'The summarizing step now happens in a model, so clarity and machine-readable context are the new conversion levers.',
      'Agents assist qualification, outreach, intake, booking, and follow-up; humans approve every sensitive step.',
      'Start with an audit of the context layer before replacing anything.',
    ],
    sections: [
      {
        h2: 'The one-line difference',
        paragraphs: [
          'A traditional marketing funnel assumes a human reads every page and a human does every follow-up. An agentic funnel assumes three readers, the buyer, the AI assistant they ask, and the software agents increasingly used to research vendors, and adds agent-assisted execution between visits, with humans approving every sensitive step. The website stays the source of truth; the agents work from it.',
          'The shift is not "replace your funnel with AI." It is "make your funnel legible to models, then let agents do the repetitive parts."',
        ],
      },
      {
        h2: 'Side by side',
        paragraphs: ['The same stages, read through two different lenses.'],
        list: [
          '**Traffic.** Traditional: SEO and ads drive sessions. Agentic: sessions plus AI-assistant mentions and agent retrieval, driven by the context layer (schema, llms.txt, published pricing).',
          '**Engagement.** Traditional: visitors read pages. Agentic: visitors read pages AND assistants summarize them, so answer-first copy and structured data decide what gets repeated.',
          '**Qualification.** Traditional: form fills plus human SDR triage. Agentic: agent-assisted qualification against your criteria, with a human approving outreach.',
          '**Outreach.** Traditional: templated sequences. Agentic: research-enriched outreach drafted by agents, approved by humans.',
          '**Booking.** Traditional: manual calendar links. Agentic: booking automation routed to your calendar, still gated by human approval where it matters.',
          '**Follow-up.** Traditional: human cadence. Agentic: agent-assisted follow-up with humans in the loop on sensitive steps.',
          '**Measurement.** Traditional: sessions, conversions, CAC. Agentic: those plus retrieval signals (AI crawler visits, llms.txt fetches) and citation share.',
        ],
      },
      {
        h2: 'What an agentic funnel is not',
        paragraphs: [
          'It is not a guarantee of AI citations, rankings, traffic, or leads, no honest vendor can promise those, and [we never claim them](/faq). It is not a chatbot bolted onto a homepage, and it does not require handing agents the keys to your business. Payments, emails, and record changes always require explicit human approval, authentication, and scoped permissions.',
          'It is also not a reason to throw away a funnel that works. If your traditional funnel converts, keep it and add the context layer on top; the agents then have something worth working from.',
        ],
      },
      {
        h2: 'How to decide which you need',
        paragraphs: [
          'Three questions, in order. Do AI assistants already discuss your category (search a few of your buyer questions and see)? Is your pricing and service detail consistent and published? Do you have a repeatable sales or research workflow an agent could assist with? A "yes" to all three makes the agentic funnel a strong fit; a "no" to the first two means fix the context layer first, the [free audit](/audit) tells you where you stand.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the [free Agent-Ready Website Audit](/audit) to score your context layer. Fix the priority-1 items yourself, or hand them to us with the [Agent-Ready Website Build](/services#agent-ready-build) (from $2,500). Firms with a repeatable sales or research workflow then add the [Agentic Funnel](/pricing) (from $5,000 setup plus a $3,000-$7,500/mo retainer). Scope it on a [30-minute design tour session](https://calendly.com/chat-aiagentship/30min).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I add an agentic layer to my existing funnel?',
        a: 'Yes, that is the common path. Keep the funnel that converts, add the context layer (schema, llms.txt, published pricing, answer-first copy), and layer agent-assisted qualification and follow-up on top with human approval gates. No rebuild required.',
      },
      {
        q: 'Do I need a new website to run an agentic funnel?',
        a: 'Not necessarily. Many firms start with a retrofit of the existing site. A full rebuild makes sense when the information architecture, messaging, or conversion paths are the bottleneck, the audit will tell you which.',
      },
      {
        q: 'How is this different from marketing automation?',
        a: 'Marketing automation runs fixed rules on known contacts. An agentic funnel adds retrieval and reasoning: agents research, qualify, and draft against your criteria, with humans approving sensitive steps. The two complement each other rather than replace each other.',
      },
    ],
    related: ['what-is-an-agentic-funnel', 'aeo-vs-seo', 'how-much-does-an-ai-native-website-cost'],
    cta: 'audit',
  },
  {
    slug: 'how-much-does-an-ai-native-website-cost',
    title: 'How Much Does an AI-Native Website Cost?',
    description:
      'Realistic price ranges for an AI-native website, retrofit, full build, and managed system, plus what drives the cost and how to avoid overpaying.',
    category: 'Playbooks',
    keywords: ['how much does an ai website cost', 'ai native website cost', 'agent ready website price', 'ai website pricing'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '2 min read',
    answer:
      'An AI-native website ranges from a $2,500 retrofit of an existing site up to $15,000-$25,000 for a full multi-page build, with managed systems from $7,500/mo. The cost is driven by page count, whether you need MCP integration, and how much messaging and positioning work is required. Start free with the audit to find out whether you need a retrofit or a rebuild at all.',
    takeaways: [
      'Retrofit of an existing site: from $2,500 as a project fee.',
      'Full multi-page build: $15,000-$25,000.',
      'Agentic funnel layer: from $5,000 setup plus $3,000-$7,500/mo.',
      'Managed system: from $7,500/mo. Start free with the audit to size it.',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'An AI-native (agent-ready) website is a conversion-focused site plus the structured content, schema, and machine-readable layer that make it legible to AI assistants and agents. Pricing depends on scope, not on a single "AI premium." The honest ranges we quote: a retrofit of an existing site from $2,500; a full multi-page build at $15,000-$25,000; an agentic funnel layer from $5,000 setup plus a $3,000-$7,500/mo retainer; and a managed system from $7,500/mo. The free audit tells you which tier you actually need before you spend anything.',
        ],
      },
      {
        h2: 'What drives the cost',
        paragraphs: ['Four variables move the price more than anything else.'],
        list: [
          '**Page count and information architecture.** A five-page services site is a different job from a thirty-page site with docs, pricing, and case studies.',
          '**Messaging and positioning.** If your offer and audience are already sharp, the build is mostly execution. If they are not, the workshop and rewrite are a real chunk of the cost.',
          '**MCP and agent integration.** Server-side MCP endpoints, the Company Brain pack, and agent tooling add scope and are usually the difference between a build and a full build.',
          '**Content migration.** Moving and rewriting existing content is often the hidden cost; greenfield copy is cheaper than untangling legacy pages.',
        ],
      },
      {
        h2: 'The four tiers, plainly',
        paragraphs: ['What each tier buys, in the words we use on the pricing page.'],
        list: [
          '**Agent-Ready Website Build or Retrofit, from $2,500 (project fee, 2-4 weeks).** Conversion-focused design (new build or retrofit), structured content and schema, clean information architecture, machine-readable service pages, agent-friendly docs and FAQs, messaging rewrite, llms.txt, Company Brain pack, optional MCP/WebMCP enhancement, and a 30-day post-launch AI visibility review.',
          '**Full Agentic Funnel Build, $15,000-$25,000 (multi-page).** Everything above plus multi-page architecture and conversion paths, the full Company Brain pack, a server-side MCP endpoint wired to approved business data, content migration and messaging workshop, and a 30-day plus 60-day review.',
          '**Agentic Funnel, from $5,000 setup (plus $3,000-$7,500/mo retainer).** Agent-assisted lead qualification, research-enriched outreach, intake workflow, booking automation, follow-up sequences, and human approval on every sensitive step.',
          '**Managed Agentic Growth System, from $7,500/mo.** Website plus funnel operating as one system, recurring agent workflow execution and monitoring, reporting, continuous iteration, and governance.',
        ],
      },
      {
        h2: 'How to avoid overpaying',
        paragraphs: [
          'Three rules. First, do not buy a full build when a retrofit will do, the audit tells you which. Second, do not buy MCP before the context layer is solid; it is the most common upsell that delivers nothing. Third, do not let anyone quote a single "AI website" price without a scope; if they will not break it down, the number is a guess. We scope everything in writing before a contract, on a [30-minute design tour session](https://calendly.com/chat-aiagentship/30min).',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the [free Agent-Ready Website Audit](/audit) first, it scores your site in about 30 seconds and hands you a prioritized fix list with copy-ready code. Many of the highest-impact fixes (robots.txt allowances, missing schema, buried pricing) are a day of work, not a new site. If the audit shows a rebuild is warranted, book a [30-minute design tour session](https://calendly.com/chat-aiagentship/30min) and we will send a written scope with pricing, no obligation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a cheaper DIY option?',
        a: 'Yes, the audit is free and includes copy-ready code for the priority fixes. A technically comfortable team can ship the context layer (schema, llms.txt, published pricing, answer-first copy) in a few days. We are happy to review the result on a design tour session.',
      },
      {
        q: 'Do you charge for the design tour session?',
        a: 'No. The 30-minute design tour session is free. We review your audit results, confirm which engagement fits, and send a written scope with pricing, no obligation.',
      },
      {
        q: 'What if my site scores well already?',
        a: 'Then you probably do not need a build. The managed tier or a one-off consulting engagement may be the better fit, and the audit will point at the specific gaps worth spending on. We would rather tell you that than sell you a rebuild.',
      },
    ],
    related: ['what-is-an-agentic-funnel', 'agentic-funnel-vs-traditional-funnel', 'agent-ready-website-checklist'],
    cta: 'audit',
  },
]
