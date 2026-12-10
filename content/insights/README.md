# Insights content system

Daily, repository-owned articles for `/workflows/insights`. One Markdown file per post. No CMS, no database, no build magic beyond reading this folder.

## Add a post

```bash
npm run new:insight -- "Why billable-hour leakage starts before the invoice"
```

That creates `content/insights/<slug>.md` with the frontmatter below. Edit it, then run the normal checks and deploy.

```yaml
---
title: "Why billable-hour leakage starts before the invoice"
description: "One sentence that answers the search intent. 120 to 160 characters."
date: "2026-12-10"
category: "Billable Hours"
tags: [time capture, invoicing, collections]
author: "AI Agentship"
---
```

Optional `updated` and `slug` fields are supported. The file name is the slug unless `slug` is set.

## Editorial standard

- One topic per post. Answer the question in the first two paragraphs.
- Lead with the business problem, then the operating mechanism, then the next step.
- 700 to 1,200 words. Short paragraphs. Concrete examples over adjectives.
- No em dashes or en dashes. Use a comma, a colon, or a new sentence.
- Use typographic apostrophes (’) in prose.
- Never invent a statistic or a client result. If you cite a number, name the source in the text and link it.
- Link to one relevant diagnostic (`/diagnostics/...`) and one relevant pillar page (`/company-brain`, `/company-harness`, `/agent-factory`, `/adp`, `/ai-departments`).
- End with a clear next step, not a generic "contact us".

## How it ships

- `/workflows/insights` lists every post.
- `/workflows/insights/<slug>` renders it with `BlogPosting` JSON-LD.
- `/workflows/insights.md` is the full-text agent surface.
- `/workflows` features the latest posts, and `sitemap.xml` and `rss.xml` include them automatically.

## Review checklist

- [ ] Frontmatter has title, description, date, category.
- [ ] Quick answer is in the first paragraph.
- [ ] No em or en dashes.
- [ ] No invented numbers.
- [ ] One diagnostic link and one pillar link.
- [ ] `npm run typecheck && npm test && npm run build` passes.
