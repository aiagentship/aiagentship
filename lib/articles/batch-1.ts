import type { Article } from './types'

// Cornerstone guides written in-house. Batches 2 and 3 follow this pattern.

export const BATCH_1: Article[] = [
  {
    slug: 'what-is-an-agentic-funnel',
    title: 'What Is an Agentic Funnel?',
    description:
      'An agentic funnel converts human buyers while giving AI assistants and agents the structured context to understand, recommend, and act on your offer. Definition, layers, and examples.',
    category: 'Foundations',
    keywords: ['what is an agentic funnel', 'agentic funnel', 'agentic marketing funnel', 'ai agent funnel'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '2 min read',
    answer:
      'An agentic funnel is a demand system built for the AI-first buying era: a conversion-focused website that sells to human buyers, machine-readable context that lets AI assistants understand your company correctly, and optional agent tools that let compatible agents retrieve information or complete pre-authorized actions, with humans approving every sensitive step.',
    takeaways: [
      'Three audiences buy from you now: human decision-makers, AI assistants, and autonomous agents.',
      'The funnel has three layers: conversion design, AI-native context, and agent tool access.',
      'Agents handle qualification, research, and follow-up; humans approve outreach, booking, and payment.',
      'Start with an [agent-readiness audit](/audit), you cannot fix what you have not measured.',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'A traditional marketing funnel assumes a human reads every page. An agentic funnel assumes three readers at once: the person who signs the contract, the AI assistant they ask ("what does this company do?"), and the software agents increasingly used to research vendors, compare pricing, and initiate purchases. Each reader needs a different artifact, persuasive design for humans, structured facts for assistants, scoped tools for agents, and the funnel is only as strong as the weakest one.',
          'The term is not about replacing your website with a conversational agent. It is about rebuilding your web presence so that clarity is the default: consistent positioning, published pricing, discoverable docs, schema that describes your services, and markdown resources like [llms.txt](/guides/llms-txt-guide) that let a model quote you instead of guessing about you.',
        ],
      },
      {
        h2: 'The three layers of an agentic funnel',
        paragraphs: [
          'Every agentic funnel we build has the same three layers. They ship in order: a great site first, context second, tools third, never the reverse.',
        ],
        list: [
          '**Layer 1, Human conversion design.** Premium visual design, sharp positioning, and clean conversion paths. If the site does not convince a human, nothing else matters.',
          '**Layer 2, AI-native context.** Semantic HTML, schema markup, llms.txt, published pricing, FAQ pages, and markdown mirrors of your key pages so AI assistants can retrieve accurate facts.',
          '**Layer 3, Agent tool access.** Optional MCP or WebMCP endpoints that let compatible agents call read-only tools like `get_pricing` or `check_audit_availability`, inside explicit permission boundaries.',
        ],
      },
      {
        h2: 'How an agentic funnel differs from a traditional funnel',
        paragraphs: [
          'A traditional funnel optimizes for sessions: traffic in, form fills out. An agentic funnel optimizes for **understanding**, because the summarizing step now happens in a model, not on your page. If three competitors offer the same service and only one publishes clear pricing, structured FAQs, and a machine-readable service description, that is the one an assistant can summarize without hedging.',
          'The operational difference is what runs between visits. In an agentic funnel, agents assist with lead qualification, research-enriched outreach, intake, booking, and follow-up, while humans approve every sensitive action. The website stays the source of truth; the agents work from it.',
        ],
      },
      {
        h2: 'What an agentic funnel is not',
        paragraphs: [
          'It is not a guarantee of AI citations, rankings, traffic, or leads, no honest vendor can promise those, and [we never claim them](/faq). It is not a conversational agent bolted onto a homepage, and it does not require giving agents the keys to your business. Payments, emails, and record changes always require explicit human approval, authentication, and scoped permissions.',
          'It is also not a rebuild-for-rebuild\'s-sake. Most companies start by auditing what they have: the [free AI-Ready Site Audit](/audit) scores your site on Discovery, Data Quality, and Actionability, then hands you a prioritized fix list. Many fixes are a day of work, robots.txt allowances, missing schema, buried pricing, not a new site.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the free audit to get a baseline score. Fix the priority-1 items yourself using the copy-ready snippets, or have us do it, the [AI-Ready Website Build](/services#agent-ready-build) is scoped on the [pricing page](/pricing) and ships the full layer: design, copy, schema, llms.txt, Company Brain pack, and a 30-day review. Firms with a repeatable sales workflow then add the [agentic funnel itself](/services#agentic-funnel): qualification, booking, and follow-up with approval gates. If you would rather talk it through first, [book 15-minute scoping call](https://cal.com/rajivbhusalapp/scopingcall).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is an agentic funnel the same as an AI conversational agent on my website?',
        a: 'No. A conversational agent is one interface; an agentic funnel is the whole system, conversion-focused design for humans, machine-readable context for AI assistants, and optional scoped tools for agents, plus agent-assisted qualification and follow-up behind human approval gates.',
      },
      {
        q: 'Do agents actually buy from websites?',
        a: 'Agents can retrieve information and complete limited pre-authorized actions today; high-risk actions such as payments still require explicit human approval, authentication, and scoped permissions. The funnel is designed so humans stay in control of sensitive steps.',
      },
      {
        q: 'What does it cost to build an agentic funnel?',
        a: 'The free audit gives you a baseline. An AI-Ready Website Build is scoped on the [pricing page](/pricing) as a project fee; a full multi-page build runs $15,000-$25,000; funnel setup plus a monthly retainer and managed systems are scoped on a design tour session. See the full [pricing page](/pricing).',
      },
    ],
    related: ['agent-ready-website-checklist', 'aeo-vs-seo', 'agentic-funnel-vs-traditional-funnel'],
    cta: 'audit',
  },
]
