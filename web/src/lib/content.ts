const raw = import.meta.glob('../content/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export interface Heading {
  id: string
  text: string
  level: 2 | 3
}

export interface ParsedDoc {
  body: string
  headings: Heading[]
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
}

export function nodeText(node: unknown): string {
  if (node == null || node === false) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (typeof node === 'object' && 'props' in (node as any)) {
    return nodeText((node as any).props?.children)
  }
  return ''
}

export function parseDoc(file: string): ParsedDoc {
  const source = raw[`../content/${file}`] ?? ''
  const lines = source.split('\n')

  // strip the first H1, the page header owns it
  let start = 0
  while (start < lines.length && !lines[start].startsWith('# ')) start++
  if (start < lines.length) lines.splice(start, 1)

  // keep line breaks inside the verdict blockquote
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('>') && lines[i + 1]?.startsWith('>')) {
      lines[i] = `${lines[i]}  `
    }
  }

  const body = lines.join('\n').replace(/^\s*\n/, '')
  const headings: Heading[] = []

  for (const line of body.split('\n')) {
    const m2 = /^##\s+(.+?)\s*$/.exec(line)
    if (m2) {
      headings.push({ id: slugify(m2[1]), text: m2[1], level: 2 })
      continue
    }
    const m3 = /^###\s+(.+?)\s*$/.exec(line)
    if (m3) headings.push({ id: slugify(m3[1]), text: m3[1], level: 3 })
  }

  return { body, headings }
}
