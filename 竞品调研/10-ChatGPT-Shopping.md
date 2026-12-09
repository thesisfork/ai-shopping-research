# 10. ChatGPT Shopping

> 竞争关系：间接竞品（海外，模式参考）
> OpenAI 曾用 Instant Checkout 加 ACP 做「在 ChatGPT 里买完」，商家不买账。Shopify 数百万商家里只有约 12 家上线。2026 年 3 月收缩，转向发现、对比和导流。
> 置信度：中高（The Information、OpenAI 官方口径、多方报道；部分细节存在冲突）

---

## 1. 基本信息

| 项 | 内容 |
|---|---|
| 公司 | OpenAI |
| 产品 | ChatGPT Shopping（原 Instant Checkout） |
| 上线 | Instant Checkout 2025-09；2026-03 收缩 |
| 协议 | Agentic Commerce Protocol（ACP，与 Stripe 共创，Apache 2.0） |
| 合作 | Etsy、Shopify（曾称 100 万+ 商家）、Walmart、Target、PayPal |
| 市场 | 美国为主，逐步扩展 |
| 规模 | ChatGPT 周活 9 亿+；每周约 3.5 亿次购物相关查询；每天约 5000 万次购物查询 |
| 定价 | 购物功能对用户免费；商家成交抽佣（比例未公开） |

---

## 2. 发生了什么（时间线）

| 时间 | 事件 |
|---|---|
| 2025-09 | 发布 Instant Checkout + ACP，Etsy 首发，宣称覆盖 100 万+ Shopify 商家 |
| 2025-10 | PayPal 接入，支持 ChatGPT 内支付 |
| 2026-01 | Microsoft Copilot Checkout 跟进（也用 ACP） |
| 2026-03 | The Information 报道 OpenAI 收缩站内结账；OpenAI 确认「初始版本灵活性不足，允许商家用自己的结账」 |
| 2026-03 之后 | 转向 discovery-first：对话内展示/对比商品，点击跳转商家站点成交 |
| 2026-06 | Visa + OpenAI 合作，ChatGPT/Codex Agent 可在任意 Visa 商户购买 |

Instant Checkout 存续约 5 个月，Shopify 数百万商家中只有约 12 家真正上线。这是平台推不动商家的典型案例。

---

## 3. 它强在哪

流量最大。9 亿周活，是最大的 AI 购物入口。任何商家都绕不开这个量。

发现能力强。对话式约束、图片上传、并排对比价格、评论和参数，这些是搜索框做不到的。

协议走在前面。ACP 定义了购物车、结账、履约和委托支付，和 Google UCP、AP2 并列，是行业标准之一。

支付生态也齐。Stripe、PayPal、Visa 都接进来了。

对用户免费，对商家的「发现」也免费，只在成交时抽佣。这个模式容易起量。

---

## 4. 它的软肋

商家不买账。站内结账要求商家改系统、让出结账控制权、承担归因争议，最后只有 12 家 Shopify 商家上线。

覆盖有限。商品来自 ACP 商家集，不是全网。Amazon 明确不接受。

价格和库存的准确性也被质疑。Amazon CEO 公开说第三方 Agent「价格和商品信息经常不对」。

它没有中国生态。淘宝、京东、拼多多、抖音都不在。

购物也不是 OpenAI 的主战场。它的重心在模型、企业和 Agent 平台，购物只是场景之一。

---

## 5. 关键数据

| 指标 | 数值 | 置信度 |
|---|---|---|
| 周活 | 9 亿+ | OpenAI，高 |
| 每周购物查询 | 3.5 亿 | Salesforce/Publicis，中高 |
| 每天购物查询 | 5000 万 | OpenAI，中高 |
| Instant Checkout 上线商家 | 约 12 家 Shopify 商家 | The Information，中高 |
| 收缩时间 | 2026-03 | 多方，高 |

---

## 6. 对我们的启示

先发现，后结账。先做「帮用户找到、算清」，再谈「替用户买」。OpenAI 用 5 个月证明，商家不愿意为了一个入口改自己的结账。

能力要协议化。如果要输出给其他 Agent，用 MCP 或 ACP 封装，别做成一个封闭插件。

图片输入和并排对比是刚需。用户发一张截图，我们要能给出价格、评论和参数对比。

不要指望商家为我们改系统。先做不改变商家结账的导购，再逐步争取原生结账。

ChatGPT 没有中国电商。我们的全网能力在中国是它进不来的地方。它覆盖的是 ACP 商家，不是全网，非标渠道和长尾商家还有空间。

如果 OpenAI 通过 Visa 和 ACP 把「任意商户可买」跑通，海外的代买门槛会消失。我们要在它进中国之前建立本地壁垒。

---

## 7. 竞争关系判断

| 维度 | 判断 |
|---|---|
| 直接程度 | ★★☆☆☆（海外，模式参考） |
| 短期威胁 | 低（中国不可用） |
| 长期威胁 | 中（若入华或影响跨境） |
| 合作可能 | 低 |

---

## 8. 信息源

- The Information（2026-03-06）关于 Instant Checkout 收缩的报道
- OpenAI 官方声明（2026-03）
- Forkast《Agentic Commerce Protocol (ACP)》
- AdsX《ChatGPT Shopping in 2026: After Instant Checkout》
- Business Standard《Microsoft Copilot adds checkout》
- BGR《You Can Now Shop On ChatGPT Using Instant Checkout》
