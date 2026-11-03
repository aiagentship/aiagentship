# AEO / Agent-Readiness Research: Landscape, Protocols, Commerce & Scaling (2025–2026)

Research date: October 2026. For AI Agentship positioning — Agentic Funnels, agent-ready websites, Agent-First Optimization. No claims of guaranteed AI citations, rankings, or revenue are made anywhere in this document.

---

## 1. AEO / GEO landscape: what actually influences AI descriptions of companies

**The evidence base.** The canonical study is the Princeton GEO paper (Aggarwal et al., KDD 2024, arXiv 2311.09735): 9 content tactics tested on 10,000 queries, validated on Perplexity. Five tactics raised AI citation visibility 30–41%: **citing external sources, adding expert quotations, adding statistics, fluency optimization, and authoritative voice**. Four failed or hurt: keyword stuffing (slight degradation on Perplexity), oversimplification, content padding, and persuasive language without proof. The buried finding: GEO helps *lower-ranked* sites far more — "cite sources" produced a 115% visibility lift for sites ranked ~5th in Google, vs. a slight decrease for top-ranked sites. The 2025 SAGEO follow-up found these tactics still work but with smaller effects in production retrieval pipelines, and that structural markup (headings, schema) multiplies claim-level tactics. Princeton's metrics (Position-Adjusted Word Count, Subjective Impressions) remain the industry standard.

**Real vs. hype.** Real: claim-level credibility (citations + stats + named experts), crawlable structure, distinctive writing (LLM homogenization research shows generic content collapses into composite answers regardless of citations), and technical access (robots.txt, renderable HTML). Hype: keyword-density plays repackaged as "AEO," schema-markup-only strategies, and any vendor guaranteeing citations or AI rankings. Google has stated AI Overviews/AI Mode rely on traditional search signals, not llms.txt; OpenAI recommends allowing OAI-SearchBot/GPTBot in robots.txt. What ChatGPT/Claude/Perplexity *say* about a company is a blend of training data, retrieval of third-party coverage (reviews, directories, news, Wikipedia-style sources), and on-site content — so third-party entity corroboration matters as much as your own pages.

**Takeaways.**
- Sell "citation-worthy content engineering," not "AI rankings." The deliverable is claim density: every page audited for external citations, stats with sources + years, and named quotes.
- Distinctiveness is a first-class lever — fluency + proprietary frameworks/terminology beats generic well-written content.
- GEO is the rare channel where small brands can beat entrenched domains; say this to B2B clients who "lost SEO."

## 2. llms.txt: adoption status and honest read

- **Spec**: proposed `/llms.txt` (llmstxt.org) — a curated markdown index at the site root: H1 title, blockquote summary, `##` sections of links (prefer `llms-full.txt` or linked markdown versions) so LLMs find key docs fast. Not a crawl-control file (robots.txt still governs access).
- **Adoption**: SE Ranking's study of ~300,000 domains (Oct 2026) found **10.13%** have llms.txt — flat across traffic tiers (high-traffic sites slightly *less* likely, 8.27%). Not a marker of best-in-class sites.
- **Impact**: the same study found **no correlation between llms.txt presence and AI citation frequency** (Spearman + XGBoost/SHAP; removing the variable *improved* model accuracy). Server-log anecdotes (Reddit, mid-2026) report near-zero bot pulls. Google has publicly said to skip it; GPTBot occasionally fetches it. Some platforms (Webflow University, Framer ecosystem) teach it as onboarding content.
- **Verdict**: cheap insurance and a useful *content-curation artifact* (forces you to enumerate your canonical pages), but not a ranking factor today. Best-practice format still follows llmstxt.org v0.2; keep it short, link to markdown/HTML equivalents, and never let it block or replace robots.txt/sitemap hygiene.

**Takeaways.** Ship llms.txt as a checkbox inside every build (cost ≈ zero, demonstrates fluency with the category), but position it explicitly as "preparedness, not a proven signal" — this honesty is itself a differentiator against hype-selling AEO vendors.

## 3. MCP adoption: the numbers, and WebMCP status

