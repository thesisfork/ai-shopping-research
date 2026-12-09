interface Layer {
  layer: string
  title: string
  items: string
  note: string
}

const layers: Layer[] = [
  {
    layer: 'L5',
    title: '基础设施 / 协议层',
    items: 'ACP（OpenAI + Stripe） · UCP（Google） · AP2 · Mastercard Agent Pay · Visa Intelligent Commerce · 支付宝 AI 付 · 微信支付 MCP',
    note: '决定 Agent 能不能合法、安全地付钱',
  },
  {
    layer: 'L4',
    title: '通用 Agent / 浏览器 / 助手',
    items: 'ChatGPT Shopping · Gemini · Copilot Checkout · Perplexity · Meta Muse · Manus · Genspark · Comet',
    note: '能力强、覆盖广，但无中国电商账号体系、无券、平台封杀',
  },
  {
    layer: 'L3',
    title: '电商平台自营 AI 导购',
    items: '千问 + 淘宝 · 京东 AI 购 · 豆包 + 抖音电商 · 美团小美 / 小团',
    note: '有商品、有券、有履约，但只卖自家货、只给自家最优价',
  },
  {
    layer: 'L2',
    title: '手机系统级智能体',
    items: '荣耀 YOYO · 华为小艺 · 小米超级小爱 · OPPO / vivo · Apple Siri',
    note: '有入口、有权限、能跨 App；但受限于厂商能力与商业关系',
  },
  {
    layer: 'L1',
    title: '垂类省钱工具',
    items: 'Honey · Capital One Shopping · 什么值得买 · 慢慢买 · 一淘 / 返利网',
    note: '券和比价数据深，但无 Agent 能力、无下单闭环、体验割裂',
  },
]

export function StackDiagram() {
  return (
    <div className="stack-diagram" role="img" aria-label="AI 购物助手竞争格局的五层结构">
      {layers.map((row) => (
        <div className="sd-row" key={row.layer}>
          <div className="sd-layer">{row.layer}</div>
          <div className="sd-main">
            <div className="sd-title">{row.title}</div>
            <div className="sd-items">{row.items}</div>
          </div>
          <div className="sd-note">{row.note}</div>
        </div>
      ))}
    </div>
  )
}
