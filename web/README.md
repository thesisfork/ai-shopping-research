# 竞品调研 · AI 购物助手（网页阅读版）

独立于 `../竞品调研/` 的静态阅读器。Vite + React + TypeScript，Notion 式排版。

## 运行

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

> 如果 Vite 报 `Cannot find module @rollup/rollup-darwin-arm64`，执行一次：
>
> ```bash
> npm install --no-save @rollup/rollup-darwin-arm64
> ```
>
> 这是 npm 可选依赖的已知问题，只影响本机安装。

## 构建

```bash
npm run build
npm run preview
```

产物在 `dist/`。使用 hash 路由，可部署到任意静态服务器；本地不要用 `file://` 直接打开。

## 结构

```
web/
├─ scripts/sync-content.mjs   # 从 ../竞品调研 同步 Markdown
├─ src/
│  ├─ content/                # 同步后的 23 份 Markdown（构建前自动生成）
│  ├─ data/docs.ts            # 档案标题、编号、分类
│  ├─ lib/content.ts          # Markdown 解析、标题锚点
│  ├─ lib/router.ts           # #/ 默认打开总览，#/doc/:slug 打开单篇
│  ├─ components/
│  │  ├─ Sidebar.tsx          # Notion 式目录
│  │  ├─ TopBar.tsx           # 面包屑、字号、夜读
│  │  ├─ Article.tsx          # 标题、折叠目录、正文、翻页
│  │  ├─ Markdown.tsx         # GFM 表格 / 引用块 / 宽表卡片化
│  │  ├─ Diagrams.tsx         # 流程、架构、购买方案
│  │  └─ StackDiagram.tsx     # 五层结构图（替换原文 ASCII）
│  └─ styles/global.css       # Notion 式设计系统与响应式
```

## 设计约定

- 只有文档，没有首页、hero、营销区块和 footer。
- 默认打开 `00-总览与竞争格局`；左侧目录切换 23 份档案。
- 正文内容宽 708px，16px / 1.75，标题 40px。
- 右侧没有固定目录栏；长文使用正文顶部的折叠「目录」。
- 顶部栏 48px，正文滚动区独立，滚动条从顶部栏下方开始。
- 侧栏滚动条隐藏；正文滚动条为细灰圆角，不遮挡文字。
- 夜读、字号（15–20px）持久化到 `localStorage`。
- `prefers-reduced-motion`、打印样式、移动端抽屉目录。

## 内容同步

页面唯一来源是 `../竞品调研/*.md`。`npm run dev` / `npm run build` 会先执行 `scripts/sync-content.mjs`。修改原 Markdown 后重启 dev 即可；新增档案还需在 `src/data/docs.ts` 里补一条元数据。

## 口径

资料截至 2026 年 12 月，基于公开报道、厂商发布与第三方研究。部分产品状态存在报道冲突，已在对应档案标注，引用前请二次核实。
