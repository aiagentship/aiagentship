# AI Agentship — Launch Assets

Part 5 deliverables for the Agentic Funnel launch. Claims discipline applies everywhere:
**never** claim guaranteed AI citations, traffic, leads, meetings, revenue, purchases, rankings,
universal agent compatibility, or certifications.

---

## 1. Headline variations (A/B testing)

The brief's three canonical headlines:

1. **Agentic Funnels for the AI-first buying era.** *(current H1 — category creation)*
2. **Make your business easy for humans to buy from and AI agents to understand.** *(core promise)*
3. **AI-native, agent-ready websites for the agentic era.** *(category language)*

Research-informed alternates for landing-page tests (from `docs/research/aeo-scaling-research.md`):

4. **Your website converts humans. But can AI agents understand it?** — Agentic Funnels: AI-native websites built for the buyers you know and the agents you don't. *(problem/curiosity)*
5. **Your next buyer will ask ChatGPT about you before they ask you.** — Make your business easy for humans to buy from and AI agents to understand. *(urgency)*

Test protocol: one headline per variant, same subheadline and CTA, measure audit-form submissions.

## 2. Meta description (60 words)

> AI Agentship designs Agentic Funnels and AI-native, agent-ready websites for AI startups, developer-tool companies, technical B2B teams, and premium e-commerce brands. Get a free AI-readiness audit and prepare your site for humans, AI assistants, developers, and agents.

*(Live in `lib/offer.ts` as `BRAND.metaDescription`.)*

## 3. LinkedIn post hooks

1. Your website may look great to humans and still be unreadable to AI assistants, developers, and agents.
2. AI buyers do not always click through your site. They ask an AI assistant what your company does—and receive a summary you did not write.
3. Most B2B websites are optimized for Google. Very few are structured for the way developers and AI assistants evaluate companies.
4. An Agentic Funnel is not a robot-themed website. It is premium design for humans plus structured context and safe tools for agents.
5. WebMCP is interesting, but it is not the starting point. Start by making your company easy for AI to understand.

## 4. LinkedIn outreach DM

> Hey [Name]—I looked at [Company]'s site and asked an AI assistant to explain what you do. It got [specific issue] wrong or missed [specific detail].
>
> I build Agentic Funnels: premium websites for humans, structured context for AI assistants, and optional MCP/WebMCP access for developers and agents.
>
> I made a quick 60-second concept showing how [Company] could be easier for both buyers and AI to understand. Want me to send it?

## 5. Launch asset checklist

- [x] Design system (glass/terracotta identity + layer-stack, agent-terminal, audit-score components — `app/globals.css`)
- [x] Logo, colors, typography, favicon (`/logo.png`, `/icon.svg`)
- [ ] Founder photo and bio (placeholder needed — `[ADD PROOF: founder photo and one-line bio]`)
- [ ] 60–90 second walkthrough video (`[ADD PROOF: walkthrough video of the demo site + audit]`)
- [ ] Sample Agentic Funnel Audit report (run the live tool against 2–3 reference sites and publish)
- [x] Sample llms.txt (`/llms.txt` — the site's own file is the sample)
- [x] Sample MCP endpoint documentation (`/agents` + `/.well-known/mcp.json`)
- [ ] Before/after AI assistant summary screenshots (`[ADD PROOF: side-by-side screenshots]`)
- [x] Demo AI-native landing page (this site is the demo — `/#demo`)
- [x] Privacy policy, terms, contact details (contact page + deletion path on audit; add `/privacy` and `/terms` before paid launch)
- [ ] Calendar booking link (`[ADD PROOF: booking URL]` — wire to CONTACT flow)

## 6. QA checklist

### Audit tool
- [x] Audit works on desktop and mobile (responsive results layout)
- [x] URL validation prevents SSRF (private-IP/DNS re-check per redirect hop) and malicious redirects
- [x] Crawler respects robots.txt and rate limits (per IP + per domain)
- [x] Score calculates correctly (Discovery 40 / Data Quality 40 / Actionability 20)
- [x] Results page is shareable (`/audit/[domain]`)
- [x] PDF export works (print-to-PDF layout + button)
- [x] Email capture works (optional, after results; `/api/lead`)
- [x] Audit data deletion path exists (`DELETE /api/audit/[domain]` + email request)

### Agent layer
- [x] llms.txt is publicly accessible (`/llms.txt`)
- [x] Schema validates (Organization + FAQPage + Service/Product JSON-LD via `/schema.json`)
- [x] MCP endpoint is read-only and documented (`/api/mcp`, `/agents`)
- [x] WebMCP degrades gracefully (support detection, `data-webmcp="unavailable"`, no core dependency)
- [x] Ask AI feature cites approved sources and refuses out-of-KB questions
- [x] Human-in-the-loop disclosure on `start_audit_request` (data accessed + action + approval)

### Brand & compliance
- [x] No banned positioning (not generic web agency / SEO / lead-gen framing)
- [x] No unsupported guarantees anywhere (footer disclaimer + FAQ + About)
- [x] One primary CTA per viewport ("Get an Agentic Funnel Audit")
- [x] WebMCP always labeled "Experimental"
- [ ] Accessibility passes keyboard and contrast checks (manual pass before launch)
- [ ] Cross-browser check + broken-link check
- [x] `npm run check:secrets` clean (run before every commit)

---

## Pricing literals (locked)

| Offer | Price |
|---|---|
| Agentic Funnel Audit | Free |
| Agentic Funnel Sprint | From $2,500 |
| Agentic Funnel Framework | $299–$499 one-time |

Custom MCP integrations, agentic commerce implementations, multi-page builds, and ongoing site
management are scoped separately.
