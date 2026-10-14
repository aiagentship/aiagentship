# SEO, AEO, and agent-ready discovery design

## Outcome
Humans and browser agents can discover AI Agentship, understand the FDO offers, find practical answers, and navigate the same public website. Preserve current offers, prices, CTA links, visual language, and existing public tool names.

## Design
One catalog supplies metadata, canonical URLs, structured data, guides, machine-readable content, tool descriptors, and browser handlers. Use Next.js server routes rather than a second generator that could overwrite existing discovery routes. Follow aeo.js output patterns without adding a competing runtime. Fix sitemap fragments and inconsistent origins. Add a generated social card, proper per-page metadata, linked FAQ/offer/organization schema, and indexable original guides.

Public resources: agents.txt (agent usage guide), Agents.txt (case-compatible alias), llms.txt (summary), llms-full.txt (full public content), index.md and guide markdown, ai-index.json, schema.json, and the existing well-known discovery paths. No fake server-side MCP endpoint or OAuth capability. Robots allows public search and answer retrieval and preserves the existing no-training preference.

WebMCP runs client-side on all HTML pages. Prefer document.modelContext, retain compatible navigator fallback, and load the supported polyfill/runtime in browsers that need it. Register validated, bounded tools; return MCP-shaped structured results. Share descriptors with discovery manifests. Support real tool discovery/execution, lifecycle cleanup, semantic button mapping, section navigation with focus, plan comparison, FAQ and guide search, and returning approved next-step URLs. Tools do not complete payments, submit forms, or book appointments.

Guides explain FDO practice, AI-native operations, and agent-ready workspaces with concrete steps and human-review responsibilities. Add human-visible links and an /agents reference page for browsing the same public resources.

## Acceptance
Canonical origins and titles agree. Sitemap contains real indexable pages without fragments. Machine outputs reflect the same prices, FAQs, and guides as HTML. Real browser calls discover and execute tools, reject invalid input, navigate visibly, and survive React remounts. All human CTAs and keyboard interactions continue working. Credential scan, build, discovery audit, browser tests, and live route verification must pass before completion.

## Decisions
Build on the existing Next.js routes to prevent duplicate SEO files. Existing shared task workspace is clean apart from pre-existing .enola; use a dedicated feature branch and leave that content untouched. No paid service, external credential transmission, directory submission, or invented client results are part of this implementation.
