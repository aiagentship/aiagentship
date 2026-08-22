# AI Agentship repository guide

## Project structure

- `app/` — Next.js App Router pages and machine-readable routes.
- `components/` — reusable page sections and UI components.
- `public/` — static assets such as the AI Agentship logo.
- `middleware.ts` — discovery headers and Markdown content negotiation.

## Key files

- `app/page.tsx` — public homepage and Schema.org JSON-LD.
- `app/developers/page.tsx` — developer and agent discovery portal.
- `app/agents.txt/route.ts` — agent-oriented company profile.
- `app/llms.txt/route.ts` — concise LLM-readable site guide.
- `app/openapi.json/route.ts` — API contract.
- `app/api/agent-readiness/route.ts` — readiness status endpoint.
- `app/.well-known/` — agent card, AI catalog, MCP, OAuth, and skills metadata.

## Discovery links

- https://aiagentship.com/agents.txt
- https://aiagentship.com/llms.txt
- https://aiagentship.com/index.md
- https://aiagentship.com/developers
- https://aiagentship.com/openapi.json
- https://aiagentship.com/.well-known/agent-card.json
- https://aiagentship.com/.well-known/ai-catalog.json
- https://aiagentship.com/.well-known/mcp

## Development

Use Node.js with pnpm. Install dependencies with `pnpm install`, start the preview with `pnpm dev`, and create a production build with `pnpm build`.

## Coding conventions

Use TypeScript, Next.js App Router patterns, semantic HTML, accessible labels, and themed Tailwind tokens. Prefer server components unless interactivity requires a client component. Keep agent-facing metadata truthful: do not claim APIs, credentials, write access, or integrations that are not implemented. Keep discovery endpoints cacheable and return the correct content type.
