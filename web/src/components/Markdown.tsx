import { Children, cloneElement, isValidElement, memo, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { nodeText, slugify } from '../lib/content'
import { ArchitectureDiagram, FlowDiagram, PurchasePlan } from './Diagrams'
import { StackDiagram } from './StackDiagram'

interface Props {
  source: string
}

function labelTable(children: ReactNode): { content: ReactNode; count: number } {
  const nodes = Children.toArray(children)
  let labels: string[] = []

  const thead = nodes.find((node) => isValidElement(node) && node.type === 'thead') as any
  if (thead) {
    const firstRow = Children.toArray(thead.props.children).find(
      (row) => isValidElement(row) && row.type === 'tr',
    ) as any
    if (firstRow) {
      labels = Children.toArray(firstRow.props.children).map((cell) =>
        nodeText((cell as any).props?.children),
      )
    }
  }

  const content = nodes.map((node) => {
    if (!isValidElement(node) || node.type !== 'tbody') return node
    const rows = Children.toArray((node as any).props.children).map((row) => {
      if (!isValidElement(row) || row.type !== 'tr') return row
      const cells = Children.toArray((row as any).props.children).map((cell, index) => {
        if (!isValidElement(cell)) return cell
        return cloneElement(cell as any, { 'data-label': labels[index] ?? '' } as any)
      })
      return cloneElement(row as any, {}, ...cells)
    })
    return cloneElement(node as any, {}, ...rows)
  })

  return { content, count: labels.length }
}

export const Markdown = memo(function Markdown({ source }: Props) {
  const clean = source
    .replace(/✅/g, '✓')
    .replace(/✔️/g, '✓')
    .replace(/⚠️/g, '△')
    .replace(/❌/g, '×')

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2({ children }) {
          return <h2 id={slugify(nodeText(children))}>{children}</h2>
        },
        h3({ children }) {
          return <h3 id={slugify(nodeText(children))}>{children}</h3>
        },
        pre({ children }) {
          const text = nodeText(children).trim()
          if (text.includes('第 5 层') && text.includes('基础设施')) {
            return <StackDiagram />
          }
          if (text.startsWith('自然语言输入') && text.includes('购物意图识别')) {
            return <FlowDiagram text={text} />
          }
          if (text.includes('理解层') && text.includes('入口：')) {
            return <ArchitectureDiagram text={text} />
          }
          if (/^1\s+店铺：/.test(text)) {
            return <PurchasePlan text={text} />
          }
          return <pre>{children}</pre>
        },
        table({ children }) {
          const { content, count } = labelTable(children)
          return (
            <div className={`table-wrap ${count >= 4 ? 'is-wide' : ''}`}>
              <table>{content}</table>
            </div>
          )
        },
        a({ href, children }) {
          const external = !!href && /^https?:/.test(href)
          return (
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer noopener' : undefined}
            >
              {children}
            </a>
          )
        },
        blockquote({ children }) {
          return <blockquote className="callout">{children}</blockquote>
        },
      }}
    >
      {clean}
    </ReactMarkdown>
  )
})
