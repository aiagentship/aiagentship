// Content schema for the Guides engine (SEO + AEO).
// One source of truth for the HTML pages, JSON-LD, markdown layer, sitemap, and ai-index.

export type ArticleCategory = 'Foundations' | 'Playbooks' | 'Technical'

export type ArticleSection = {
  h2: string
  paragraphs: string[]
  /** Optional bullet list rendered under the paragraphs. */
  list?: string[]
}

export type ArticleFaq = { q: string; a: string }

export type Article = {
  /** URL segment: /guides/<slug> */
  slug: string
  /** Page title without the site suffix (rendered as "<title> | AI Agentship"). */
  title: string
  /** Meta description, kept under ~160 characters. */
  description: string
  category: ArticleCategory
  /** Target search queries this guide is written to earn. */
  keywords: string[]
  /** ISO dates (YYYY-MM-DD). */
  published: string
  updated: string
  readingTime: string
  /** Answer-first summary: 40–70 words that directly answer the title question. */
  answer: string
  /** 3–5 bullet takeaways, shown as a card near the top and in JSON-LD-friendly prose. */
  takeaways: string[]
  /** Body sections. Use **bold**, `code`, and [internal links](/path) inside paragraphs. */
  sections: ArticleSection[]
  /** Visible FAQ block — must match the FAQPage JSON-LD exactly. */
  faqs: ArticleFaq[]
  /** Related guide slugs (2–4 each). */
  related: string[]
  /** Primary conversion for the end-of-article CTA. */
  cta: 'audit' | 'booking' | 'build'
}

/** Inline renderer targets: **strong**, `code`, [label](href). */
export function renderInline(text: string): (string | { type: 'strong' | 'code' | 'link'; value: string; href?: string })[] {
  const tokens: (string | { type: 'strong' | 'code' | 'link'; value: string; href?: string })[] = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) tokens.push(text.slice(lastIndex, match.index))
    const raw = match[0]
    if (raw.startsWith('**')) tokens.push({ type: 'strong', value: raw.slice(2, -2) })
    else if (raw.startsWith('`')) tokens.push({ type: 'code', value: raw.slice(1, -1) })
    else {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(raw)
      if (linkMatch) tokens.push({ type: 'link', value: linkMatch[1], href: linkMatch[2] })
      else tokens.push(raw)
    }
    lastIndex = match.index + raw.length
  }
  if (lastIndex < text.length) tokens.push(text.slice(lastIndex))
  return tokens
}

/** Plain-text form of an article (for RSS, ai-index, and search). */
export function articleToMarkdown(article: Article): string {
  const body = [
    `# ${article.title}`,
    '',
    article.answer,
    '',
    '## Key takeaways',
    '',
    article.takeaways.map((item) => `- ${item}`).join('\n'),
    '',
    ...article.sections.flatMap((section) => [`## ${section.h2}`, '', ...section.paragraphs, '', ...(section.list ? [section.list.map((item) => `- ${item}`).join('\n'), ''] : [])]),
    '## Frequently asked questions',
    '',
    article.faqs.map((faq) => `### ${faq.q}\n${faq.a}`).join('\n\n'),
    '',
    `Source: https://www.aiagentship.com/guides/${article.slug}`,
    `Updated: ${article.updated}`,
  ]
  return body.join('\n')
}
