# SEO, AEO, and WebMCP operation

The canonical origin is https://www.aiagentship.com. lib/site-content.ts owns the public offers and FAQ. lib/site-guides.ts owns original guide content. lib/site-discovery.ts derives canonical pages, structured data, summaries, full content, and AI index. lib/webmcp-tools.ts defines the shared public tool descriptors and validated browser handlers; its search function also drives the human GET search page.

## Public resources
- /agents.txt is the agent usage guide; /Agents.txt redirects to it.
- /llms.txt summarizes public offers and guides; /llms-full.txt includes the complete guide, FAQ, and offer text.
- /index.md and /guides/<slug>.md expose explicit Markdown. Public content pages support Accept: text/markdown. Negotiated responses are not cached; HTML declares Vary: Accept.
- /ai-index.json and /docs.json describe public pages; /schema.json mirrors homepage JSON-LD.
- /sitemap.xml lists canonical indexable HTML pages with stable modification dates. Search results are noindex and excluded.
- /.well-known/mcp.json describes in-page WebMCP tools. The old server-card path returns the same truthful browser manifest. No remote HTTP MCP or OAuth service is advertised.

## Browser tools
The client-only registration component uses document.modelContext, with a legacy navigator fallback, and loads MCP-B v6 when a runtime is needed. Allowed transport origins are restricted to the current origin. AbortSignal cleanup ties registrations to the React lifecycle. Existing tool names are preserved.

Read tools return MCP content plus structuredContent. Search and navigation inputs are validated, bounded, and limited to public content and an explicit destination allowlist. Navigation changes the visible page and moves focus. Activating a CTA reveals/focuses the corresponding human link and returns its existing URL; it does not complete a purchase, subscription, form, message, or booking. Desktop clients require a compatible browser/bridge.

## Maintenance and verification
1. Update offers and FAQs in lib/site-content.ts, and guides in lib/site-guides.ts. Update SITE_UPDATED when public content changes.
2. Run npm run check:secrets and pnpm build.
3. Run pnpm exec playwright test --timeout=90000 for discovery, actual WebMCP calls, route transitions, human navigation, trackers, and responsive behavior.
4. With a local production server running, run npm run check:discovery -- --base-url http://127.0.0.1:<port>. Omit the argument to audit the live domain.
5. Confirm the GitHub/Vercel checks, deploy, and rerun the public audit.

## Scope
These features improve crawlability, consistency, and tool access. Indexing, rankings, AI citations, and rich-result eligibility are controlled by search and answer engines and are not guaranteed. agents.txt, llms.txt, and ai-index.json are informational discovery aids, not universal requirements. Robots Content-Signal expresses an advisory no-training preference while allowing search and retrieval; it is not authentication or an access-control mechanism. Search Console/Bing verification and third-party directory submissions require the relevant accounts and are not automatically provisioned.

## References reviewed
- https://aeojs.org/ and its configuration reference
- https://docs.mcp-b.ai/packages/global/reference
- https://docs.mcp-b.ai/tutorials/first-tool
- https://webmachinelearning.github.io/webmcp/
- https://webmcplist.com/add-webmcp-to-website/
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

Native Next.js generators are used to avoid a second package overwriting existing robots, sitemap, and discovery routes. MCP-B was updated from 5.1.0 to 6.0.2 to use the documented object-input browser API.
