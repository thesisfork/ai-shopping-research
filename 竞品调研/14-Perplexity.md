# 14. Perplexity（Buy with Pro / Comet）

> 竞争关系：间接竞品（海外，体验参考）
> Perplexity 把答案引擎变成购物入口。Buy with Pro 给订阅用户个性化推荐和一键购买，Comet 浏览器让 Agent 在页面里直接操作，PayPal 提供 5000 多家商家的站内结账。
> 置信度：中高（Perplexity 官方 + PayPal 新闻稿 + 多家媒体）

---

## 1. 基本信息

| 项 | 内容 |
|---|---|
| 公司 | Perplexity AI |
| 产品 | Buy with Pro、Comet 浏览器、Shopping 体验 |
| 上线 | Buy with Pro 2024 年底发布，2025–2026 扩展 |
| 支付 | PayPal（2025 起）；5000+ 商家 |
| 市场 | 美国为主 |
| 定价 | Buy with Pro 面向付费订阅用户；后续推免费版 |
| 合作商家 | Abercrombie & Fitch、Ashley Furniture、Fabletics、Adorama、Newegg 等 |

---

## 2. 能力拆解

### 2.1 Buy with Pro
- 检测购物意图，结合用户历史搜索做个性化推荐。
- 商品卡 + 价格 + 评论 + 一键购买。
- PayPal 站内结账，用户不离开 Perplexity。
- 订阅用户免运费（部分商品）。

### 2.2 Comet 浏览器
- 浏览器内置 Agent，能「读懂当前页面 + 跨标签页操作」。
- 适合「打开四个商品页，帮我选一个」的研究型购物。
- 需要用户监督；有 prompt injection 风险（Brave 2025-08 披露，LayerX 命名 CometJacking）。

### 2.3 定位
- 不是「最便宜」，是「研究得最清楚 + 买得最快」。
- 目标用户是「愿意做功课、但不想开十个标签页」的人。

---

## 3. 它强在哪

答案、引用、行动放在一起。比价时每个结论都有来源，可信度比纯推荐高。

PayPal 结账覆盖 5000 多家商家，用户不用重新绑卡，信任门槛低。

Comet 能在页面里操作。遇到没有 API 的站点，它读页面、跨标签页比较，接近「AI 操作浏览器」。

订阅制加免运费，不靠广告，中立性比较好。

客单价也高。有报道称 Perplexity 的客单高于其他 AI 购物渠道，说明它的用户愿意为「选对」付钱。

---

## 4. 它的软肋

商家覆盖还是有限。5000 家，和淘宝、京东不是一个量级。

它不能跨平台比券后价。美国券体系简单，Perplexity 也没有自动试券的能力。

Comet 有安全风险。prompt injection 和 CometJacking 都出现过，登录态下风险更高。

中国不可用。

付费墙也限制了规模。Buy with Pro 最初只对付费用户开放。

---

## 5. 关键数据

| 指标 | 数值 | 置信度 |
|---|---|---|
| PayPal 商家 | 5000+ | PayPal/Perplexity，高 |
| Buy with Pro 发布 | 2024 年底 | 媒体，高 |
| Comet 漏洞披露 | 2025-08（Brave） | 安全研究，高 |
| 市场 | 美国为主 | 官方，高 |

---

## 6. 对我们的启示

有引用的推荐能提升信任。每个价格和券都标来源、时间，用户会更愿意信。

订阅制加免运费或返现，比广告更健康。用户付了钱，我们就不必靠商家排序赚钱。

浏览器和页面内 Agent 适合非结构化、无 API 的场景，但要加强安全。隔离登录态、限制动作范围，别让 Agent 拿着用户的 cookie 到处点。

研究型购物是高价值人群。他们愿意为「选对」付费，不只是为「便宜」。

Perplexity 没有中国电商、没有券、没有履约。券后价加代操作，是它做不到的。

它的安全风险是我们的机会。主打本地执行、最小权限、不碰密码，会比一个云端 Agent 更容易被信任。

如果 Perplexity 用 Comet 把浏览器内比价和结账跑通，海外的代操作会被它占据。我们要在中国和跨境建立差异。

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

- PayPal 新闻稿《PayPal enables PayPal merchants to become discoverable within Perplexity》（2026）
- TechResearchOnline《Perplexity Unveils 'Buy With Pro' AI Shopping Agent》
- Business Insider / CNBC 相关报道
- Brave / LayerX 关于 Comet 的安全研究（2025）
