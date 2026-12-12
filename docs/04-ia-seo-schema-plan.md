# 信息架构、导航、SEO/GEO/AEO 与首页实施方案｜jichangpick.cc

## 一、导航架构（顶部宣纸悬浮导航 + 卷轴下拉）

### 一级导航（桌面端单行清晰分布 + 移动端可触控抽屉菜单）
1. **首页** (`/`)
2. **机场推荐** (`/airport-recommend/`) — 下拉卷轴：稳定机场 (`/stable-airport/`)、高性价比机场 (`/value-airport/`)、便宜机场 (`/cheap-airport/`)、月付机场 (`/monthly-airport/`)、IPLC/IEPL专线 (`/iplc-iepl-airport/`)、Clash机场 (`/clash-airport/`)
3. **机场排行榜** (`/airport-ranking/`)
4. **品牌档案** (`/brands/`) — 下拉卷轴：边缘节点主推 (`/brands/edgenova/`)、极连云 (`/brands/jilianyun/`)、光年梯 (`/brands/guangnianti/`)、全部12家品牌名录
5. **套餐价格** (`/airport-prices/`) — 下拉卷轴：套餐价格总览 (`/airport-prices/`)、品牌横向对比 (`/airport-comparison/`)
6. **机场评测** (`/airport-reviews/`)
7. **客户端指南** (`/clients/`)
8. **线路百科** (`/network/`) — 下拉卷轴：线路与协议百科 (`/network/`)、VPN与机场区别 (`/vpn-vs-airport/`)、风险预警与排障 (`/risk-alerts/`)
9. **FAQ** (`/faq/`)
10. **关于我们** (`/about/`)

---

## 二、首页信息架构（11 模块国风专题门户）

1. **水墨 Hero 首屏**：远山云雾长卷 SVG 背景 + 非对称双栏构图（左侧大标题“2026–2027 机场推荐与独立品牌档案”+ 核心导语 + 主 CTA“进入机场推荐专题”“查看机场排行榜”+ 次 CTA“主推：边缘节点”；右侧为“边缘节点 EdgeNova”立轴引流卡与墨色山峰路线流动图解）。
2. **重点主推品牌卷轴（仅边缘节点 EdgeNova）**：独立“专题推荐卷轴”大模块，展示完整徽印 Logo、中英文名、全站主推朱红印章标签、定位、月付/年付/一次性核心套餐摘要、适用人群、官方注册入口与品牌详情入口。
3. **8 大机场专题水墨入口区**：2026机场推荐、稳定机场推荐、高性价比机场推荐、月付机场推荐、便宜机场推荐、IPLC/IEPL专线机场、Clash机场推荐、机场套餐价格（淡墨晕染卡片）。
4. **6 大榜单导航区**：综合机场榜、稳定机场榜、性价比机场榜、月付机场榜、新手入门榜、专线机场榜（直达 `/airport-ranking/` 对应锚点）。
5. **12 家品牌档案入口区**：带客户端/周期筛选的横向长卡名录，明确区分“全站主推（边缘节点）”“次级重点（极连云、光年梯）”“标准档案（其余9家）”及“资料待补充（5家）”。
6. **套餐价格与对比区**：静态账本表（统一顺序：月付 → 年付 → 一次性，保留季付/半年付说明）+ 品牌横向对比入口。
7. **客户端与教程区**：Clash Verge Rev、Mihomo Party、Shadowrocket、v2rayN、v2rayNG、FlClash 等平台入口与订阅导入要点。
8. **线路与协议知识区**：IPLC / IEPL / BGP / 中转与直连 / VLESS / Trojan / Shadowsocks / 流量倍率原理图解与百科入口。
9. **首页精选 FAQ 手风琴**：10 个高频核心问题（直接回答 + 适用条件 + 完整 FAQ 页入口）。
10. **精选深度文章区**：连接核心专题与知识长文。
11. **固定三栏式山水收尾页脚**：第一栏品牌介绍、第二栏核心导航、第三栏知识与服务 + 底部固定七项政策链接（关于我们、隐私政策、服务条款、免责声明、内容纠错、更新记录、Sitemap）。

---

## 三、Sticky 宣纸情报侧栏（桌面右侧常驻 / 移动端抽屉）

- **今日主推**：边缘节点 EdgeNova 快速卡片与官方入口
- **站内搜索**：实时静态检索（覆盖品牌、专题、客户端、百科、FAQ）
- **12 家机场目录**：快速直达 12 个独立品牌档案页
- **热门专题 & 套餐价格快捷入口**
- **热门 FAQ & 风险提醒**
- **标签云 & 最近更新记录**

---

## 四、SEO / GEO / AEO 与结构化数据规划

- **基础 SEO**：全站 SSR 静态 HTML 输出，每页独立 `Title` / `Description` / `H1` / `Canonical` / `OG` / `BreadcrumbList`。
- **结构化数据 JSON-LD**：
  - 首页：`Organization` + `WebSite`（含 `SearchAction`）
  - 排行榜：`ItemList` + `BreadcrumbList`
  - 品牌档案 / 评测：`Article` + `BreadcrumbList`
  - FAQ 页：`FAQPage` + `BreadcrumbList`
  - 教程页：`HowTo` + `BreadcrumbList`
- **索引与地图**：自动生成 `sitemap-index.xml`、`robots.txt` 以及面向用户的 HTML 网站地图 `/sitemap/`。
