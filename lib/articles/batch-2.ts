import type { Article } from './types'

// Batch 2: discovery-layer guides (llms.txt, AI crawlers, schema, crawl-to-citation).

export const BATCH_2: Article[] = [
  {
    slug: 'llms-txt-guide',
    title: 'llms.txt: How to Create One (With a Template)',
    description:
      'llms.txt is a curated markdown file at your site root for AI clients. What it is, when it helps, a copy-ready template, and honest limits on its impact.',
    category: 'Foundations',
    keywords: ['llms.txt', 'llms.txt template', 'how to write llms.txt', 'what is llms.txt'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '6 min read',
    answer:
      'llms.txt is a markdown file at your site root that gives compatible AI clients a curated map of your most important pages. It does not change rankings and no study shows a measured citation lift — adoption is roughly 10% of sites. Ship it as curation and preparedness for clients that read it, never as an SEO hack.',
    takeaways: [
      'llms.txt is a plain markdown file at `/llms.txt` that lists your canonical pages with one-line descriptions.',
      'Adoption is roughly 10% of sites and there is no measured citation or ranking impact — treat it as preparedness, not an SEO lever.',
      'Structure it as one H1, a two-sentence blockquote, then sections linking to company, services, pricing, FAQ, security, and contact.',
      'A stale file teaches clients the wrong things about you — publish it only if someone will maintain it.',
      'The [Agent-Ready Website Audit](/audit) checks this layer along with roughly 40 others.',
    ],
    sections: [
      {
        h2: 'What llms.txt is',
        paragraphs: [
          "llms.txt is a plain markdown file served at your site's root — `example.com/llms.txt` — that lists your most important pages with one-line descriptions. It is a companion to robots.txt, not a replacement: robots.txt tells crawlers what they may fetch, while llms.txt tells compatible clients which pages are canonical and worth reading first. No web standard requires the file, and no AI system is obligated to look for it.",
          'Because it is ordinary markdown, it loads instantly, survives JavaScript failures, and can be read by any client that understands the format — a model, an agent, a summarizer, or a person. It sits alongside the layers most sites already have: robots.txt for access, sitemap.xml for URL discovery, and JSON-LD schema for entity facts. llms.txt adds one thing those do not: a curated reading order with context.',
          'The cost of trying it is close to zero: a file of a few hundred bytes, no effect on page speed, and removal is a single delete. That low cost is exactly why the honest framing matters — it is easy to publish one on a Friday and mistake the activity for a result.',
        ],
      },
      {
        h2: 'When it helps — and the honest limits',
        paragraphs: [
          'llms.txt earns its keep when a site is deep enough that a visitor would benefit from curation. A services firm with a dozen core pages, published pricing, an FAQ, a security page, and a knowledge base is the ideal candidate: a client landing on the root gets a guided map instead of guessing from navigation menus, and it gets that map on the first request, before any crawling happens.',
          'The honest framing matters more than the file. Adoption sits at roughly 10% of sites, and there is no measured citation or ranking impact from publishing one — no published study shows that adding llms.txt changes how often assistants cite you or send traffic. Ship it as preparedness and curation: cheap to write, trivial to maintain, useful to any client that reads it, and neutral for clients that do not. Never ship it as an SEO hack or report it as a traffic lever.',
          'llms.txt is a good fit when:',
        ],
        list: [
          'Your site has **more than a handful of core pages** and buyers need a guided path through them.',
          '**Pricing, FAQ, and service pages exist** but sit three clicks from the homepage.',
          '**AI assistants already discuss your category** and you want canonical pages surfaced, not just the homepage.',
          '**You publish guides, docs, or a knowledge base** worth pointing clients toward.',
          'It is low value for a **single-page brochure site** with one offer and one contact form.',
        ],
      },
      {
        h2: 'A template you can copy',
        paragraphs: [
          'Keep it under one screen. The file is a map, not a mirror of your site — the depth belongs on the pages it links to. This structure works for most services firms:',
          '`# Company Name — services, pricing, and resources`',
          '`> Who you are and who you serve, in one or two sentences.`',
          '`## Company`',
          '`- [About](/about) — team, story, and how you work.`',
          '`## Services`',
          '`- [Core service](/services) — what it is, who it is for, and what it costs.`',
          '`## Pricing`',
          '`- [Pricing](/pricing) — packages and starting prices.`',
          '`## FAQ`',
          '`- [FAQ](/faq) — answers to the questions buyers ask most.`',
          '`## Security`',
          '`- [Security](/security) — data handling, access, and compliance.`',
          '`## Contact`',
          '`- [Book a call](https://calendly.com/chat-aiagentship/30min) — a 30-minute strategy call.`',
          'Two rules keep it useful. **One line per link**, written as a neutral description of what the page contains rather than marketing copy. And **canonical URLs only** — point at the page you want described, not a campaign landing page that will be gone next quarter.',
        ],
      },
      {
        h2: 'How to generate and maintain it',
        paragraphs: [
          'No tooling required; a competent writer can produce a useful file in about thirty minutes:',
          'Maintenance is the part people skip. A stale llms.txt — links to retired pages, old pricing, a superseded service name — teaches clients the wrong things about you, which is worse than teaching them nothing. If nobody will own the quarterly review, do not publish the file: a small, correct map beats a large, wrong one.',
        ],
        list: [
          '**Inventory the pages that matter.** Core services, pricing, FAQ, about, security, contact — usually a dozen URLs or fewer.',
          '**Write the H1 and blockquote first.** If you cannot describe the company in two sentences, that is a positioning problem to fix before writing the file.',
          '**Group links under H2 sections** and add one neutral description per link.',
          '**Save it at `/llms.txt`** and confirm it returns HTTP 200 with a `text/markdown` or `text/plain` content type.',
          '**Reference it from `robots.txt`** in a comment, so operators and crawlers that read robots.txt can find the file.',
          '**Review it quarterly** and whenever a canonical page moves, a service is renamed, or pricing changes.',
        ],
      },
      {
        h2: 'Where it fits in an agent-ready site',
        paragraphs: [
          'llms.txt is the top layer of an agent-ready site, not the foundation. What matters more is underneath: semantic HTML that carries the real content, JSON-LD that names your entities (see [schema markup for AI discovery](/guides/schema-markup-for-ai-discovery)), an accessible robots.txt, and pages deep enough to summarize. A map to a city that does not exist helps no one.',
          "The [Agent-Ready Website Audit](/audit) checks exactly this stack — Discovery, Data Quality, and Actionability across roughly 40 checks — and returns a prioritized fix list with copy-ready code, including whether an llms.txt exists and whether its links still resolve. If that list is longer than your team's bandwidth, the [Agent-Ready Website Build](/services#agent-ready-build) starts at $2,500 and ships the whole layer; full multi-page builds run $15,000–$25,000 — see [pricing](/pricing) for the range.",
          'One honest limit: none of this guarantees a citation, a ranking, or a visitor. It removes the mechanical friction between your content and the systems that read it, which is the only part you control.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does llms.txt improve my rankings or AI citations?',
        a: 'No measured impact exists: adoption is roughly 10% of sites and no published study links llms.txt to citation or ranking changes. Treat it as curation and preparedness — it helps compatible clients find the right pages quickly and is neutral for clients that ignore the file entirely.',
      },
      {
        q: 'How is llms.txt different from robots.txt and sitemap.xml?',
        a: 'robots.txt controls what crawlers may fetch, sitemap.xml lists URLs for crawl discovery, and llms.txt is a curated summary of your most important pages written for language-model clients. They serve different readers and work best together; adding llms.txt never replaces the other two.',
      },
      {
        q: 'How long should an llms.txt file be?',
        a: 'One screen is the target: a single H1, a two-sentence blockquote, and sections linking to your canonical pages with one-line descriptions each. Most services firms fit comfortably on one screen. Depth belongs on the pages themselves, not in the file.',
      },
      {
        q: 'Do I need a developer to create llms.txt?',
        a: 'No. It is plain markdown, so anyone can write it in about thirty minutes; the only technical step is placing it at your site root so it returns HTTP 200. Our audit flags whether the file exists and whether the pages it links to still resolve.',
      },
    ],
    related: ['agent-ready-website-checklist', 'ai-crawlers-robots-txt', 'how-ai-assistants-see-your-website'],
    cta: 'audit',
  },
  {
    slug: 'ai-crawlers-robots-txt',
    title: 'AI Crawlers and robots.txt: GPTBot, ClaudeBot, PerplexityBot, and Google-Extended',
    description:
      'What GPTBot, ClaudeBot, PerplexityBot, and Google-Extended each do, plus a copy-ready robots.txt that allows the major AI crawlers while keeping bad bots out.',
    category: 'Technical',
    keywords: ['GPTBot robots.txt', 'allow AI crawlers', 'ai bots robots.txt', 'should I block GPTBot'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '7 min read',
    answer:
      "Nine user-agents cover most AI traffic: GPTBot, OAI-SearchBot, and ChatGPT-User for OpenAI; ClaudeBot and anthropic-ai for Anthropic; PerplexityBot for Perplexity; Google-Extended for Gemini; Applebot-Extended for Apple; and CCBot for Common Crawl. Allow them unless you have a specific reason not to: blocking does not affect Google rankings, but it does opt your site out of that ecosystem's understanding.",
    takeaways: [
      'AI crawlers do three different jobs: training, index retrieval, and live browsing — decide per user-agent, not for all bots at once.',
      'Blocking is a clean opt-out from an ecosystem\'s understanding of you; it does not change how Google ranks your pages.',
      'Allow the major AI user-agents, keep abusive scrapers disallowed, and put a conservative `User-agent: *` group last.',
      'Verify with logs: watch for AI user-agent strings and confirm your robots.txt returns what you expect to crawler user-agents.',
      'The [free audit](/audit) checks AI crawler access as part of its roughly 40 checks.',
    ],
    sections: [
      {
        h2: 'The AI user-agents worth knowing',
        paragraphs: [
          'Every major AI provider publishes at least one crawler, and the jobs are not interchangeable. The distinction that matters is **training versus retrieval versus live browsing**: training crawlers collect data for model training, retrieval crawlers build the index an assistant queries, and browsing agents fetch a page live because a user asked for it right now.',
          "Providers rename and re-role these agents periodically, so treat this list as current-but-provisional and check each provider's crawler documentation before you make blocking a policy. The pattern, though, is stable: one agent for training, one for retrieval, sometimes one for live fetch.",
        ],
        list: [
          "**GPTBot** — OpenAI's crawler for training data. **OAI-SearchBot** — indexes pages for ChatGPT's search answers. **ChatGPT-User** — fetches a page live when a user asks ChatGPT to open it.",
          "**ClaudeBot** — Anthropic's training crawler. **anthropic-ai** — retrieves content for Claude's responses.",
          "**PerplexityBot** — builds the index behind Perplexity's cited answers.",
          "**Google-Extended** — the standalone control for Gemini apps' training and grounding; Google documents that it does not affect Search ranking.",
          "**Applebot-Extended** — opts your content out of Apple Intelligence training and related model improvement.",
          "**CCBot** — Common Crawl's crawler; its open dataset feeds many AI labs.",
        ],
      },
      {
        h2: 'What blocking actually costs you',
        paragraphs: [
          "robots.txt blocking is a clean opt-out. A compliant crawler reads the rule, skips your pages, and your content stays out of that provider's training data and index. The cost is symmetric and easy to underestimate: if your site is blocked, an assistant drawing on that ecosystem cannot describe your pricing, recommend your service, or cite your pages — it will answer from competitors who left the door open.",
          "Allowing the crawlers is equally safe for classic search. Per [Google's documentation on AI features and Search](https://developers.google.com/search/docs/appearance/ai-features), Google-Extended is a separate control that does not affect your search ranking either way, and the other AI agents are not search crawlers at all. So the decision is about **visibility inside AI products**, not about SEO points. Firms that sell expertise usually want to be understood by as many ecosystems as possible; publishers fighting content scraping may block selectively. Both positions are defensible — the failure mode is deciding by default instead of on purpose.",
        ],
      },
      {
        h2: 'A copy-ready robots.txt that allows AI crawlers',
        paragraphs: [
          'This snippet allows the major AI crawlers while keeping abusive scrapers out. Structure matters: one shared allow group, then your deny rules for known bad actors, then a conservative wildcard group last.',
          '`User-agent: GPTBot`',
          '`User-agent: OAI-SearchBot`',
          '`User-agent: ChatGPT-User`',
          '`User-agent: ClaudeBot`',
          '`User-agent: anthropic-ai`',
          '`User-agent: PerplexityBot`',
          '`User-agent: Google-Extended`',
          '`User-agent: Applebot-Extended`',
          '`User-agent: CCBot`',
          '`Allow: /`',
          '`User-agent: AhrefsBot`',
          '`User-agent: SemrushBot`',
          '`User-agent: MJ12bot`',
          '`Disallow: /`',
          '`User-agent: *`',
          '`Allow: /`',
          '`Disallow: /admin`',
          '`Disallow: /account`',
          'Merge it into your existing file rather than replacing it — keep your current security, staging, and parameter rules. Consecutive `User-agent` lines share the directives that follow them, which is what keeps this file readable. Then test it: request `/robots.txt` with a crawler user-agent and confirm the rules you expect come back.',
        ],
      },
      {
        h2: 'How to verify with logs',
        paragraphs: [
          'Rules on paper are not verification. These checks take about ten minutes:',
          'None of these checks predicts citations or traffic — they confirm access, which is only the first step of the pipeline. What happens after retrieval depends on comprehension and clarity further down the line.',
        ],
        list: [
          '**Fetch as the bot.** Request `/robots.txt` with a `User-Agent: GPTBot` header (curl works) and read what comes back, then repeat for one or two other agents.',
          '**Watch server or CDN logs** for hits carrying the AI user-agent strings. A `GPTBot` request in the log proves the allow rule works — and a request while it is disallowed tells you the crawler is ignoring robots.txt, which is worth knowing.',
          '**Check referral sources** in analytics for chatgpt.com, perplexity.ai, or claude.ai. Referrals are a downstream signal that retrieval happened, not a guarantee of future traffic.',
          '**Re-test after every robots.txt edit.** A wildcard group in the wrong place silently re-blocks everything above it.',
        ],
      },
      {
        h2: 'What the audit checks',
        paragraphs: [
          'The [free audit](/audit) checks exactly this: whether AI user-agents are allowed or blocked, whether robots.txt returns correctly to crawler user-agents, and how that interacts with your sitemap and schema. Scoring is Discovery 40% / Data Quality 40% / Actionability 20% across roughly 40 checks, and the output is a prioritized fix list with copy-ready code — robots.txt snippets included.',
          'If you want the reasoning behind the checks first, start at the [guides hub](/guides); if you would rather talk it through, [book a 30-minute call](https://calendly.com/chat-aiagentship/30min).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I block GPTBot on my website?',
        a: 'Only if you specifically do not want OpenAI to crawl your content for training or retrieval. Blocking is a clean opt-out with no effect on Google rankings, but it also means assistants in that ecosystem cannot retrieve your pages to describe or cite you. Most services firms allow it and keep abusive scrapers blocked instead.',
      },
      {
        q: 'Do AI crawlers affect my SEO rankings?',
        a: 'No — these are not search crawlers. Google documents that Google-Extended, its control for Gemini training and grounding, does not affect Search ranking; see [Google\'s AI features documentation](https://developers.google.com/search/docs/appearance/ai-features). Allowing or blocking AI bots changes your visibility inside AI products, not your position in search results.',
      },
      {
        q: 'How do I know if an AI bot is visiting my site?',
        a: 'Check server or CDN logs for the user-agent strings — GPTBot, ClaudeBot, PerplexityBot — and confirm your robots.txt rules are what you think by fetching the file with that user-agent. Analytics referral data from chatgpt.com or perplexity.ai shows downstream visits. Neither tells you whether you will be cited next week.',
      },
      {
        q: 'What is the difference between GPTBot, OAI-SearchBot, and ChatGPT-User?',
        a: 'GPTBot collects content for training, OAI-SearchBot builds the index behind ChatGPT\'s search answers, and ChatGPT-User fetches a page live when a user asks ChatGPT to open it. Blocking one does not block the others, so make the decision per user-agent rather than for OpenAI as a whole.',
      },
    ],
    related: ['llms-txt-guide', 'how-ai-assistants-see-your-website', 'website-audit-for-ai-readiness'],
    cta: 'audit',
  },
  {
    slug: 'schema-markup-for-ai-discovery',
    title: 'Schema Markup for AI Discovery: The JSON-LD Types That Matter',
    description:
      'Which JSON-LD types help AI systems resolve your entity — Organization, Service, FAQPage — with a copy-ready example and the mistakes that void it.',
    category: 'Technical',
    keywords: ['schema markup for AI', 'JSON-LD for AI search', 'structured data for AI assistants', 'schema markup for services'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '6 min read',
    answer:
      'JSON-LD is structured data that names your entities for machines: who you are (Organization), what you sell (Service), and what buyers ask (FAQPage). It helps AI systems resolve your business to a consistent fact set instead of guessing. Start with those three — but schema must mirror visible page content, and schema alone is not a strategy.',
    takeaways: [
      'JSON-LD states your facts in a vocabulary machines already share, which reduces ambiguity when a system resolves your entity.',
      'For a services firm, ship **Organization**, **Service**, and **FAQPage** first — identity, offer, and buyer questions.',
      'Schema must mirror visible page content exactly; hidden or mismatched FAQs violate guidelines and get ignored or penalized.',
      'Schema alone is not a strategy — clarity of content is, and schema makes that clarity machine-legible.',
      'The [audit](/audit) scores structured data under Data Quality; [AEO vs SEO](/guides/aeo-vs-seo) covers the wider picture.',
    ],
    sections: [
      {
        h2: 'Why JSON-LD helps machines',
        paragraphs: [
          'When a model reads your homepage it has to infer the basics: company name, category, location, services, price range, who to contact. JSON-LD removes the inference. It is a JSON block embedded with `<script type="application/ld/json">` in the page, stating facts in a vocabulary machines already share — schema.org — so the same information is available whether the reader is a search engine, an assistant resolving an entity, or an agent building a vendor list.',
          'The benefit is **resolution, not magic**. Structured data does not rank you and does not, by itself, get you cited. It reduces ambiguity at the moment a system decides what your business is and which claims belong to you — and ambiguity is exactly what makes an assistant hedge, merge you with a competitor, or leave you out of the answer.',
          'The type list is long, but the ranking for AI discovery is short:',
        ],
        list: [
          '**Organization** — name, logo, URL, contact points, and `sameAs` links to your profiles. This is your entity record; without it every other type floats.',
          '**Service** — one per core offering: name, provider, area served, and a description that matches your page copy.',
          '**FAQPage** — question and answer pairs that mirror the visible FAQ block on the page.',
          '**WebSite** — site name and identity. Low effort, useful context.',
          '**WebPage and BreadcrumbList** — help a system place a page inside your site hierarchy.',
          '**Article or BlogPosting** — for guides and posts: headline, author, `datePublished`, and `dateModified`.',
          '**Product or Offer** — only if you sell a defined item with a price; not for intangible services without a concrete offer.',
        ],
      },
      {
        h2: 'What to implement first',
        paragraphs: [
          'Order of operations matters more than volume. If you implement three things, implement **Organization** on the homepage, **Service** on each core offer page, and **FAQPage** wherever you have a visible FAQ block. That covers identity, offer, and buyer questions — the three facts an assistant needs before it can describe you accurately.',
          'Then expand along the same rule: one type per page, describing only what that page shows. A `Service` block belongs on the service page, not repeated on every URL. A `FAQPage` block belongs under questions a visitor can actually read without clicking anything. Sites that spray one `WebPage` full of everything from the rest of the site are describing a page that does not exist.',
        ],
      },
      {
        h2: 'A compact Organization example',
        paragraphs: [
          'Drop this into the `<head>` of your homepage, then replace every value:',
          '`{`',
          '`  "@context": "https://schema.org",`',
          '`  "@type": "Organization",`',
          '`  "name": "Your Company",`',
          '`  "url": "https://example.com",`',
          '`  "logo": "https://example.com/logo.png",`',
          '`  "description": "One sentence on what you do and for whom.",`',
          '`  "contactPoint": { "@type": "ContactPoint", "contactType": "sales", "email": "hello@example.com" },`',
          '`  "sameAs": ["https://www.linkedin.com/company/yourcompany"]`',
          '`}`',
          'Then add a `Service` block to each service page and a `FAQPage` block to your FAQ page, reusing the same identifiers. Every value must be **byte-identical to what the page shows**: if the visible copy says `$2,500`, the schema says `$2,500` — not `$2500` and not "from $2500".',
        ],
      },
      {
        h2: 'The rules that keep schema honest',
        paragraphs: [
          'Structured data is a formal claim about your page, and mismatched claims are treated as spam signals. The failures we see most often:',
          'The operating rule is simple: **the page is the source of truth, and the schema describes it**. Google\'s [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) frames it the same way — structured data helps systems understand your content, but it is one input among many, not a ranking switch.',
        ],
        list: [
          '**Schema for invisible content** — FAQ answers that exist in JSON-LD but never appear on the page. This violates guidelines and can trigger manual actions.',
          '**Mismatched FAQs** — the page shows four questions, the schema shows seven, or the wording differs enough that they are not the same questions.',
          '**Copy-paste identity** — Organization data carrying another firm\'s `sameAs` links or a generic description borrowed from a competitor.',
          '**Stale dates** — `dateModified` frozen at launch while the page changed three times since.',
          '**Everything on one page** — services from across the site stuffed into a single homepage block.',
        ],
      },
      {
        h2: 'Schema is not a strategy',
        paragraphs: [
          'Honest limit: perfect JSON-LD on an unclear message changes nothing. We have seen flawless schema on sites whose positioning is mush — three service names that mean the same thing, pricing hidden behind a contact form, claims that contradict the homepage. Machines resolve entities; they do not fix your message. Clarity of content is the strategy, and schema is how you make that clarity machine-legible.',
          'Run the [audit](/audit) to see whether your schema exists, matches the visible copy, and covers Organization, Service, and FAQPage — it feeds the Data Quality score, alongside roughly 40 other checks and a prioritized fix list. For the wider picture, [AEO vs SEO](/guides/aeo-vs-seo) explains what structured data does and does not move, and this layer ships as part of our [services](/services).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does schema markup get me cited by AI assistants?',
        a: 'No evidence shows that schema alone produces citations. It helps systems resolve your entity and read your facts without guessing, which removes one source of error — whether you are cited still depends on content depth, clarity, and relevance to the question being asked.',
      },
      {
        q: 'Which schema type should a services firm add first?',
        a: 'Organization on the homepage, then Service on each core offer page, then FAQPage wherever you have a visible FAQ block. Those three cover identity, offer, and buyer questions, which are the facts an assistant needs to describe you accurately.',
      },
      {
        q: 'Can I put FAQ schema on a page without a visible FAQ?',
        a: 'No. Search guidelines require that marked-up content be visible on the page, and hidden or mismatched FAQs are a common reason for manual actions. Put the questions and answers on the page first, then mirror them exactly in the JSON-LD.',
      },
      {
        q: 'How is JSON-LD different from meta tags?',
        a: 'Meta tags carry a few flat fields — title, description — while JSON-LD expresses relationships: a company provides a service, a service has an area served, an article has an author and dates. It is richer, but it must still match what the page says in visible text.',
      },
    ],
    related: ['aeo-vs-seo', 'how-ai-assistants-see-your-website', 'agent-ready-website-checklist'],
    cta: 'audit',
  },
  {
    slug: 'how-ai-assistants-see-your-website',
    title: 'How AI Assistants See Your Website (From Crawl to Citation)',
    description:
      'The four steps between your site and an AI answer — crawler access, retrieval, comprehension, and citation — and what degrades each one.',
    category: 'Foundations',
    keywords: ['how does chatgpt see my website', 'how ai assistants browse the web', 'how ai chooses what to cite'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '7 min read',
    answer:
      'AI assistants see your site in four steps: a crawler checks robots.txt, a system retrieves your page from an index or a live fetch, a model comprehends the title, headings, schema, and depth, then a summarizer selects claims worth citing. A JavaScript-only site breaks step three; contradictory positioning breaks step four.',
    takeaways: [
      'Citation is a four-step pipeline — access, retrieval, comprehension, summarization — and each step can fail independently.',
      'A JavaScript-only site or a PDF behind a form breaks comprehension: the model gets an empty shell or nothing at all.',
      'Claim-level clarity, sources, and statistics are what a summarizer can lift; contradictory positioning is what makes it hedge.',
      "Princeton's GEO study found sources, expert quotations, and statistics correlated with +30–41% visibility in generative engines — a study finding, not a guarantee.",
      'Walk the pipeline yourself with the [agent-ready checklist](/guides/agent-ready-website-checklist), or get it scored by the [audit](/audit).',
    ],
    sections: [
      {
        h2: 'The pipeline in one view',
        paragraphs: [
          "Between a user's question and an assistant's answer about your company sit four mechanical steps. Each can fail independently: a site can be perfectly written and never retrieved, retrieved and never understood, or understood and never quoted. Citation is the last step of that chain, not a property of the page.",
        ],
        list: [
          '**1. Crawler access.** robots.txt decides whether a provider\'s bot may fetch your pages at all.',
          '**2. Retrieval.** The system either queries an index it built earlier or fetches your page live for this request.',
          '**3. Comprehension.** A model parses the title, headings, schema, semantic HTML, and content depth to work out what the page claims.',
          '**4. Summarization and citation.** The model selects claims it can state confidently and names sources it trusts for them.',
        ],
      },
      {
        h2: 'Steps 1 and 2: access and retrieval',
        paragraphs: [
          'Access is binary and cheap to fix: if `GPTBot` or `ClaudeBot` is disallowed, that ecosystem\'s index never sees the page. [AI crawlers and robots.txt](/guides/ai-crawlers-robots-txt) covers what each user-agent does and gives a snippet that allows the major bots while keeping scrapers out.',
          'Retrieval has two modes. In **index mode**, the provider crawled you days or weeks ago and answers from its snapshot — which is why stale pricing on an indexed page is a real risk. In **live-fetch mode**, an agent requests the page now, which makes your server, redirects, and response time part of the answer pipeline. A page that returns errors under a bot user-agent or takes eight seconds to respond degrades both modes.',
          'Preparedness helps either mode: a [llms.txt](/guides/llms-txt-guide) file gives a compatible client a curated map on its first request, before it has crawled anything.',
        ],
      },
      {
        h2: 'Step 3: comprehension',
        paragraphs: [
          'Comprehension is where most sites quietly fail. The model works from the HTML it actually receives: `<title>`, a single `<h1>`, a logical H2 and H3 outline, JSON-LD schema, alt text, anchor text, and enough plain prose to support the claims. Depth is part of the input too — a 200-word page with one heading gives a model a handful of claims to work with; a structured guide gives it dozens.',
          'Two common failures wreck this step:',
        ],
        list: [
          '**JavaScript-only rendering.** If the meaningful text exists only after scripts run, some fetchers never run them. What they retrieve is an empty shell — no headings, no body copy, nothing to comprehend. Server-rendered or statically generated HTML with content in the initial payload survives every mode of retrieval.',
          '**A buried PDF.** The document that answers the buyer\'s question sits in a 40-page PDF behind a form. Even when fetched, PDFs parse less reliably than HTML, and the form blocks live retrieval entirely. Republish the key answers as HTML pages and offer the PDF as a download.',
          '**Navigation as the only structure.** If your offer is described only in menu labels and hero images, there is no text for a model to summarize. Say it in sentences.',
        ],
      },
      {
        h2: 'Step 4: summarization and citation',
        paragraphs: [
          'The final step is selection. A summarizer states what it can support and cites where it can verify. Three properties make a page citable: **claim-level clarity** — one sentence stating one fact — **sources and statistics** attached to those claims, and **quotable definitions** a model can lift without losing their meaning.',
          "Princeton's GEO (Generative Engine Optimization) study found that pages citing sources, using expert quotations, and including statistics saw 30–41% higher visibility in generative engines under its methodology, with low-ranked sites gaining the most — up to 115%. Those are study findings from one research setup, not a promise of results for any individual site.",
          'What breaks this step is contradiction. The homepage says "enterprise", the pricing page says "freelancers", the schema says something else again. When claims conflict, a model hedges or picks one — and you do not get to choose which. Consistent positioning across pages is the cheapest citation work you can do.',
        ],
      },
      {
        h2: 'How this site practices it',
        paragraphs: [
          'AI Agentship runs the same pipeline on itself. Every guide ships as semantic HTML plus a plain-text markdown mirror, an [llms.txt](/guides/llms-txt-guide) map at the root, and read-only [MCP tools](/guides/mcp-for-websites) that let compatible agents retrieve pricing and audit availability without scraping. The point is redundancy: if one retrieval mode fails, another still carries the facts.',
          'One honest limit applies here too. None of this guarantees a citation, a ranking, or a visitor — no one can promise those. It removes the mechanical reasons an assistant might fail to understand or quote you, which is the part under your control.',
        ],
      },
      {
        h2: 'How to check your own pipeline',
        paragraphs: [
          'The [free audit](/audit) walks the same four steps: Discovery covers access and retrieval, Data Quality covers comprehension signals like schema, headings, and content depth, and Actionability covers whether a next step is obvious to a reader. Roughly 40 checks, scored 40% / 40% / 20%, with a prioritized fix list and copy-ready code.',
          'For a self-serve version, work through the [agent-ready checklist](/guides/agent-ready-website-checklist) in the order you would fix things — it mirrors this pipeline from robots.txt down to citation clarity.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How does ChatGPT see my website?',
        a: 'Either from an index built earlier — possibly a snapshot days old — or by fetching the page live when a user asks. Both paths start with robots.txt permission, and both depend on your HTML containing the actual content rather than an empty shell waiting for scripts.',
      },
      {
        q: 'Why does my JavaScript-heavy site show up empty to AI crawlers?',
        a: 'Some fetchers do not run client-side scripts, so they receive the HTML shell without your rendered text — no headings, no body copy, nothing to summarize. Server-side rendering or pre-rendering the key pages puts the content in the initial payload where every retriever can read it.',
      },
      {
        q: 'What makes a page get cited instead of merely summarized?',
        a: 'Claims stated in single clear sentences, backed by sources or statistics, and definitions worth quoting on their own. Contradictions across your pages work the opposite way: when your positioning conflicts, assistants hedge or cite a competitor instead of you.',
      },
      {
        q: 'Can I see how an assistant sees my site?',
        a: 'Approximately, yes: fetch your own pages as a bot with curl, disable JavaScript, and read what is left — that is the input to step three. The audit automates roughly 40 such checks and returns a prioritized fix list with copy-ready code.',
      },
    ],
    related: ['agent-ready-website-checklist', 'llms-txt-guide', 'schema-markup-for-ai-discovery'],
    cta: 'audit',
  },
]