Measured (Digital Applied, Oct 21, 2026, sourcing MCP Registry/npm/PyPI/NVD):
- **47,267 active servers** in the official MCP Registry (vs. ~1,204 at end of 2025); 66% list a remote endpoint (Streamable HTTP dominant).
- SDK downloads: **231.9M/mo** (TypeScript, npm, Sept 2026) + **260.8M/30d** (Python, PyPI); MCP project claims ~500M/mo across Tier-1 SDKs (July 2026).
- **Enterprise**: Stacklok survey (Dec 2025, 300 leaders): 45% of large software firms run MCP in limited/broad production (19% broad), 30% piloting; security cited as top obstacle (64%). OpenAI, Google, Microsoft all support MCP; donated to the Linux Foundation's **Agentic AI Foundation** (Dec 2025; 286 member orgs by Oct 2026). 382 MCP-related CVEs in NVD — security is the real adoption gate.
- Spec now **stateless** (2026-07-28 revision); Roots/Sampling/Logging deprecated. Registry still in preview.

**WebMCP** (browser-native MCP): a W3C Community Group *draft* — **not a standard**. Chrome 149 opened an **origin trial** (post Google I/O 2026) plus `chrome://flags/#enable-webmcp-testing`; Gemini in Chrome is the intended consumer. Sites register JavaScript functions/HTML forms as structured tools agents can call. ChatGPT has shipped related capability; InfoQ, Chrome docs (developer.chrome.com/docs/ai/webmcp) confirm trial status. **Experimental**: prototype against it in demos; do not build production-critical flows on it.

**Takeaways.**
- MCP server counts are noisy (bulk publishers, marketing-mention counts ≠ usage) — quote "47,267 active registry servers, Oct 2026" with source and date.
- For a B2B site, the practical play is **MCP as the API layer for agents**: an MCP server exposing pricing/docs/contact/booking is more "agent-ready" than any meta tag. WebMCP demos make great sales artifacts in 2026–27.
- Security framing (scoped tools, human approval gates) is a credibility signal with enterprise buyers.

## 4. Agentic commerce: what's actually happening

- **Protocols**: ACP (OpenAI + Stripe, Apache 2.0 — discovery → checkout; live in ChatGPT; ~4% merchant fee on Instant Checkout per late-Jan 2026 reports), UCP (Google + Shopify, NRF 2026; 20+ partners incl. Visa/Mastercard/Target/Walmart), AP2 (Google payments authorization), plus Visa TAP (agent identity). All require **merchant opt-in** — the long tail stays invisible.
- **Surfaces**: ChatGPT (~50M shopping queries/day; ~1M Shopify merchants onboarding to ACP) but OpenAI has **scaled back native checkout** toward app-based purchases (Instacart/Target) after only ~12 merchants went live — a signal the UX/economics are unsettled. Perplexity "Buy with Pro" (PayPal, 5,000+ merchants). Google AI Mode agentic checkout. Amazon "Buy for Me" (500k+ products) while suing Perplexity over unauthorized agents. Meta teasing agentic shopping tools (2026).
- **Payments**: Stripe Agentic Commerce Suite (Dec 2025; Wix/WooCommerce/BigCommerce/Squarespace rollout; URBN, Etsy, Coach as early adopters). Mastercard Agent Pay (all US cardholders, Nov 2025). Visa Intelligent Commerce (100+ partners). Startup funding concentrates in payments/identity (Basis Theory $33M, Skyfire $9.5M, Nekuda $5M).
- **Signals**: Adobe — AI referrals convert **31% higher**, **254% more revenue/visit**; AI shopping queries +4,700% YoY (Jul 2024–Jul 2025). Visa: +1,200% YoY agent traffic to retail. Market projections ($135B → $1.7T by 2030, Edgar Dunn) are forecasts, not measurements.

**B2B reality for the next 12 months.** B2B purchases won't be agent-checkout'd at scale this cycle — but *research-stage agent traffic* is already real: agents scraping specs, pricing, comparison data, docs. Prepare: machine-readable product/service data (schema, structured pricing pages, clean APIs), an MCP server or ACP-style structured endpoints for e-commerce clients, allowlisted agent crawlers (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended) in robots.txt, and funnel analytics segmented for agent referrals. Watch Shopify/Stripe merchant tooling — most B2B clients live in those ecosystems.

## 5. Scaling plays for an AI-web / agent-readiness offer

