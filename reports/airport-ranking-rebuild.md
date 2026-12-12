# 机场精选 jichangpick.cc｜全站排行榜重构报告 V4.0

**更新日期**：2026-12-12  
**域名**：`https://jichangpick.cc/`

## 1. 首页结构重构摘要
首页（`src/pages/index.astro`）已全面调整为以**机场推荐排行榜**为核心的信息架构，顺序如下：
1. **第一屏 Hero**：唯一 `H1` 为 `2026–2027机场推荐排行榜`，左侧呈现 4 个核心入口（机场推荐榜单、边缘节点档案、12 家品牌档案、套餐价格对比），右侧展示边缘节点 EdgeNova 真实 Logo（`64×64`）与重点推荐摘要。
2. **第二屏 2026–2027机场推荐排行榜（#01–#12）**：首位展示唯一重点主推品牌**边缘节点 EdgeNova**，其余 11 家按指定收录顺序以“品牌资料收录 / 待核实资料”呈现，明确说明为编辑展示顺序而非统一实测排名。
3. **第三屏 本期重点推荐机场｜边缘节点 EdgeNova**：独立大模块展示 `88×88` 官方 Logo、已核实套餐摘要、IPLC 专线资料、1 倍率与不限设备规则及官方注册入口。
4. **第四屏 8 个独立分类排行榜入口**：覆盖综合推荐、稳定专线、高性价比、月付、年付、IPLC/IEPL、大流量及新手机场选购。
5. **第五屏 12 家机场品牌档案网格**：全部展示 `72×72` 官方品牌 Logo 与独立档案页链接。
6. **第六屏 10 字段套餐价格比较表**：按 `月付 → 年付 → 一次性付费` 统一排序展示，未核实品牌标注待核实。
7. **第七屏 机场选购深度文章（16:9 缩略图）** 与 **第八屏 购买前 FAQ 手风琴**。

## 2. 新建 8 个独立排行榜专题页
基于 `src/components/RankingTopicTemplate.astro` 与 `src/data/airports.ts` 构建了以下 8 个独立 URL：
1. `/rankings/` — 2026–2027机场综合推荐榜
2. `/rankings/stable-airports/` — 稳定机场推荐专题
3. `/rankings/value-airports/` — 高性价比机场排行榜
4. `/rankings/monthly-airports/` — 月付机场推荐榜
5. `/rankings/annual-airports/` — 年付机场套餐比较榜
6. `/rankings/iplc-iepl/` — IPLC / IEPL 机场专题榜
7. `/rankings/high-traffic-airports/` — 大流量机场套餐榜
8. `/rankings/beginner-airports/` — 新手机场选购榜

每个榜单均包含独立 `Title`、`Meta Description`、唯一 `H1`、评选维度说明、品牌对照表、FAQ、面包屑导航及相关文章内链。

## 3. 侧边栏改造（机场信息中心）
`src/components/Sidebar.astro` 已重构为机场信息中心，桌面端支持 `sticky`，移动端通过 `#mobileSidebarToggle` 折叠收起，优先呈现边缘节点推荐、站内搜索、2026–2027 排行榜入口、12 家品牌快速入口、套餐价格对比入口及近期更新文章。
