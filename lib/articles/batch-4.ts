import type { Article } from './types'

// Batch 4: Playbooks + Foundations. Same schema and voice as batch-1.

export const BATCH_4: Article[] = [
  {
    slug: 'agent-ready-website-checklist',
    title: 'Agent-Ready Website Checklist: 27 Checks Before You Publish',
    description:
      'A 27-point checklist for AI search readiness, grouped by Discovery, Data Quality, and Actionability: robots.txt, schema, pricing, docs, and agent-safe actions.',
    category: 'Playbooks',
    keywords: ['agent ready website checklist', 'ai ready website', 'website checklist for AI search', 'ai optimization checklist'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '8 min read',
    answer:
      'Before you publish, run 27 checks across three groups: Discovery (can crawlers like GPTBot, ClaudeBot, and Google-Extended fetch your pages), Data Quality (are titles, schema, pricing, and links clear), and Actionability (can an assistant answer, quote, and act). These checks make your site easier for AI systems to read; they do not guarantee citations, rankings, or traffic.',
    takeaways: [
      '27 checks in three groups: **Discovery** (9), **Data Quality** (10), and **Actionability** (8) — the same categories the audit scores.',
      'Start with `robots.txt`: allow the major AI user-agents, and publish `llms.txt` at your domain root.',
      'Publish pricing, use one clear H1 per page, and add JSON-LD for `Organization`, `Service`, and `FAQPage`.',
      'Sensitive agent actions — payments, emails, record changes — require explicit human approval, authentication, and scoped permissions.',
      'The [free audit](/audit) runs the whole list in about 30 seconds and hands back a prioritized fix list with copy-ready code.',
    ],
    sections: [
      {
        h2: 'How to use this checklist',
        paragraphs: [
          'This is the pre-publish pass we run on every site: **27 checks** grouped into the same three categories the [free audit](/audit) scores — **Discovery** (can machines find and fetch you), **Data Quality** (is what they fetch accurate and readable), and **Actionability** (can an assistant answer a buyer, and can a compatible agent act safely). Work top to bottom. A failed check is not an emergency; it is a task with a known fix.',
          'Everything here is testable in a browser, in view-source, or with a single `curl` command — no search console access, no paid tooling. Where a check deserves a full walkthrough, we have written one: the [llms.txt guide](/guides/llms-txt-guide) and the [schema guide](/guides/schema-markup-for-ai-discovery) cover those steps in depth.',
        ],
        list: [
          '**Time:** 45–90 minutes by hand for a five-to-ten-page site, or about 30 seconds in the free audit.',
          '**Order matters:** Discovery failures hide Data Quality work — if a crawler cannot fetch the text, the rest of the list never gets tested.',
          '**Score:** Discovery is worth 40% of the audit, Data Quality 40%, Actionability 20%. Fix in that order.',
        ],
      },
      {
        h2: 'Discovery: can machines find and fetch you (9 checks)',
        paragraphs: [
          'Discovery covers access. If these nine fail, nothing downstream matters — an assistant that cannot retrieve your page cannot quote it. Check `robots.txt` first; it is the single most common place a site silently blocks the readers it wants to reach.',
        ],
        list: [
          '1. `robots.txt` allows the major AI user-agents: `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Google-Extended`, and `PerplexityBot`.',
          '2. `robots.txt` does not block the CSS and JavaScript your pages need to render.',
          '3. `sitemap.xml` exists, is referenced from `robots.txt`, and lists only canonical URLs that return 200.',
          '4. `llms.txt` is published at your domain root and links to your key pages and any markdown mirrors.',
          '5. Core pages — home, services, pricing, FAQ — render their main content without JavaScript (test with view-source or `curl`).',
          '6. Every page sets a canonical URL, and your key pages self-reference it.',
          '7. No important page carries `noindex` or a `Disallow` rule left over from staging.',
          '8. Every important URL returns 200 directly — no redirect chains, no soft-404s.',
          '9. Every important page is reachable within a few clicks of the homepage, with descriptive anchor text.',
        ],
      },
      {
        h2: 'Data Quality: is what they fetch clear and correct (10 checks)',
        paragraphs: [
          'Discovery gets a crawler to your page; Data Quality decides whether what it reads is usable. This is where most sites lose points — not because anything is broken, but because the facts are ambiguous, duplicated, or buried behind a form. Consistency beats volume here: one company name, one set of service names, one price.',
        ],
        list: [
          '1. Each page has a unique `title` tag of roughly 50–60 characters that leads with what the page actually is.',
          '2. Each page has a `meta` description of roughly 150–160 characters that states the answer, not a slogan.',
          '3. Exactly one `h1` per page, phrased the way a buyer would ask the question.',
          '4. JSON-LD `Organization` markup on the homepage with consistent name, logo, and sameAs links.',
          '5. JSON-LD `Service` (or `Product`) markup on every offer page, with a price or price range where you publish one.',
          '6. JSON-LD `FAQPage` markup on pages that carry a visible FAQ — matching the visible text exactly.',
          '7. Every meaningful image has descriptive `alt` text; decorative images use empty `alt`.',
          '8. Internal links use descriptive anchors ("pricing for team audits"), not "click here".',
          '9. Pricing is published — a number, a range, or a clear "from $X" — on a crawlable page.',
          '10. Content has depth: each key page answers the full question in plain language instead of three lines and a contact form.',
        ],
      },
      {
        h2: 'Actionability: can an assistant or agent act on it (8 checks)',
        paragraphs: [
          'The last group asks a different question: once an assistant has read your site, can it do something useful with it — answer a buyer, quote your terms, hand off to a human, or call a scoped tool? Actionability is weighted at 20% of the audit because it is the layer you add last, not the one to start with. Eight checks:',
        ],
        list: [
          '1. Documentation, onboarding, and help content are discoverable from the navigation or footer — not hidden behind login or a JavaScript-only search box.',
          '2. FAQs cover the buying questions: scope, timeline, pricing logic, security, and what happens after a form is submitted.',
          '3. Agent signals are in place: `llms.txt` points to docs and machine-readable resources, and any MCP endpoint is declared where agents can find it.',
          '4. Each page has one primary conversion path — audit, booking, or contact — visible without scrolling twice.',
          '5. Contact and booking details exist as plain text and HTML, not only inside a JavaScript widget.',
          '6. Any pre-authorized agent action is written down: what it may do, what it may not, and which steps require human approval.',
          '7. Security and policy material — privacy, terms, data handling — is crawlable and linked from the footer.',
          '8. Response expectations are stated: what happens next, and how fast, after a human or an agent initiates contact.',
        ],
      },
      {
        h2: 'What this checklist does not promise',
        paragraphs: [
          'A clean checklist means your site is **legible** to AI systems. It does not mean those systems will cite you, rank you, send traffic, or generate leads — no one can promise that, and [we do not](/faq). Preparedness improves the odds of being understood; it does not determine what an assistant chooses to say about you.',
          'Nor is the checklist a substitute for having something worth quoting. Clear structure carries your expertise to the model; the expertise still has to be there. If your pages say the same generic things as every competitor, being machine-readable only makes the sameness easier to detect. The checklist clears the mechanical barriers — the substance is still your job.',
        ],
      },
      {
        h2: 'Or run all 27 checks in 30 seconds',
        paragraphs: [
          'You can walk this list by hand, or run the [free Agent-Ready Website Audit](/audit): about **40 checks in roughly 30 seconds**, a score across Discovery, Data Quality, and Actionability, and a prioritized fix list with copy-ready code you can paste straight in. Every run produces a shareable report URL, and the full report unlocks with a name and email.',
          'Fix the priority-1 items yourself — most are an afternoon: robots.txt rules, missing schema, buried pricing. If you would rather hand it over, the [Agent-Ready Website Build](/services) starts at $2,500 and ships design, copy, schema, and `llms.txt` in one pass, with the full build running $15,000–$25,000 for larger sites. Either way, re-run the checklist after you publish — these checks drift quietly.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does the agent-ready checklist take to run manually?',
        a: 'A first pass takes 45–90 minutes for a typical five-to-ten-page site: `curl` for `robots.txt` and `llms.txt`, view-source for schema and titles, and a browser with JavaScript disabled for the rendering check. The free audit runs the same checks — plus about a dozen more — in roughly 30 seconds.',
      },
      {
        q: 'Is every check a Google ranking factor?',
        a: 'No. Some checks overlap with standard SEO hygiene — titles, canonicals, internal links — but others, such as `llms.txt` and MCP signals, are about AI-system preparedness rather than search rankings. Passing the checklist means AI systems can read you correctly; it does not place you in any result.',
      },
      {
        q: 'What is the single most common failure?',
        a: 'Fetching: robots.txt rules left over from staging, or core content that only appears after JavaScript runs. If a crawler cannot get the text, the rest of the checklist never gets a chance to matter — which is why Discovery sits at the top of the list and carries 40% of the audit score.',
      },
      {
        q: 'Do I need an MCP server to pass?',
        a: 'No. MCP signals are one of the eight Actionability checks and matter only when you want compatible agents to call scoped tools on your behalf. A site that passes the other 26 checks — clear pricing, real docs, correct schema — is already ahead of most.',
      },
    ],
    related: ['website-audit-for-ai-readiness', 'llms-txt-guide', 'aeo-vs-seo'],
    cta: 'audit',
  },
  {
    slug: 'website-audit-for-ai-readiness',
    title: 'How to Audit Your Website for AI Readiness (Free Method)',
    description:
      'Measure AI readiness with a weighted audit: Discovery 40%, Data Quality 40%, Actionability 20%. Manual steps, plus the free 30-second audit with a fix list.',
    category: 'Playbooks',
    keywords: ['ai readiness audit', 'website ai audit', 'how to check my website for AI search', 'ai visibility audit'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '8 min read',
    answer:
      'An AI-readiness audit scores how well AI assistants and crawlers can find, understand, and act on your site: Discovery 40%, Data Quality 40%, Actionability 20%. You can run it manually with curl and view-source in about an hour, or use the free audit — roughly 40 checks in 30 seconds, with a score and prioritized fix list. A score measures legibility, not citations or traffic.',
    takeaways: [
      'AI readiness = **Discovery 40%**, **Data Quality 40%**, **Actionability 20%**: can machines find you, understand you, and act on what they find.',
      'Manual method: `curl` robots.txt, check user-agent allowances, view-source for JSON-LD, test no-JS rendering, and ask an AI about your own company.',
      'The free audit runs ~40 checks in ~30 seconds and returns a score, a prioritized fix list with copy-ready code, and a shareable report URL.',
      'A score measures how legible your site is to AI systems — it is not a prediction of citations, rankings, traffic, or leads.',
    ],
    sections: [
      {
        h2: 'What an AI-readiness audit measures',
        paragraphs: [
          'An AI-readiness audit answers one question: **if an assistant or agent retrieves your site, what can it actually do with it?** We split that into three weighted categories. **Discovery (40%)** covers whether AI crawlers — `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Google-Extended`, `PerplexityBot` — can fetch your pages at all, plus your sitemap, `llms.txt`, canonical URLs, and rendering without JavaScript.',
          '**Data Quality (40%)** covers what they find when they get there: title tags, meta descriptions, one clear H1, JSON-LD for `Organization`, `Service`, and `FAQPage`, image alt text, internal links, published pricing, and whether the content has real depth. **Actionability (20%)** covers what happens next: discoverable docs, FAQ coverage, MCP signals, a clear conversion path, and pre-authorized agent actions that route sensitive steps to human approval.',
          'The weights are our judgment, not an industry standard: 40/40/20 reflects the reality that most sites fail on legibility long before they fail on tooling. Fix Discovery first, because a blocked crawler never gets to see your Data Quality work.',
          'Why audit at all, rather than keep a checklist in a doc? Because the failure mode is invisible from the inside. Your site looks fine in a browser — you are logged in, scripts run, and you already know the answers. An audit asks the other questions: what does a sessionless crawler see, what can a model reconstruct from fragments, and which of your facts are simply never published anywhere a machine can reach.',
        ],
      },
      {
        h2: 'The manual method: free, about an hour',
        paragraphs: [
          'You do not need our tool to get a baseline. This is the hand-run version — seven steps, no login, no install, and every result is something you can verify yourself in a terminal or a browser tab.',
          'Two steps deserve emphasis. The `robots.txt` read tells you which systems are welcome at all; the no-JS test tells you whether the welcome matters, since content that only appears after scripts run may never reach a crawler. And the assistant test is the only step that measures outputs rather than inputs — it shows what a model already believes about your company, which is the thing you are ultimately trying to correct.',
        ],
        list: [
          '**`curl https://yourdomain.com/robots.txt`** and read the `User-agent` rules. Confirm none of `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Google-Extended`, or `PerplexityBot` is disallowed, and check that CSS and JavaScript are not blocked either.',
          '**Check the sitemap and key URLs** with `curl -I`. Confirm `sitemap.xml` exists and your important pages return 200 without redirect chains.',
          '**View-source your homepage and service pages.** Search for `application/ld+json`: is there `Organization`, `Service`, or `FAQPage` markup, and does it match what the page visibly says?',
          '**Test rendering without JavaScript** — view-source, `curl`, or JS disabled in devtools. If your headline, pricing, or body text only appears after scripts run, a crawler may never see it.',
          '**Check `https://yourdomain.com/llms.txt`.** If it 404s, you have no machine-readable index of your key pages, and every assistant has to reconstruct your structure from scratch.',
          '**Ask an AI assistant about your own company by name.** Note what it gets wrong, what it hedges on, and what it cannot answer — pricing, scope, security. Those gaps are your Data Quality and Actionability work queue.',
          '**Sweep your key pages for the basics:** unique `title`, one `h1`, descriptive `alt` text, descriptive internal anchors, and pricing published somewhere crawlable.',
        ],
      },
      {
        h2: 'The faster path: the free audit',
        paragraphs: [
          'The manual pass takes an hour the first time and still misses things. The [free AI Agentship audit](/audit) runs about **40 checks in roughly 30 seconds**: enter your domain, and it scores Discovery, Data Quality, and Actionability, then returns a **prioritized fix list with copy-ready code** — the exact robots.txt rules, JSON-LD blocks, and meta tags to paste in, ordered by impact.',
          'Every run produces a **shareable report URL**, so you can send the findings to a developer or a partner without exporting anything. The summary is free; the **full report unlocks with a name and email**. If you want the reasoning behind each individual check rather than a list, the [agent-ready checklist](/guides/agent-ready-website-checklist) is the same audit written out by hand, 27 checks at a time.',
        ],
      },
      {
        h2: 'What the score does not mean',
        paragraphs: [
          'Here is the honest part: the score measures **legibility**. It tells you how easily AI systems can fetch, parse, and act on your site. It does not predict whether an assistant will cite you, whether you will rank, or whether traffic, leads, or revenue will move. No audit — ours or anyone else\'s — can promise that, and [we do not sell that promise](/faq).',
          'Think of the score like a lighthouse reading: it tells you whether the lamp is lit and the glass is clean, not how many ships will come. What it does give you is a defensible work plan — highest-impact fixes first, with the code ready — instead of a vague feeling that you should "do something about AI" before the next quarter.',
          'It is also not a grade you pass once. Scores drift: a plugin adds a redirect, a redesign ships with `noindex`, a staging rule survives launch. Re-run the audit after any meaningful publish and you will catch it in 30 seconds rather than in a quarter of missing visibility.',
        ],
      },
      {
        h2: 'From score to fixes',
        paragraphs: [
          'Most audits land in the same place: a short priority-1 list — robots.txt rules, missing schema, content trapped behind JavaScript, unpublished pricing — and a longer tail of polish. Work the priority-1 items with the copy-ready snippets, then re-run the audit to confirm the score moved. That loop, repeated quarterly, is the whole method.',
          'If you would rather have it done for you, [pricing](/pricing) shows the range: the online audit is free, builds start at $2,500, and a full multi-page build runs $15,000–$25,000. Start with the free run either way — it is 30 seconds and it tells you whether the rest of this article is even your current problem.',
          'One warning about first runs: resist the urge to redesign. The most common outcome is that a handful of small, unglamorous fixes move the number — one robots.txt block removed, one leftover `noindex` dropped, one pricing paragraph added, three JSON-LD blocks pasted in. The audit exists to stop you from paying for the big fix before you have tried the small ones.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How accurate is a free AI-readiness audit?',
        a: 'It checks roughly 40 deterministic things — robots.txt rules, sitemap presence, JSON-LD types, meta tags, canonicals, rendering, pricing visibility — so every finding is verifiable: open the flagged item and confirm it in view-source. What it cannot measure is how any AI system weighs your content against competitors, which is outside any audit\'s reach.',
      },
      {
        q: 'How often should I re-run the audit?',
        a: 'After every meaningful change — a redesign, a migration, a new robots.txt — and otherwise about quarterly. Scores drift quietly: a staging `noindex` or a redirect introduced by a plugin can sit unnoticed for months while you wonder why assistants get your company wrong.',
      },
      {
        q: 'Will a higher score get me cited by ChatGPT or Google?',
        a: 'No one can guarantee citations, rankings, or traffic, and a score is not a prediction of any of them. A higher score means fewer mechanical barriers between your content and an AI system that wants to read it — that is the honest claim, and it is already worth something.',
      },
      {
        q: 'Is this a substitute for an SEO audit?',
        a: 'It overlaps with technical SEO — crawlability, canonicals, titles — but adds AI-specific checks such as `llms.txt`, machine-readable pricing, and agent action boundaries. Run both if you depend on organic search; neither one replaces the other, and neither one promises outcomes.',
      },
    ],
    related: ['agent-ready-website-checklist', 'how-ai-assistants-see-your-website', 'aeo-vs-seo'],
    cta: 'audit',
  },
  {
    slug: 'aeo-vs-seo',
    title: 'AEO vs SEO: What Changes in the AI Search Era',
    description:
      'SEO earns rankings in search results; AEO makes your content understandable and usable by AI assistants and agents. Where they overlap, where they diverge.',
    category: 'Foundations',
    keywords: ['AEO vs SEO', 'agent first optimization', 'generative engine optimization vs SEO', 'what is AEO'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '7 min read',
    answer:
      'SEO optimizes for ranking in search results; AEO, answer engine optimization, optimizes for being understood, quoted, and used correctly by AI assistants, answer engines, and agents. They share technical health, clear content, and authority, but AEO adds conversational extraction, entity clarity, and machine-readable resources. AEO does not replace SEO, and neither guarantees citations, rankings, or traffic.',
    takeaways: [
      '**SEO** ranks pages in search results; **AEO** (answer engine optimization) makes your content usable by assistants, answer engines, and agents.',
      'They overlap on technical health, clear content, and authority — AEO adds entity clarity, quotability, and machine-readable resources like `llms.txt` and schema.',
      'Google publishes official guidance on AI features and AI optimization; the Princeton GEO study found citing sources, expert quotes, and statistics correlated with 30–41% higher generative visibility — a finding, not a guarantee.',
      'AEO complements rather than replaces SEO, and no optimization strategy guarantees citations, rankings, or traffic.',
    ],
    sections: [
      {
        h2: 'Two definitions, one sentence each',
        paragraphs: [
          '**SEO (search engine optimization)** is the practice of making pages that rank in search results: crawlable structure, relevant content, links, and technical health. **AEO (answer engine optimization)** — sometimes called generative engine optimization or agent-first optimization — is the practice of making your business **understood and used correctly** by AI assistants, answer engines, and agents: quotable answers, unambiguous entities, and machine-readable resources.',
          'The shift behind the name: the summarizing step increasingly happens in a model, not on a results page. When someone asks an assistant "who offers this service at a sane price?", the model composes an answer from what it can retrieve and parse. Ranking still matters for the clicks that remain; being legible to the model matters for the answer itself.',
          'Both disciplines describe the same underlying job — be clear, be credible, be retrievable — from two different entry points. The useful question is not which one wins, but which gaps each one exposes that the other does not.',
          'The vocabulary keeps shifting — GEO, AEO, LLMO, and agent-first optimization all circulate — but the underlying change is stable: answers are assembled from retrieved content, and the assembler is a model working with a limited context window. What fits, reads clearly, and can be attributed has a chance of being used; what does not gets compressed, hedged, or skipped entirely.',
        ],
      },
      {
        h2: 'Where AEO and SEO overlap',
        paragraphs: [
          'Most of what gets labeled AEO is good SEO with a different reader in mind. If your site already passes a serious technical audit, you have done roughly half of an AEO program without knowing it.',
          'Practically, that means an AEO effort usually begins as a technical cleanup. If your titles are duplicated, your canonicals conflict, and your main copy only renders after a script runs, optimizing for answer extraction is premature — there is nothing clean to extract. Clear the ground first; the AEO-specific work sits on top of it.',
        ],
        list: [
          '**Technical health.** Crawlable pages, clean canonicals, fast responses, a sitemap — identical requirements in both.',
          '**Clear structure.** One H1, logical headings, descriptive links. Humans skim these; models parse them.',
          '**Substance and depth.** Both reward pages that actually answer the question instead of teasing it behind a form.',
          '**Authority.** Original expertise, consistent business information, and references from credible sources help in both systems.',
          '**Indexable content.** Text hidden behind scripts or logins is invisible to search crawlers and AI crawlers alike.',
        ],
      },
      {
        h2: 'Where they diverge',
        paragraphs: [
          'AEO adds a layer of work that traditional SEO checklists rarely cover, because the consumer of the work is a model assembling an answer rather than a ranked list of links.',
        ],
        list: [
          '**Conversational answer extraction.** Put the direct answer in the first two sentences of a section, in the words a person would actually ask.',
          '**Entity clarity.** One company name, one set of service names, consistent across your site, schema, and profiles — so a model can bind facts to the right business instead of blending you with a competitor.',
          '**Machine-readable resources.** `llms.txt`, JSON-LD, markdown mirrors, and clean HTML give models structured facts instead of fragments to reconstruct.',
          '**Quotability.** Specific claims with sources, named experts, and concrete numbers are easier to cite than adjectives.',
          '**Actionability.** Clear pricing, discoverable docs, and scoped tools let an assistant move from answering to acting — the layer SEO never had to think about.',
        ],
      },
      {
        h2: 'What Google says, and what the research shows',
        paragraphs: [
          'Google\'s own documentation is the right anchor before adopting anyone\'s AEO checklist — including ours. Its [AI features in Search documentation](https://developers.google.com/search/docs/appearance/ai-features) describes how AI-generated experiences surface and attribute content, and its [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) sets out guidance for making content easier for AI systems to understand and present. Read both; they are more durable than any vendor\'s list of tricks.',
          'On evidence, the widely cited **Princeton GEO study** (Generative Engine Optimization) tested content modifications and reported that adding **citing sources, expert quotes, and statistics** was associated with roughly **30–41% higher generative visibility** in its experiments. That is a finding from a specific study under specific conditions — a direction of travel, not a promise about your pages. Nothing in it guarantees your content will be cited.',
          'The responsible way to use both: follow the documented guidance, treat the research as a hypothesis worth testing on your own content, and measure what actually happens to your visibility instead of assuming a study\'s result transfers to you.',
        ],
      },
      {
        h2: 'The honest part',
        paragraphs: [
          'AEO does not replace SEO, and SEO does not cover AEO. They are two partial views of the same job, and neither one guarantees citations, rankings, traffic, or leads — no methodology can, and [we do not sell that promise](/faq). Anyone who puts a guaranteed citation count in a proposal is telling you about their sales process, not about search.',
          'Also worth stating plainly: **`llms.txt` and schema markup are preparedness, not ranking factors.** Google does not rank a page higher because `llms.txt` exists. What these artifacts do is reduce the chance that an AI system misreads, omits, or hedges on your business — a legibility gain, not a ranking gain, and an honest one.',
          'The same applies to the whole AEO label. It is a useful name for a real set of tasks, not a new channel that switches on traffic when you complete it. The firms doing this well are the ones who already had clear pricing, real expertise, and a site that works — then made it machine-readable.',
          'Nor does completing an AEO checklist create a channel you can forecast. There is no traffic projection attached to it, and any plan that assumes one is guessing. What you gain is fewer reasons for a machine to skip or misstate you — work worth doing precisely because it does not depend on one platform\'s roadmap.',
        ],
      },
      {
        h2: 'What to do next',
        paragraphs: [
          'Practically: keep doing SEO, then add AEO\'s layer. Publish direct answers, keep your entity information consistent, ship correct JSON-LD, make pricing and documentation crawlable, and write claims worth quoting. If you are still mapping the terrain, [what is an agentic funnel](/guides/what-is-an-agentic-funnel) explains how human buyers, assistants, and agents each read your site. Then keep the loop tight: re-check after major publishes, because a site changes whether you intend it to or not.',
          'Then measure instead of guessing: the [free audit](/audit) scores Discovery, Data Quality, and Actionability in about 30 seconds and returns a prioritized fix list with copy-ready code. For answers to the questions we get most about approvals, security, and what we will and will not claim, start with the [FAQ](/faq).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is AEO just SEO renamed?',
        a: 'No. The technical core overlaps — crawlable pages, clear headings, real content — but AEO targets a different reader: models that extract and compose answers rather than rank documents. It adds entity consistency, quotable formatting, machine-readable resources like `llms.txt`, and agent-facing actions that classic SEO checklists do not include.',
      },
      {
        q: 'Does adding llms.txt or schema improve my Google rankings?',
        a: 'No. Those are preparedness tools, not ranking factors; a page does not move up because `llms.txt` exists. Their value is reducing misreading and omission by AI systems that retrieve your content — a legibility gain, which is a different thing from a ranking gain.',
      },
      {
        q: 'Will AEO get my company cited in ChatGPT or AI Overviews?',
        a: 'No one can guarantee citations, because no one controls what an assistant chooses to say. What you can control is whether your content is retrievable, unambiguous, and quotable — the practices both SEO and AEO improve, which is the honest case for doing them.',
      },
      {
        q: 'Where should a small business start — SEO or AEO?',
        a: 'Start with the overlap: technical health, one clear answer per page, consistent business information, and published pricing. Then add the AEO-specific layer — `llms.txt`, schema, sourced claims. The free audit scores exactly these areas and returns a prioritized fix list in about 30 seconds.',
      },
    ],
    related: ['what-is-an-agentic-funnel', 'get-cited-by-ai-search', 'how-ai-assistants-see-your-website'],
    cta: 'audit',
  },
  {
    slug: 'prepare-your-business-for-agentic-commerce',
    title: 'Preparing Your Business for Agentic Commerce',
    description:
      'Agentic commerce means AI agents research vendors, compare pricing, and initiate purchases. What to publish, permission boundaries, and how to get ready.',
    category: 'Foundations',
    keywords: ['agentic commerce', 'ai agents buying online', 'agent commerce', 'how to sell to AI agents'],
    published: '2026-11-04',
    updated: '2026-11-04',
    readingTime: '7 min read',
    answer:
      "Agentic commerce is buying in which AI agents research vendors, compare options, and initiate purchases on a user's behalf. To participate, a business must publish clear pricing, structured product or service data, and machine-readable policies, then expose scoped tools — with payments and record changes always requiring explicit human approval, authentication, and permission limits. Start with clarity, then structure, then tools, then transactions.",
    takeaways: [
      "Agents already research and compare vendors on a user's behalf; purchases still require explicit human approval — the category is early, not hypothetical.",
      'To be transactable, publish clear pricing, structured product or service data, machine-readable policies, and integration/security details.',
      'Permission boundaries are non-negotiable: authentication, scoped permissions, and human approval for payments, emails, and record changes — never autonomous spend.',
      'Readiness order: **clarity → structure → tools → transactions**. Skip a step and the next one has nothing to stand on.',
      'No one can guarantee agent traffic or purchases; the [free audit](/audit) measures readiness, not outcomes.',
    ],
    sections: [
      {
        h2: 'What is changing',
        paragraphs: [
          'Buying has always had a research phase; what is new is who performs it. Increasingly a person asks an assistant to compare vendors, and software agents — acting under a user\'s instructions — pull pricing pages, read documentation, check policies, and draft or initiate a purchase on the user\'s behalf. IBM\'s overview of [agentic workflows](https://www.ibm.com/think/topics/agentic-workflows) describes the same pattern in the enterprise: goal-directed software that plans, uses tools, and acts within set boundaries.',
          'For a business, the practical consequence is simple: **your website is now read by machines that were never going to browse it the way a human does.** They fetch, parse, and compare — often in parallel, often without loading your CSS. A competitor with published pricing and structured data is easier to evaluate than one whose numbers live in a PDF behind a lead form.',
          'None of this requires panic or a rebuild. It requires knowing which facts an evaluating machine needs, publishing them where it can reach them, and deciding — deliberately — what an agent is allowed to do once it has them.',
          'Three shifts make that concrete. Comparison moves off the page and into the model: an agent can hold four vendors\' pricing and terms in context at once, so small clarity gaps become disqualifying. Verification moves from brochure claims to published facts — policies, security posture, and terms that can be fetched and checked. And initiation moves from a human clicking "buy now" to a system requesting an order, subject to whatever approval rules you and the buyer have set.',
        ],
      },
      {
        h2: 'What you must publish to be transactable',
        paragraphs: [
          'An agent cannot buy what it cannot verify, and it cannot verify what it cannot fetch. Five classes of information do most of the work, and all five are crawlable HTML rather than assets behind JavaScript or downloads.',
          'Notice what is not on this list: a chatbot, a redesigned homepage, or an AI token. Transactability is mostly publishing discipline — the facts exist, they are current, and they live at stable URLs in a format a machine can parse without executing your site.',
        ],
        list: [
          '**Clear pricing.** A number, a range, or a "from $X" on a crawlable page — the single most common differentiator in any vendor comparison, human or machine.',
          '**Structured product or service data.** JSON-LD `Product`/`Offer` or `Service` markup, consistent names, and a stable description of exactly what is included.',
          '**Machine-readable policies.** Refunds, cancellation, turnaround, data handling, and terms in plain text — not only in a PDF or an image.',
          '**Integration and security details.** How you authenticate, what you store, which standards you support, and how a counterpart verifies you — the questions a procurement process asks before it goes further.',
          '**Contact and support paths.** Plain-text contact routes and stated response expectations, so a handoff to a human is frictionless when the agent reaches its limit.',
        ],
      },
      {
        h2: 'Permission boundaries: where agents must stop',
        paragraphs: [
          'Here is the line that matters: **agents may research and prepare; humans approve.** Payments, emails, contract signatures, and record changes require explicit human approval, authentication, and scoped permissions. An agent that can spend money without a person in the loop is not a feature — it is an incident with a date on it. The same principle applies on your side of the wire: if you expose tools to customer-side agents, define exactly what each tool may do and which steps escalate to a person.',
          'Design the boundary into the product rather than into a policy page: scoped credentials, per-action limits, audit logs, and an approval step that is visible and recorded. Firms that ship this well make it part of their security story instead of a footnote — for how we describe approvals and data handling, see the [FAQ](/faq).',
          'This is also what separates agentic commerce from old-fashioned automation. A scheduled script running with your service account is a known risk you accepted; an autonomous agent acting on a user\'s behalf, across systems, needs boundaries that are explicit, minimal, and revocable.',
        ],
      },
      {
        h2: 'A practical readiness order',
        paragraphs: [
          'Clarity → structure → tools → transactions. Each stage depends on the one before it, and most businesses that "tried agent commerce" and saw nothing simply skipped to stage three.',
          'One test applies at every stage: could someone outside your company complete it without asking you a question? If not, the stage is not finished — clarity that requires a call is not published clarity, and structure that requires a developer console is not structure yet. Agents have no one to call.',
        ],
        list: [
          '**1. Clarity.** Decide what you sell, to whom, at what price, under what terms — and write it in plain language a person and a model can both quote without guessing.',
          '**2. Structure.** Encode it: JSON-LD, sitemap, canonicals, `llms.txt`, clean HTML that renders without JavaScript. This is exactly what the [free audit](/audit) scores, in about 30 seconds.',
          '**3. Tools.** Publish scoped, documented tools — pricing lookups, availability checks, audit requests — behind authentication, with approval gates for anything sensitive. See [what is an agentic funnel](/guides/what-is-an-agentic-funnel) for how tool access fits the wider system.',
          '**4. Transactions.** Only once the first three are solid: order-initiation or checkout flows with explicit human approval, clear receipts, and reversible steps.',
        ],
      },
      {
        h2: 'The honest part',
        paragraphs: [
          'Agent commerce is early. Standards are unsettled, adoption is uneven, and **no one can guarantee that agents will visit your site, choose you, or complete a purchase.** Anyone promising agent-driven revenue as a certainty is selling hope with an invoice attached.',
          'What is not early is the preparation. The same work — clear pricing, structured data, published policies, safe tool access — makes your business easier for humans to buy from, easier for assistants to describe, and easier for search to index. That is the bet worth making: readiness that pays off regardless of how fast agentic commerce actually arrives.',
          'In the meantime, those same published facts get read by procurement teams, human evaluators, and ordinary search — every one of them benefits from a business that has written itself down clearly. The overlap is the real argument for moving now: you are not betting on a timeline, you are removing friction that already exists today.',
        ],
      },
      {
        h2: 'Where to start',
        paragraphs: [
          'Run the [free audit](/audit) to see where your site stands on Discovery, Data Quality, and Actionability — about 30 seconds, with a prioritized fix list and copy-ready code. Work the list in the readiness order above, starting with pricing and structure; those two unlock most of the rest.',
          'If you want the build done for you, the [Agent-Ready Website Build](/services) starts at $2,500, with the full range on [pricing](/pricing). The [agentic funnel guide](/guides/what-is-an-agentic-funnel) is the conceptual map, and the [FAQ](/faq) covers approvals, security, and what we will and will not claim.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is agentic commerce?',
        a: 'Agentic commerce is commerce in which AI agents — software acting for a user — research vendors, compare pricing and policies, and initiate or complete purchases on the user\'s behalf. It differs from ordinary e-commerce because a machine performs the evaluation steps, often before a human ever sees a page. Human approval still governs payments and other sensitive actions.',
      },
      {
        q: 'Can an AI agent buy my product autonomously today?',
        a: 'Only within limits you or the buyer set: scoped permissions, authentication, and spending caps decide what an agent may do, and payments or record changes should require explicit human approval. Treat claims of fully autonomous purchasing with skepticism, and design your own integrations so a person always confirms sensitive steps.',
      },
      {
        q: 'What is the first thing to publish for agent commerce?',
        a: 'Pricing — visible, current, and on a crawlable page. It is the fact agents and assistants most often need and the one most commonly missing. Then add structured service or product data, machine-readable policies, and integration/security details, in that order.',
      },
      {
        q: 'Does preparing for agents guarantee I will get agent traffic?',
        a: 'No. The category is early, and no one can guarantee agent visits, citations, or purchases. Preparation reduces friction for whatever arrives — including human buyers, assistants, and search — which is the honest reason to do it.',
      },
    ],
    related: ['what-is-an-agentic-funnel', 'agent-ready-website-checklist', 'mcp-for-websites'],
    cta: 'audit',
  },
]
