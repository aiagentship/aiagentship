import type { Article } from './types'

// Single follow-on guide that batches 2–4 cross-link to but none of them covered.

export const BATCH_5: Article[] = [
  {
    slug: 'get-cited-by-ai-search',
    title: 'How to Get Cited by AI Search',
    description:
      'What AI assistants actually pull from when they cite a source, the six levers that make your site quotable, and how to measure visibility without promising rankings you cannot control.',
    category: 'Playbooks',
    keywords: [
      'how to get cited by ai search',
      'ai citations',
      'get cited by chatgpt',
      'ai search visibility',
      'answer engine optimization',
    ],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '7 min read',
    answer:
      'You get cited by AI search by being the clearest, most retrievable source on a specific question: publish direct answers near the top of each page, back them with structured data and a machine-readable site index, earn mentions from sources models already trust, and keep facts consistent everywhere your company appears. No vendor can guarantee citations — but every one of these levers is measurable and within your control.',
    takeaways: [
      'Models cite what they can retrieve, understand, and trust — in that order.',
      'The six levers: direct answers, structured data, machine-readable indexes, source diversity, factual consistency, and freshness.',
      'Citation share is measurable: track mentions across assistants the same way you track keyword rankings.',
      'Start with the [free audit](/audit) — it scores the exact factors that decide whether a model can quote you.',
    ],
    sections: [
      {
        h2: 'The short answer',
        paragraphs: [
          'AI assistants do not "rank" pages the way search engines do; they retrieve candidate sources, compress them, and decide what to repeat. A citation happens when a model judges a source both **retrievable** (it can fetch or already holds the content) and **reliable** (the claim is stated plainly, attributed, and consistent with what other sources say). Your job is to remove every excuse a model has to hedge, paraphrase vaguely, or cite a competitor instead of you.',
          'That breaks down into six levers. Four are on your site: answer-first copy, structured data, machine-readable indexes like [llms.txt](/guides/llms-txt-guide), and fresh content. Two are off it: mentions on third-party sources models already trust, and factual consistency across every place your company name appears.',
        ],
      },
      {
        h2: 'What models actually pull from',
        paragraphs: [
          'Retrieval happens in layers. First, the assistant decides whether it already knows enough to answer. If not, it searches — its own index, a search partner, or a live fetch of a URL it was given or discovered. Then it reads the page (or a cached version of it) and extracts claims it can attribute.',
          'Three properties of a page make extraction easy: the answer appears in the first few sentences of the section, the claim is self-contained enough to quote without the surrounding paragraph, and the surrounding markup — headings, lists, schema — tells the parser what each block means. See [how AI assistants see your website](/guides/how-ai-assistants-see-your-website) for the parser-level detail.',
        ],
      },
      {
        h2: 'The six levers, in order of impact',
        paragraphs: ['Work these top to bottom. The first three are entirely on your site and ship in a single build cycle.'],
        list: [
          '**Direct answers.** Put a 40–70 word answer to the page’s title question above the fold of every important page, then expand below. Assistants quote answers, not introductions.',
          '**Structured data.** FAQPage, Service, Organization, and Article schema let a parser confirm what a block is without guessing. It does not buy you a citation, but it removes ambiguity — see [schema markup for AI discovery](/guides/schema-markup-for-ai-discovery).',
          '**Machine-readable indexes.** llms.txt, a clean sitemap, an ai-index, and markdown mirrors of key pages mean a fetcher gets facts instead of a JavaScript shell. Start with the [llms.txt guide](/guides/llms-txt-guide).',
          '**Source diversity.** Models corroborate across sources. Directories, podcast transcripts, association listings, and earned press that repeat the same facts give a model independent confirmation.',
          '**Factual consistency.** Pricing, positioning, and service names must match across your site, your social profiles, and third-party listings. One contradiction gives a model a reason to hedge or cite someone else.',
          '**Freshness.** Updated dates, living pricing pages, and a visible publishing cadence signal that the facts are current. Stale pages get passed over when a fresher source exists.',
        ],
      },
      {
        h2: 'What does not work',
        paragraphs: [
          'Keyword stuffing for machines, hidden text, and "AI SEO" packages that promise placement inside ChatGPT or Perplexity are not strategies — they are bets on undocumented behavior that changes without notice. We do not sell them, and [we never guarantee citations, rankings, traffic, or leads](/faq); nobody honestly can.',
          'Neither does a one-off push. Citation share moves the way domain authority moves: through consistent, repeated clarity over months, compounded by each new page that follows the same structure.',
        ],
      },
      {
        h2: 'How to measure it',
        paragraphs: [
          'Treat AI visibility like you treat search console data. Pick 10–20 questions a buyer would ask an assistant ("who does X?", "what does X cost?", "best X for Y"), ask them across the assistants your buyers use, and log whether you are named, what URL is cited, and which competitor appears instead. Repeat monthly — the log, not a single snapshot, is the metric.',
          'On-site, watch fetch behavior in your server logs: which AI crawlers ([GPTBot, ClaudeBot, PerplexityBot and friends](/guides/ai-crawlers-robots-txt)) hit which pages, and whether llms.txt and sitemap requests are climbing. Retrieval is the leading indicator; citations are the lagging one.',
        ],
      },
      {
        h2: 'How to start',
        paragraphs: [
          'Run the [free Agent-Ready Website Audit](/audit) to score your site on Discovery, Data Quality, and Actionability — the same three factors that gate retrieval. Fix the priority-1 items with the copy-ready snippets, or hand the list to us: the [Agent-Ready Website Build](/services#agent-ready-build) starts at $2,500 and ships design, copy, schema, llms.txt, and the Company Brain pack in one pass. Firms that want the whole system — site, context, and agent tools — scope a [full build](/pricing) on a [30-minute strategy call](https://calendly.com/chat-aiagentship/30min).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you guarantee my company gets cited by ChatGPT or Perplexity?',
        a: 'No — and any vendor who does is guessing. Retrieval systems change without notice and no one controls which source a model picks. What we do guarantee is that your site passes every check inside our control: clear answers, complete schema, machine-readable indexes, and consistent facts. Those are the levers that measurably improve the odds.',
      },
      {
        q: 'How long does it take to see AI citations?',
        a: 'Retrieval signals — AI crawler visits, llms.txt fetches, sitemap hits — often appear within weeks of shipping the layer. Citation share itself typically moves over one to three months as sources get re-indexed. Measure monthly with a fixed question set rather than watching day to day.',
      },
      {
        q: 'Is AEO just SEO with a new name?',
        a: 'The mechanics overlap heavily — clear structure, schema, fast retrievable pages — but the target differs: SEO optimizes for a ranked list of links, AEO optimizes for a single synthesized answer that may cite one or two sources. The overlap is why the same build usually serves both. See the full comparison in [AEO vs SEO](/guides/aeo-vs-seo).',
      },
    ],
    related: ['aeo-vs-seo', 'how-ai-assistants-see-your-website', 'llms-txt-guide', 'website-audit-for-ai-readiness'],
    cta: 'audit',
  },
]