**Productized ladders (real benchmarks, ManyRequests 2026 survey + market scans):**
- Designjoy: solo, $4,995/mo unlimited-design subscription, $130K+ MRR, 48h turnaround, 1 request at a time. Penji: $499 / $995 / $1,995 tiers. Design Pickle ~$1,279/mo.
- Flowout (Webflow): menu of Dev+Design+Copy at $9,900/mo (annual $7,900) + 25/50/100-hour banks → $1M+ ARR in <2 years (Sequoia, Jasper as clients).
- Upspire Labs: fixed-scope **brand sprint $10,000 / 10 working days**, overage $175/h. 55 KNOTS: self-serve product ladder from entry products to retainers.
- SEO/AEO agencies run the top of the ladder: uSERP $10–15k/mo retainers (3-month minimum); "AI visibility" agencies sell a **$10k 30-day pilot** then **$15–25k/mo** retainers (prompt research, citation tracking, entity work) — and pair free audits/roadmaps as the top-of-funnel (DerivateX: free AI-SEO roadmap → 21-day paid diagnostic → retainer).
- FDE model (Palantir, now copied across AI companies): embed builders against real client constraints; pricing power comes from proximity to outcomes. "Forward-Deployed Designer" maps cleanly: embed for 2-week agent-readiness sprints.

**Channel & moat plays.** Agency/partner channel: Framer/Webflow experts programs, Stripe/Shopify partner ecosystems (agentic commerce tooling is a wedge). Vertical specialization: AI-visibility agencies cluster by e-commerce/SaaS; pick one vertical where agent research happens (dev tools, professional services, e-comm). Content moat: publish *original benchmarks* (Princeton-style audits of client categories, "State of agent-readiness" reports) so other writers cite you — DerivateX publishes a Benchmark Report precisely to become the citable source. Viral loops: free "Agent-Readiness Score" audit tool (cf. AEO Engine/visibility checkers) → scored report → sprint; benchmark reports get cited by AI engines themselves, closing the loop.

## 6. Pricing benchmarks (2025–2026)

- **Framer/Next.js builds** (BRIX market analysis, Nov 2025): 10-page site **$5k–$35k** (freelancer $5–10k; small studio $8–20k; mid agency $15–35k). Medium 11–40 pages w/ CMS: avg mid-agency **$18–36k**. Large (41–100 pp): $36–126k. Enterprise: $126–178.5k+. Top-agency minimums: BRIX $10k, Aerolab $20k+. Rule of thumb: complexity × agency-tier × $3,000.
- **Hourly**: freelancers $50–90/h; agencies $100–200+/h.
- **Retainers**: $2–4k/mo (20–40h) standard; $4–7.5k/mo (50–80h) heavy.
- **Subscriptions**: "unlimited" design/Framer $1,999–$4,995/mo, 1 request at a time, 48–72h SLA.
- **Design sprints/brand sprints**: $10k fixed / 10 days (Upspire); premium positioning supports $15–25k for strategy+build sprints.
- **AEO/AI-visibility services**: free audit → $10k pilot → $15–25k/mo retainer (agency-tier); lighter SMB AEO retainers run $2–10k/mo.

---

## What we should do

