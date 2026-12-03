# AI Agentship, $20M/Year Service Playbook

The single source of truth for how AI Agentship becomes a $20M/year business: positioning,
offer ladder, conversion loop, SEO/AEO engine, and the unit economics that make the math work.
Companion to `scaling-playbook.md` (tactics) and `launch-assets.md` (copy).

---

## 1. Positioning

**Lead line:** Intelligent systems for firms that sell expertise, dashboards, research, reporting,
and decision support grounded in company knowledge, data, and tools.

**Category we own:** Agent-ready websites and Agentic Funnels, the intersection of premium
conversion design and machine-readable structure for AI assistants, developers, and agents.

**Audience (tight):** AI startups, developer-tool companies, API companies, AI consulting firms,
professional service firms, technical B2B SaaS, high-ticket B2B, and premium e-commerce with
complex/configurable products. Agencies and consultancies are first-class buyers, they resell
and refer.

**Why we win:** Competitors sell "AI SEO" dashboards. We sell the *work*: design + structure +
governance, shipped inside the client's environment by a Forward-Deployed Designer. The audit
tool is the proof, not a slide deck.

**Claims discipline (non-negotiable):** Never guarantee AI citations, rankings, traffic, leads,
revenue, or purchases. We guarantee clarity, structure, and governance, measurable, in our
control. This honesty is the trust wedge that earns the high-ticket work.

---

## 2. Offer ladder (pricing source of truth: `lib/offer.ts`)

| Tier | Offer | Price | Best for | Motion |
|---|---|---|---|---|
| 0 | Agent-Ready Website Audit | Free | Anyone unsure where to start | Self-serve, ~30s, gated full report |
| 1 | Agent-Ready Website Build or Retrofit | From $2,500 (2-4 wks) | B2B SaaS, agencies, professional services | Scoped on design tour session |
| 2 | Full Agentic Funnel Build | $15,000-25,000 | Multi-page sites needing depth + agent integration | Scoped on design tour session |
| 3 | Agentic Funnel | From $5,000 setup + $3,000-7,500/mo | Firms with a repeatable sales/research workflow | Scoped on design tour session |
| 4 | Managed Agentic Growth System | From $7,500/mo | Established firms wanting ongoing outcomes | Retainer |
| 5 | Agentic Funnel Framework | $299 one-time | Freelancers, agencies, technical founders | Self-serve (distribution) |

**Rules**
- Every paid build ships the agent-readiness pack (llms.txt, AI-crawler allowances, schema,
  citable facts, markdown layer). It is the differentiator, not an upsell.
- WebMCP stays an optional add-on ("early-adopter enhancement"), never the headline.
- Premium tiers (2-4) CTA = 15-minute scoping call booking (`https://cal.com/rajivbhusalapp/scopingcall`).
- Audit CTA = `/audit`. Framework CTA = self-serve checkout.

---

## 3. The conversion loop (audit → email → call)

```
Visitor runs free audit (/audit)
  → deterministic score (Discovery 40% / Data Quality 40% / Actionability 20%)
  → teaser: score ring + category bars + top 3 priority titles
  → gate: name + email + website → POST /api/lead (source=audit)
       → Plunk: upsert contact, fire `audit_report_unlocked` event
       → Plunk /v1/send: full HTML report (score, category table, top 5 fixes,
         personalized tips, scoping-call button)  [requires PLUNK_SECRET_KEY]
       → LEAD_WEBHOOK_URL forward (operator-owned CRM, later)
  → unlock: sessionStorage `audit-unlocked:<domain>` OR `?unlocked=1` (email link)
  → full report: all checks + fixes + "Want this fixed" / "Talk through your results" panels
  → CTA: 15-minute scoping call booking (primary) + "See what a build includes" (secondary)
```

**Email (useplunk.com):** `/v1/track` works with the public key (`pk_...`); `/v1/send` requires
the secret key (`sk_...`). Until `PLUNK_SECRET_KEY` is set, unlock still works and `emailSent`
returns `false`, no visitor-facing failure. Keys live in server env only; never in source,
bundles, or logs. Run `npm run check:secrets` before any commit.

**Gating rule:** Teaser free (score + categories + top 3 titles); full check-by-check report,
code fixes, and personalized tips gated behind name + email. This is the lead-capture engine.

---

## 4. SEO/AEO engine (organic traffic)

**Assets shipped**
- `/guides` hub + `/guides/[slug]` for 14 answer-first articles (Foundations, Playbooks, Technical).
- JSON-LD: BlogPosting, FAQPage, BreadcrumbList per article; CollectionPage on hub.
- RSS at `/rss.xml`; sitemap includes guides at priority 0.7; `<link rel="alternate">` in head.
- Markdown layer: `guidesIndexMarkdown()` + `articleMarkdown()` feed `/llms.txt`, `/llms-full.txt`,
  `/ai-index.json`, `/agents.txt`, and content negotiation (`Accept: text/markdown`).
