export type CategoryId = 'overview' | 'system' | 'platform' | 'infra' | 'global' | 'tools'

export interface Category {
  id: CategoryId
  name: string
}

export const categories: Category[] = [
  { id: 'overview', name: '总览与结论' },
  { id: 'system', name: '系统级入口' },
  { id: 'platform', name: '平台闭环' },
  { id: 'infra', name: '技术基座' },
  { id: 'global', name: '海外 Agent' },
  { id: 'tools', name: '垂类省钱' },
]

export interface DocMeta {
  slug: string
  num: string
  file: string
  title: string
  category: CategoryId
}

export const docs: DocMeta[] = [
  { slug: 'overview', num: '00', file: '00-总览与竞争格局.md', title: '总览与竞争格局', category: 'overview' },
  { slug: 'honor-yoyo', num: '01', file: '01-荣耀YOYO智能体.md', title: '荣耀 YOYO 智能体', category: 'system' },
  { slug: 'huawei-xiaoyi', num: '02', file: '02-华为小艺.md', title: '华为小艺', category: 'system' },
  { slug: 'xiaomi-xiaoai', num: '03', file: '03-小米超级小爱.md', title: '小米超级小爱 2.0', category: 'system' },
  { slug: 'qwen-taobao', num: '04', file: '04-阿里千问+淘宝.md', title: '千问 + 淘宝', category: 'platform' },
  { slug: 'alipay-aipay', num: '05', file: '05-支付宝AI付.md', title: '支付宝 AI 付', category: 'platform' },
  { slug: 'jd-aigou', num: '06', file: '06-京东AI购.md', title: '京东 AI 购', category: 'platform' },
  { slug: 'doubao-douyin', num: '07', file: '07-豆包+抖音电商.md', title: '豆包 + 抖音电商', category: 'platform' },
  { slug: 'meituan-xiaomei', num: '08', file: '08-美团小美小团.md', title: '美团小美 / 小团', category: 'platform' },
  { slug: 'autoglm', num: '09', file: '09-智谱AutoGLM.md', title: '智谱 AutoGLM', category: 'infra' },
  { slug: 'chatgpt-shopping', num: '10', file: '10-ChatGPT-Shopping.md', title: 'ChatGPT Shopping', category: 'global' },
  { slug: 'google-ucp', num: '11', file: '11-Google-Gemini-UCP.md', title: 'Google Gemini / UCP', category: 'global' },
  { slug: 'amazon-rufus', num: '12', file: '12-Amazon-Rufus.md', title: 'Amazon Rufus', category: 'global' },
  { slug: 'meta-muse', num: '13', file: '13-Meta-Muse.md', title: 'Meta Muse', category: 'global' },
  { slug: 'perplexity', num: '14', file: '14-Perplexity.md', title: 'Perplexity', category: 'global' },
  { slug: 'copilot-checkout', num: '15', file: '15-Microsoft-Copilot-Checkout.md', title: 'Microsoft Copilot Checkout', category: 'global' },
  { slug: 'wizard', num: '16', file: '16-Wizard.md', title: 'Wizard', category: 'global' },
  { slug: 'honey', num: '17', file: '17-Honey.md', title: 'Honey', category: 'tools' },
  { slug: 'capital-one', num: '18', file: '18-CapitalOne-Shopping.md', title: 'Capital One Shopping', category: 'tools' },
  { slug: 'smzdm', num: '19', file: '19-什么值得买.md', title: '什么值得买', category: 'tools' },
  { slug: 'manmanbuy', num: '20', file: '20-慢慢买.md', title: '慢慢买', category: 'tools' },
  { slug: 'etao-fanli', num: '21', file: '21-一淘返利网.md', title: '一淘 / 返利网', category: 'tools' },
  { slug: 'takeaways', num: '99', file: '99-对我们的启示与落地建议.md', title: '对我们的启示', category: 'overview' },
]

export const docBySlug = new Map(docs.map((d) => [d.slug, d]))
