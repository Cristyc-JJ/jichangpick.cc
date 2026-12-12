# 机场精选 jichangpick.cc｜全站关键词清理与定位纠偏报告 V4.0

**执行日期**：2026-12-12

## 1. 清理目标
全面清理与机场推荐主业务无关的美术/风格词汇（`国产水墨`、`国风水墨美学`、`中国风绘画`、`山水画门户`、`水墨艺术`、`宣纸美学`、`山水专题`、`国风视觉门户`、`水墨知识`、`中国传统美学`、`水墨`、`山水`、`国风`、`宣纸`、`墨韵`），确保其不再出现在全站任何：
- SEO `Title` 与 `Meta Description`
- `H1 / H2 / H3` 标题
- 图片 `Alt` 属性
- URL 路径与导航锚文本
- 品牌简介、文章正文与 `Footer`

## 2. 清理范围与结果
1. **全局配置与公共组件**：清理 `src/data/site.ts`、`src/components/Header.astro`、`src/components/Sidebar.astro`、`src/components/Footer.astro`。顶部导航精简为业务核心 9 项（首页、机场推荐、机场排行榜、品牌档案、套餐价格、机场评测、客户端指南、FAQ、关于我们）。
2. **核心页面与专题页**：清理 `src/pages/index.astro`、`src/pages/about.astro`、`src/pages/terms.astro`、`src/pages/privacy.astro`、`src/pages/updates.astro`、`src/pages/sitemap.astro`、`src/pages/airport-recommend.astro`、`src/pages/airport-ranking.astro`、`src/pages/airport-prices.astro`、`src/pages/articles/index.astro`。
3. **20 篇深度文章（`src/content/articles/*.md`）**：全部检查并替换残留的风格描述词（含 `13-brand-archive-essentials.md` FAQ 中的印章描述）。
4. **关键词映射表（`data/keyword-url-map.csv`）**：同步更新，将核心榜单词及 8 个分类榜词精确映射到 `/rankings/` 及下属 7 个子榜单，避免多页面竞争同一主词。

## 3. 验证结果
- 源码全文检索（排除 CSS 内部样式注释）：`0` 个用户可见或 SEO 相关的风格关键词残留。
- 真实浏览器全页扫描（首页、排行榜、品牌详情页）：`0` 个违禁风格关键词命中。