- 14 articles: what-is-an-agentic-funnel, agent-ready-website-checklist, aeo-vs-seo,
  llms-txt-guide, ai-crawlers-robots-txt, schema-markup-for-ai-discovery,
  how-ai-assistants-see-your-website, get-cited-by-ai-search, mcp-for-websites,
  webmcp-explained, agentic-funnel-vs-traditional-funnel,
  how-much-does-an-ai-native-website-cost, website-audit-for-ai-readiness,
  prepare-your-business-for-agentic-commerce.

**Content rules (claims discipline enforced by Playwright on `/`, `/pricing`, `/faq`, `/about`, `/services`)**
- Answer-first 40-70 word summary per page; direct answers above the fold.
- Schema (FAQPage, Service, Organization, Article) to remove ambiguity.
- llms.txt as curation, never sold as a ranking factor (zero measured citation impact).
- No guarantee language anywhere; "what we never claim" disclosure on company page.

**Flywheel**
1. Audit tool output is citable evidence → "State of Agent-Readiness" quarterly benchmark report.
2. Every shareable report (`/audit/<domain>`) carries the scoping-call/audit CTA → inbound.
3. Vertical landing pages over time: "…for developer-tool companies", "…for AI startups",
   "…for professional services", claim-dense, sector-specific FAQs.
4. Guides target category terms: "AI-native website", "agent-ready website", "Agentic Funnel",
   "Agent-First Optimization", "how to get cited by AI search", "llms.txt", "MCP for websites".

**Measurement:** monthly fixed question set across assistants (named? cited URL? which competitor?);
server-log AI crawler fetches (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) and llms.txt/sitemap
hits as leading indicators; citation share as lagging indicator.

---

## 5. The $20M math

**Model: blended high-ticket services + retainers + productized template + managed systems.**

Assumptions at steady state (year 3):
- 40 Agent-Ready Website Builds/mo @ $5,000 avg = $2.4M/yr
- 40 Full Agentic Funnel Builds/yr @ $20,000 avg = $0.8M/yr
- 60 Agentic Funnels/yr setup @ $7,500 avg = $0.45M/yr setup
- 100 Managed Agentic Growth retainers @ $10,000/mo avg = $12.0M/yr
- 80 Agentic Funnel retainers @ $5,000/mo avg = $4.8M/yr
- Framework template: 2,000 sales/yr @ $299 = $0.6M/yr
- Vertical landing + benchmark report sponsorships/consulting: $0.5M/yr

Total ≈ $21.6M/yr. Conservative (retainer-heavy, which is the real $20M engine).

**The real engine is retainers, not builds.** Builds fund acquisition; retainers compound. Target:
≥ 60% of revenue from recurring retainers by year 3. Builds are the wedge; managed systems are
the business.

**Delivery capacity:** Forward-Deployed Designers embedded per client. No scope creep into
outreach/lead-gen/research-intelligence, that discipline IS the brand. Templates + Company
Brain pack make delivery repeatable; target ≤ 2 designer-days per $2,500 build at maturity.

**Acquisition mix at scale:** 40% organic (SEO/AEO engine + audit virality), 30% outbound
(founder-led, 5-10 DMs/day), 20% partner channel (Framer/Next.js consultancies, fractional CMOs,
AI consultancies white-labeling the audit), 10% template funnel (Framework buyers → partners).

---

## 6. Operating model

- Sprint delivery: 2-4 weeks, fixed menu, async-first. Templates make it repeatable.
- Retainer scope: monthly AI-visibility review (run our own audit tool against the client site),
  schema/content upkeep, one new agent surface per quarter, governance (approval gates, data
  boundaries, audit trails).
- Governance is a feature, not overhead: scoped read-only tools, human approval on sensitive
  actions, logged invocations, kill switches.
- No false guarantees anywhere, site, emails, articles, MCP tools. Enforced by Playwright
  claims-discipline test on key pages and by review of every new article.

---

## 7. 90-day milestones

1. **Days 0-30:** ship audit gating + Plunk email (secret key), 50 outbound DMs, 2-3 builds
   at intro pricing for testimonial + audit-report publishing rights. Publish 2-3 guides/week.
2. **Days 30-60:** first benchmark mini-report ("How AI-ready are 50 B2B sites?"), open
   Framework sales, 2 partner conversations, first vertical landing page.
3. **Days 60-90:** first retainer conversion, A/B test headlines per `launch-assets.md`,
   Scoping-call-first CTAs live everywhere, Plunk sequences (nurture + re-engagement) running.

## 8. Open blockers

- **Plunk secret key (`sk_...`):** user selected "paste in chat now" but has not yet provided it.
  `/v1/send` returns 401 without it; unlock still works, `emailSent: false`. Ask user to paste.
- **CRM:** explicitly deferred. Use Plunk now; swap to chosen CRM later via `LEAD_WEBHOOK_URL`.
- **Commit:** all changes uncommitted on `main`. Run `npm run check:secrets` before committing;
  report file locations and rule names, never secret values.

---

*Updated to reflect the post-rebuild offer ladder, audit gating, scoping-call CTAs, and 14-article
guides engine. Keep this document in sync with `lib/offer.ts`, it is the pricing source of truth.*
