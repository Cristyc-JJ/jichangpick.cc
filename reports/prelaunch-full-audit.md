# 机场精选 jichangpick.cc｜上线前全站现状审计报告

**审计日期**：2026-12-12  
**审计范围**：`src/pages/`、`src/components/`、`src/data/`、`src/styles/`、`public/images/`、`dist/`

---

## 一、全站页面与内容盘点（整改前基线）

1. **当前可索引静态页面总数**：47 个可索引页面 + 2 个 `noindex` 页面（`/search/`、`/404.html`），总计 **49 个** HTML 路由。
2. **当前独立深度文章数量**：**0 篇**（此前仅有支柱专题页与品牌/客户端档案，缺少 3000 字以上的消费决策与榜单解读长文，这是本次整改的核心缺口）。
3. **机场推荐类页面**：`/`、`/airport-recommend/`、`/airport-ranking/`、`/stable-airport/`、`/value-airport/`、`/cheap-airport/`、`/monthly-airport/`、`/iplc-iepl-airport/`、`/clash-airport/`。
4. **技术科普与客户端页面**：`/network/`、`/vpn-vs-airport/`、`/risk-alerts/`、`/clients/` 及 9 个 `/clients/{slug}/`。
5. **内容不足（THIN）的页面**：
   - 5 个待核验品牌档案页（`/brands/yunjiexian/`、`/brands/huanqiuti/`、`/brands/shandianshu/`、`/brands/liulianyun/`、`/brands/shenxing/`）因原始档案缺失，仅含基础入口说明。
   - `/stable-airport/`、`/cheap-airport/`、`/value-airport/`、`/monthly-airport/` 篇幅偏短，需在首页强化排行榜与价格账本后通过 20 篇深度文章补充内链深度。
6. **关键词相似 / 潜在内耗风险**：
   - `/airport-recommend/` 与 `/` 均承接 `2026–2027机场推荐`，本次整改将首页 H1 明确锚定 `2026–2027机场推荐排行榜`，与 `/airport-recommend/`（综合选购指南）及 `/airport-ranking/`（六维榜单）进一步拉开意图边界。
7. **图片尺寸与内容匹配问题**：
   - `hero-shanshui.webp` 当前为 `1920×1080`，需按新指令调整为 `1920×900` 横向比例以控制首屏高度与留白。
   - 12 家机场品牌目前仅使用 CSS 文字方块占位，缺少独立的 `public/images/brands/{slug}.svg` 正方形品牌标识文件（`80×80`）。
   - 文章与专题缩略图当前为 `1000×650`（约 3:2），未统一为标准 `16:9`（`1200×675`）。
8. **重复 Title / Description / 缺少 Alt / 错误链接检查**：
   - 49 个页面目前 Title 与 Description 均唯一，无重复 `<h1>`，无空链接 `#`。
   - 装饰性云雾 SVG 已正确设置 `alt=""` 与 `aria-hidden="true"`；前景图均已设置 `alt`。
9. **空白与留白问题**：
   - 首页容器宽 `1320px`、侧栏 `310px`、卡片间距偏大，且首页以山水专题图卡为主，**未将“2026–2027机场推荐排行榜”与“套餐价格比较表”置于首页最核心位置**，需按新指令彻底重构。
