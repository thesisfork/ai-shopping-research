interface ArchRow {
  label: string
  value: string
  items: string[]
}

function parseArchitecture(text: string): ArchRow[] {
  const rows: ArchRow[] = []
  for (const raw of text.split('\n')) {
    const line = raw
      .replace(/[│|]/g, '')
      .replace(/[┌┐└┘├┤┬┴┼─]/g, '')
      .trim()
    if (!line) continue
    if (line.startsWith('·') || line.startsWith('-')) {
      rows[rows.length - 1]?.items.push(line.replace(/^[·-]\s*/, ''))
      continue
    }
    const match = /^([^：]+)：(.*)$/.exec(line)
    if (match) {
      rows.push({ label: match[1].trim(), value: match[2].trim(), items: [] })
    } else if (rows.length) {
      rows[rows.length - 1].items.push(line)
    }
  }
  return rows
}

export function ArchitectureDiagram({ text }: { text: string }) {
  const rows = parseArchitecture(text)
  return (
    <div className="arch-diagram" role="img" aria-label="技术架构建议：入口、理解、数据、执行、校验五层">
      {rows.map((row, index) => (
        <div className="arch-row" key={`${row.label}-${index}`}>
          <div className="arch-label">{row.label}</div>
          <div className="arch-body">
            {row.value && <div className="arch-value">{row.value}</div>}
            {row.items.length > 0 && (
              <ul className="arch-items">
                {row.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function FlowDiagram({ text }: { text: string }) {
  const steps = text
    .split('\n')
    .map((line) => line.replace(/^\s*→\s*/, '').trim())
    .filter(Boolean)

  return (
    <div className="flow-diagram" role="img" aria-label={`流程：${steps.join('，')}`}>
      {steps.map((step, index) => (
        <div className="flow-step" key={`${step}-${index}`}>
          <span className="flow-dot" aria-hidden="true" />
          <span>{step}</span>
        </div>
      ))}
    </div>
  )
}

export function PurchasePlan({ text }: { text: string }) {
  const rows = text
    .split('\n')
    .map((line) => /^(\d+)\s+([^：]+)：(.*)$/.exec(line.trim()))
    .filter((match): match is RegExpExecArray => !!match)

  return (
    <div className="plan-card" role="img" aria-label="购买方案：店铺、领券、补贴、加购、实付">
      {rows.map((match) => {
        const label = match[2].trim()
        return (
          <div className={`plan-row ${label === '实付' ? 'is-total' : ''}`} key={match[1]}>
            <span className="plan-num">{match[1]}</span>
            <span className="plan-label">{label}</span>
            <span className="plan-value">{match[3]}</span>
          </div>
        )
      })}
    </div>
  )
}