1. **Ladder, in writing**: Free Agent-Readiness Audit (scored, 24h turnaround) → **$2,500 AEO/agent-readiness sprint** (2-week fix pass) → **$15–25k premium website/agentic-funnel build** (10pp benchmark $5–35k; charge mid-agency tier at minimum) → **$3–7.5k/mo retainer** (20–80h optimization + monitoring) → **$299–499 template/toolkit** as the self-serve floor.
2. Price the sprint at $2.5k confidently — it sits below Upspire's $10k brand sprint and above freelance $50–90/h noise; it is a *diagnostic+fix* product, not a mini-website.
3. Use the FDE story ("Forward-Deployed Designer") explicitly; borrow Palantir's credibility framing: we embed, we ship against your real constraints.
4. Every build ships the agent-readiness pack: llms.txt (positioned as preparedness), robots.txt agent allowances, schema.org entities, structured pricing/docs pages, citable stats — checklist as deliverable.
5. Build the audit tool ("Agent-Readiness Score") as the viral loop; score = claim density (Princeton's 3 counts: citations/quotes/stats) + structure + agent-access. Free tier gates the full report.
6. Publish one original benchmark per quarter ("State of Agent-Readiness in [vertical]") with named stats + methodology — designed to be the source AI engines quote.
7. Content moat = Princeton tactics applied to ourselves: every page gets external citations, statistics with source+year, named quotes; distinctive vocabulary ("Agentic Funnel", "Agent-First Optimization") to beat LLM homogenization.
8. Never promise citations/rankings; sell measurable deliverables (pages rebuilt, score deltas, agent-access verified, structured data shipped) — this honesty is the trust wedge vs. hype AEO vendors.
9. Vertical pick: start with B2B SaaS + professional services (where buyers already research with ChatGPT); use e-commerce/agentic-commerce readiness (Shopify/Stripe/ACP) as the 2027 expansion.
10. Partner channel: Framer/Webflow expert programs + Stripe/Shopify partner listings; co-sell with SEO agencies who lack agent-readiness implementation.
11. MCP offering: "MCP server for your company" as a $2.5–5k add-on (docs/pricing/booking exposed as tools) — early, defensible, demoable; pair with a WebMCP prototype as a sales artifact, flagged experimental.
12. B2B agentic-commerce prep as a scoped checklist (structured data, crawler access, agent-referral analytics) inside every build — realistic for 12 months, no checkout theater.
13. Subscription tier ($2–3k/mo, 1 request at a time, 48h SLA) only after 3+ retainer clients prove throughput — follow Designjoy's ruthless scope discipline.
14. Track benchmarks like a scientist (claim counts, score deltas, agent-crawler hits in logs) so every case study carries named numbers — the exact format generative engines extract.

---

## Sources

- Aggarwal et al., "GEO: Generative Engine Optimization," KDD 2024 — https://arxiv.org/pdf/2311.09735 (summary + application: https://derivatex.agency/blog/princeton-geo-paper-plain-english/)
- SE Ranking, "LLMs.txt: Why Brands Rely On It and Why It Doesn't Work" (300k-domain study, Oct 2026) — https://seranking.com/blog/llms-txt/
- llms.txt proposal v0.2 — https://llmstxt.org/
- Digital Applied, "MCP Adoption Statistics 2026" — https://www.digitalapplied.com/blog/mcp-adoption-statistics-2026-model-context-protocol
- Chrome for Developers, "WebMCP" (origin trial, Chrome 149) — https://developer.chrome.com/docs/ai/webmcp
- InfoQ, "WebMCP Standard Proposal for Agentic Web Actuation" (Jun 2026) — https://www.infoq.com/news/2026/06/webmcp-web-agent-standard-chrome/
- OpenAI, "Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol" — https://openai.com/index/buy-it-in-chatgpt/
- Stripe, "Developing an open standard for agentic commerce" — https://stripe.com/blog/developing-an-open-standard-for-agentic-commerce
- Rye, "The Agentic Commerce Landscape 2026" — https://rye.com/blog/agentic-commerce-startups
- Payments Dive, "Stripe's slower view of agentic commerce" (Feb 2026) — https://www.paymentsdive.com/news/stripes-slower-view-of-agentic-commerce/813056/
- ManyRequests, "13 Productized Agency Examples with Pricing" (2026) — https://www.manyrequests.com/blog/productized-agency-examples
- BRIX Templates, "How much does a Framer website cost in 2026" — https://brixtemplates.com/blog/how-much-does-a-framer-website-cost
- WebMarket Florida, AI Visibility agency pricing ($10k pilot / $15–25k retainer) — https://webmarketflorida.com/learn-aeo/best-ai-visibility-agency-for-ecommerce-brands/
- Stacklok, "State of Model Context Protocol in Software 2026" (Dec 2025 survey) — cited via Digital Applied (above)
- Anthropic, "Introducing the Model Context Protocol" — https://www.anthropic.com/news/model-context-protocol
- Context Studios / Forbes / Galde on the Forward-Deployed Engineer model — https://www.contextstudios.ai/blog/forward-deployed-engineers-palantir-model , https://www.forbes.com/sites/stevebanker/2026/07/10/palantir-and-forward-deployed-engineering-what-should-we-believe/
