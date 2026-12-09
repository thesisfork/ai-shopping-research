# 16. Wizard

> 竞争关系：间接竞品（海外，产品形态参考）
> Marc Lore 和 Melissa Bridgeford 做的电商原生 AI 购物 Agent。对话选品，只给 Top 5，Best Buy 原生结账，Mastercard Agent Pay 通过 Stripe 支付，对消费者免费。
> 置信度：高（Wizard 官方新闻稿 + PYMNTS + Toolradar）

---

## 1. 基本信息

| 项 | 内容 |
|---|---|
| 公司 | Wizard |
| 创始人 | Marc Lore、Melissa Bridgeford |
| 上线 | 2026-02-11 公开发布 |
| 定位 | 「purpose-built for ecommerce」的 AI Shopping Agent |
| 市场 | 美国 |
| 定价 | 对消费者免费；向零售商收费；承诺不卖排名 |
| 结账 | Best Buy 原生结账（首个）；计划扩展「universal cart」 |
| 支付 | Mastercard Agent Pay via Stripe Shared Payment Tokens + Mastercard Insight Tokens（2026-04-30） |
| 融资 | NEA、Accel |

---

## 2. 能力拆解

### 2.1 产品设计
- 对话式查询：「best noise-canceling headphones for gym and travel under $300」。
- 分析数百万数据点：富化商品属性、用户评论、编辑来源，用专有排序。
- **只给 Top 5 推荐** + 详细洞察 + 评论分析。
- 视觉化 UI：价格、对比、视觉发现。
- 原生结账：从 query 到 checkout 在一个界面完成。

### 2.2 商业模式
- 对消费者免费。
- 向零售商收费用。
- 公开承诺「不卖 placement」（不卖排名）。
- 目标：成为「universal cart」，一次点击在多个零售商下单。

### 2.3 支付
- Mastercard Agent Pay：Agent 代表用户安全发起并完成交易。
- Mastercard Insight Tokens：让 Agent 获取「地理维度的消费洞察」，用于个性化发现。
- 通过 Stripe Shared Payment Tokens 实现。

---

## 3. 它强在哪

电商原生。它不是通用助手加一个购物插件，从第一天就按购物流程设计。

只给 Top 5，附理由。消费者要的不是无限选项，是能信的那个。这个产品结构比堆结果更接近真实决策。

原生结账加 universal cart，路径最短。从 query 到 checkout 在一个界面完成，不用跳来跳去。

不卖排名是公开承诺。对建立中立心智有用，虽然执行起来难。

支付上有新东西。Agent Pay 加 Insight Tokens，把支付和个性化连在一起。

---

## 4. 它的软肋

原生结账伙伴只有 Best Buy。截至 2026 年 9 月，Amazon、Walmart、Target 都不在。

它不 surface Amazon。Modern Retail 2026 年 2 月报道过，覆盖受限。

美国 only。

universal cart 还只是愿景。

它依赖零售商配合。没有商家接入，就没有结账。

---

## 5. 关键数据

| 指标 | 数值 | 置信度 |
|---|---|---|
| 发布 | 2026-02-11 | 官方，高 |
| 原生结账 | Best Buy | 官方，高 |
| 支付合作 | Mastercard Agent Pay + Stripe（2026-04-30） | 官方，高 |
| 推荐数 | Top 5 | 官方，高 |
| 融资 | NEA、Accel | 官方，高 |

---

## 6. 对我们的启示

Top 5 加理由，再加不卖排名，是最适合建立信任的产品结构。用户不需要看 50 个结果。

原生结账要逐个谈。别等 universal cart，先拿下一个品类头部做标杆。

Agent Pay 加 Insight Token 的思路值得学。支付不只是付钱，还能带回来消费洞察，用于下一次推荐。

对消费者免费、向商家收费，是可持续的中立模式，前提是我们能带来增量。

Wizard 只有 Best Buy，中国也没有。我们可以做多平台、多商家。它不做券、不做价格史、不做二手和海外。

如果 Wizard 的 universal cart 跑通，海外的跨商家购物车会被它占据。我们要在中国和跨境做同样的事。

---

## 7. 竞争关系判断

| 维度 | 判断 |
|---|---|
| 直接程度 | ★★☆☆☆（海外） |
| 短期威胁 | 低 |
| 长期威胁 | 中（模式会被复制） |
| 合作可能 | 低 |

---

## 8. 信息源

- Wizard 官方新闻稿《Wizard Launches AI Shopping Agent Purpose-Built for Ecommerce》（2026-02-11）
- PYMNTS《Mastercard and Stripe Help Wizard Personalize Agentic Shopping》（2026-04-30）
- Toolradar《Best AI Shopping Agents 2026》
- Modern Retail（2026-02）关于 Wizard 不 surfacing Amazon
