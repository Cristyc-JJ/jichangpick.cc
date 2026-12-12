# 国风水墨原创视觉资产、动效系统与验收报告｜jichangpick.cc

**生成日期**：2026-12-12

---

## 一、原创图片资产目录与 Alt 清单

所有资产均存放于 `public/images/ink/`（及 `public/` 根目录的 Favicon / OG / Touch Icon），无水印、无烘焙文字、风格统一：

| 文件名 | 规格 / 格式 | 用途 | Alt 说明 |
|---|---|---|---|
| `hero-shanshui.webp` | 1920×1080 WebP | 首页全宽 Hero 主视觉（左侧留白、右侧远山江舟） | 中国传统水墨山水画卷：青黛远山叠嶂、云海薄雾与江面小舟 |
| `hero-mountain-layer.webp` | 1920×700 WebP | 首页 Hero 第二层远山底图 & 页脚山水收尾 | 装饰性底图 (`alt=""` `aria-hidden="true"`) |
| `edgenova-ink-feature.webp` | 1200×760 WebP | 边缘节点 EdgeNova 专属水墨路线意象插画 | 边缘节点 EdgeNova 专属水墨山峰与专线流动路线插画 |
| `airport-recommend.webp` | 1000×650 WebP | 机场推荐专题插图 | 2026机场推荐专题水墨山水长卷插图 |
| `airport-ranking.webp` | 1000×650 WebP | 机场排行榜专题插图 | 机场排行榜与2027推荐关注方向层叠山峰水墨插图 |
| `airport-price.webp` | 1000×650 WebP | 套餐价格与性价比专题插图 | 高性价比机场与套餐价格算盘书卷水墨插图 |
| `airport-line.webp` | 1000×650 WebP | 稳定机场与线路知识插图 | 稳定机场与江河流线水墨插图 |
| `clash-guide.webp` | 1000×650 WebP | Clash 客户端与设备专题插图 | Clash客户端与现代设备结合的水墨流线插图 |
| `airport-beginner.webp` | 1000×650 WebP | 新手选购专题插图 | 新手选购指南山间小路与石碑水墨插图 |
| `airport-faq.webp` | 1000×650 WebP | 专线百科 / FAQ 专题插图 | IPLC与IEPL专线百科展开卷轴水墨插图 |
| `brand-archive.webp` | 1000×650 WebP | 品牌档案与月付/年付专题插图 | 月付与年付机场品牌书册档案水墨插图 |
| `cloud-left.svg` / `cloud-right.svg` / `cloud-soft.svg` / `cloud-long.svg` | 透明 SVG | 导航栏边缘、Hero 双层云海、侧栏与页脚漂浮云雾 | 装饰性云雾 (`alt=""` `aria-hidden="true"`) |
| `mountain-divider.svg` | 透明 SVG | H2 标题下方山水分隔线 | CSS 背景装饰 |
| `logo-main.svg` / `logo-horizontal.svg` / `logo-square.svg` | 矢量 SVG | 站点主 Logo、横向与方形标识 | 机场精选 JiChang Pick 国风水墨山峰印章 Logo |
| `public/og-image.webp` / `public/apple-touch-icon.png` / `public/favicon.svg` | 1200×630 / 180×180 / SVG | 社交分享图、iOS 图标、浏览器标签图标 | — |

---

## 二、动效组件清单与性能优化

1. **导航栏双侧漂浮云雾**（`Header.astro`）：`cloud-left.svg` 与 `cloud-right.svg` 分别以 36s / 44s 周期反向缓移，`pointer-events: none`。
2. **Hero 双层云海 + 轻量桌面视差**（`index.astro`）：`cloud-long.svg` 与 `cloud-soft.svg` 反向漂浮；桌面端 `pointermove` 触发 2–4px 远山微视差，移动端与 `prefers-reduced-motion` 自动关闭。
3. **按钮朱砂/墨色扩散与按压**（`global.css`）：`.btn::after` 径向光晕扩散 + `translateY(-2px)` 上浮 + `scale(0.97)` 印章按压反馈；搜索按钮采用朱红印章「寻」样式。
4. **滚动进入淡入**（`BaseLayout.astro`）：基于 `IntersectionObserver` 的 `[data-ink-reveal]` 一次性淡入，含 `<noscript>` 兜底与 `prefers-reduced-motion` 静态降级。
5. **侧边栏山水卷轴索引**（`Sidebar.astro`）：顶部浮云装饰、`z-index` 分层、当前路由朱砂高亮、桌面端 `sticky` 可滚动。
