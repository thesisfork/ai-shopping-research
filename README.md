# AI 购物助手 · 竞品调研

这是一个研究仓库。内容围绕 AI 购物助手赛道：21 个产品的单篇拆解、五层竞争结构、以及一份行动建议。

在线阅读站点：**https://thesisfork.github.io/ai-shopping-research/**

## 目录

```
.
├─ 竞品调研/                  # 23 份 Markdown 调研正文（唯一内容源）
│  ├─ 00-总览与竞争格局.md
│  ├─ 01-荣耀YOYO智能体.md
│  ├─ …
│  └─ 99-对我们的启示与落地建议.md
├─ web/                       # Notion 式阅读站点（Vite + React + TS）
│  ├─ src/                    # 页面、组件、样式
│  ├─ scripts/sync-content.mjs# 从 ../竞品调研 同步 Markdown
│  └─ package.json
└─ .github/workflows/deploy.yml # GitHub Pages 部署
```

## 本地阅读

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

构建：

```bash
npm run build
npm run preview    # http://localhost:4173
```

## 内容同步

网页正文不在 `web/` 里单独维护。`npm run dev` 和 `npm run build` 会先执行 `scripts/sync-content.mjs`，把 `../竞品调研/*.md` 复制到 `web/src/content/`。改内容只改 `竞品调研/`。

## 部署

推送到 `main` 后，GitHub Actions 会：

1. 在 `web/` 安装依赖
2. 执行 `npm run build`
3. 把 `web/dist` 作为 Pages artifact 发布

首次部署如果 Pages 还没启用，在仓库 **Settings → Pages → Build and deployment** 里把 Source 设为 **GitHub Actions**。

## 说明

- 调研资料截至 2026 年 12 月，基于公开报道、厂商发布与第三方研究。
- 部分产品状态存在报道冲突（如 ChatGPT Instant Checkout 的收缩、Amazon Rufus 是否被 Alexa for Shopping 取代），已在对应文档中标注，引用前请二次核实。
