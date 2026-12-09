import { useMemo } from 'react'
import { docs, docBySlug } from '../data/docs'
import { parseDoc } from '../lib/content'
import { Markdown } from './Markdown'

interface Props {
  slug: string
}

function stripLeadingMeta(body: string) {
  const lines = body.split('\n')
  let i = 0
  while (i < lines.length && (lines[i].startsWith('>') || !lines[i].trim() || lines[i].trim() === '---')) {
    i++
  }
  return lines.slice(i).join('\n')
}

export function Article({ slug }: Props) {
  const doc = docBySlug.get(slug)
  const parsed = useMemo(() => (doc ? parseDoc(doc.file) : null), [doc?.file])

  if (!doc || !parsed) {
    return (
      <article className="article">
        <h1>页面不存在</h1>
        <p>
          <a href="#/">回到总览与竞争格局</a>
        </p>
      </article>
    )
  }

  const h2 = parsed.headings.filter((h) => h.level === 2)
  const index = docs.findIndex((d) => d.slug === doc.slug)
  const prev = docs[index - 1]
  const next = docs[index + 1]

  return (
    <article className="article">
      <h1>{doc.title}</h1>

      {h2.length >= 4 && (
        <details className="page-toc">
          <summary>目录</summary>
          <ul>
            {h2.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="doc-body">
        <Markdown source={doc.slug === 'overview' ? stripLeadingMeta(parsed.body) : parsed.body} />
      </div>

      <nav className="pager" aria-label="文档翻页">
        {prev ? (
          <a href={`#/doc/${prev.slug}`}>
            <span>上一篇</span>
            {prev.title}
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a href={`#/doc/${next.slug}`} className="is-next">
            <span>下一篇</span>
            {next.title}
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}
