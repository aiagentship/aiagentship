const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function inline(text: string): string {
  let out = escapeHtml(text)
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
  return out
}

/**
 * Small, dependency-free Markdown renderer for repository-owned content.
 * Supports headings, paragraphs, lists, blockquotes, fenced code, and inline
 * emphasis, code, and links. Raw HTML is escaped, never trusted.
 */
export function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  let list: 'ul' | 'ol' | null = null
  let index = 0

  const closeList = () => {
    if (list) {
      out.push(`</${list}>`)
      list = null
    }
  }

  while (index < lines.length) {
    const line = lines[index]

    if (/^```/.test(line)) {
      closeList()
      const language = line.slice(3).trim()
      const buffer: string[] = []
      index += 1
      while (index < lines.length && !/^```/.test(lines[index])) {
        buffer.push(lines[index])
        index += 1
      }
      index += 1
      out.push(`<pre><code${language ? ` class="language-${escapeHtml(language)}"` : ''}>${escapeHtml(buffer.join('\n'))}</code></pre>`)
      continue
    }

    if (!line.trim()) {
      closeList()
      index += 1
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      closeList()
      out.push(`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`)
      index += 1
      continue
    }

    if (/^>\s?/.test(line)) {
      closeList()
      const buffer: string[] = []
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        buffer.push(lines[index].replace(/^>\s?/, ''))
        index += 1
      }
      out.push(`<blockquote>${buffer.map(inline).join(' ')}</blockquote>`)
      continue
    }

    if (/^[-*]\s+/.test(line)) {
      if (list !== 'ul') { closeList(); out.push('<ul>'); list = 'ul' }
      out.push(`<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`)
      index += 1
      continue
    }

    if (/^\d+\.\s+/.test(line)) {
      if (list !== 'ol') { closeList(); out.push('<ol>'); list = 'ol' }
      out.push(`<li>${inline(line.replace(/^\d+\.\s+/, ''))}</li>`)
      index += 1
      continue
    }

    closeList()
    const paragraph: string[] = [line]
    index += 1
    while (index < lines.length && lines[index].trim() && !/^(#{1,6}\s|[-*]\s|\d+\.\s|>|```)/.test(lines[index])) {
      paragraph.push(lines[index])
      index += 1
    }
    out.push(`<p>${inline(paragraph.join(' '))}</p>`)
  }

  closeList()
  return out.join('\n')
}
