# 15. Microsoft Copilot Checkout

> 竞争关系：间接竞品（海外，协议/结账参考）
> 微软在 2026 年 1 月的 NRF 发布 Copilot Checkout。用户在 Copilot 对话里点 Buy，支付走 PayPal、Stripe、Shopify 或 Etsy，Shopify 商家自动入驻，也可以退出。
> 置信度：中高（Microsoft 官方 + Search Engine Roundtable + Business Standard）

---

## 1. 基本信息

| 项 | 内容 |
|---|---|
| 公司 | Microsoft |
| 产品 | Copilot Checkout + Brand Agents |
| 发布 | 2026-01（NRF 2026） |
| 载体 | Copilot.com（美国先行）、Bing、MSN、Edge |
| 支付 | PayPal、Stripe、Shopify、Etsy；Mastercard Agent Pay、Visa Intelligent Commerce |
| 商家 | Urban Outfitters、Anthropologie、Ashley Furniture、部分 Etsy 卖家 |
| 机制 | Shopify 商家**自动入驻** Copilot Checkout，可 opt out；非 Shopify 商家可申请 |

---

## 2. 能力拆解

### 2.1 Copilot Checkout
- 用户问「帮我选一盏床头灯」→ Copilot 给推荐 + 「Details」+「Buy」。
- 点 Buy → 对话内填地址/支付 → 完成订单，不跳转商家站点。
- 商家仍是 Merchant of Record，负责支付、履约、数据；微软控制界面。

### 2.2 Brand Agents
- 为 Shopify 商家提供「品牌专属 AI 导购」，用品牌自己的商品目录训练。
- 部署在品牌官网，回答产品问题、引导购买。
- 官方称「几小时部署，不是几周」，并带分析。

### 2.3 与竞品的差异
- vs OpenAI：OpenAI 收缩了站内结账，微软反而在扩张。
- vs Google：Google 仍在「发现 + 导流 + 印度试点」，微软直接做站内结账。
- vs Amazon：微软没有履约，依赖商家。

---

## 3. 它强在哪

自动入驻解决冷启动。Shopify 商家默认进来，不想做再退出，比 OpenAI 的申请制快得多。

分发广。Copilot、Bing、Edge、MSN、Windows，触达量很大。

支付伙伴全。PayPal、Stripe、Shopify、Etsy，加上卡组织的 Agent Pay，用户常用的方式都覆盖了。

Brand Agents 是 B 端的切入点。帮商家做官网 AI 导购，C 端和 B 端能互相带。

企业信任也是优势。微软在合规和安全上有背书，商家更愿意把结账交给它。

---

## 4. 它的软肋

商家覆盖还小。首批只有几家零售商和部分 Etsy 卖家。

中国不可用。

Copilot 的购物心智弱。用户更多把它当办公助手，不会专门打开它买东西。

它没有价格史、券和比价。它是结账层，不是省钱层。

错误处理也不透明。媒体质疑 AI 选错商品或条款不一致时怎么兜底，微软没有公开。

---

## 5. 关键数据

| 指标 | 数值 | 置信度 |
|---|---|---|
| 发布 | 2026-01 NRF | 官方，高 |
| 首批商家 | Urban Outfitters、Anthropologie、Ashley、Etsy | 官方，高 |
| 支付伙伴 | PayPal/Stripe/Shopify/Etsy | 官方，高 |
| 市场 | 美国先行 | 官方，高 |

---

## 6. 对我们的启示

默认入驻加可退出，是推动商家接入最快的方式，前提是我们有流量。没有流量，商家不会理我们。

B 端 Brand Agent 可以做第二曲线。帮商家做官网 AI 导购，同时拿到商品和库存数据。

支付伙伴要多接几家。PayPal、Stripe、支付宝、微信，不要绑死一家。

Merchant of Record 留给商家。我们不碰资金、不碰履约，合规成本最低。

微软没有省钱能力。我们可以做结账之前的比价和券。

微软的购物心智弱，中国更弱。Copilot 在中国不可用，这块市场它进不来。

如果微软和 Shopify 把 Brand Agent 加 Checkout 做成标准，商家会绕过我们。我们要么做多平台聚合，要么做商家服务商。

---

## 7. 竞争关系判断

| 维度 | 判断 |
|---|---|
| 直接程度 | ★★☆☆☆（海外） |
| 短期威胁 | 低 |
| 长期威胁 | 中 |
| 合作可能 | 低 |

---

## 8. 信息源

- Search Engine Roundtable《Microsoft Introduces Copilot Checkout & Brand Agents》（2026-01-09）
- Business Standard《Microsoft Copilot adds checkout to rival ChatGPT, Perplexity shopping》
- Analytics Insight《Microsoft Copilot Checkout Brings AI-Powered Shopping to Chat》
- Microsoft NRF 2026 发布信息
