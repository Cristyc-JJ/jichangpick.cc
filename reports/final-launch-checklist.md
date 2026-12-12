# 机场精选 jichangpick.cc｜最终上线前验收清单 V4.0

**验收日期**：2026-12-12  
**本地预览地址**：`http://localhost:4321/`

| 序号 | V4.0 核心验收项 | 状态 | 实测依据与说明 |
|---|---|---|---|
| 1 | 首页明显以机场推荐排行榜为核心 | **PASS** | 首页唯一 H1 `2026–2027机场推荐排行榜`，首屏即展示榜单入口与边缘节点重点推荐，紧接 #01–#12 排行榜与 10 列套餐对比表 |
| 2 | 建设 8 个独立排行榜专题 | **PASS** | `/rankings/` 及 7 个子分类榜单全部构建通过并通过浏览器实测 |
| 3 | 录入 12 家机场品牌资料 | **PASS** | 统一维护于 `src/data/airports.ts`，7 家完成公开套餐与线路核验，5 家保留官方入口并标为待核验 |
| 4 | 成功导入 12 个真实品牌 Logo | **PASS** | 全部 `.webp` Logo 存放在 `public/images/brands/`，首页、榜单、品牌页均正常加载 |
| 5 | 拥有 12 个独立品牌档案页 | **PASS** | `/brands/{slug}/` 全部生成，含套餐表、线路、协议、客户端、试用退款、FAQ、入口及核验表 |
| 6 | 完整套餐对比表（月付→年付→一次性） | **PASS** | 首页 10 列对比表、`/airport-prices/` 及各品牌详情页均按统一周期顺序展示 |
| 7 | 保留用户指定注册链接与 `code=` 参数 | **PASS** | 12 条链接与参数原样保存，HEAD 探测均返回 HTTP 200 |
| 8 | 12 家品牌简介具备独立性 | **PASS** | 每家均提供独立 `shortDescription` 与 `fullDescription` |
| 9 | 清理所有无关美学/风格关键词 | **PASS** | SEO Title/Meta/H1-H3/Alt/正文/Footer 全站扫描与浏览器检查均 0 命中 |
| 10 | 正确设置首页 H1 且全站无重复 Title | **PASS** | `npm.cmd run audit` 检查 81 个页面，81/81 Title 与 Description 唯一，0 错误 |
| 11 | 桌面端与移动端无横向溢出与坏图 | **PASS** | 浏览器实测 `1440×900`（47/47 可见图加载）与 `390×844`（34/34 可见图加载）均 0 溢出、0 控制台报错 |
| 12 | 移动端导航抽屉与侧栏折叠可用 | **PASS** | 390×844 下实测顶部导航抽屉及 `#mobileSidebarToggle` 均可正常展开与收起 |

## 尚未核实 / 待补充信息清单
以下 5 家品牌的官方注册入口已通过可达性核验（HTTP 200），但当前缺少可公开核验的完整套餐价格与线路细节，已在站内统一标注为**待核验**，未进行估算或补全：
1. **云界线 YunJieXian**（`https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT`）
2. **环球梯 HuanQiuTi**（`https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF`）
3. **闪电鼠 ShanDianShu**（`https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9`）
4. **榴莲云 LiuLianYun**（`http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v`，实测自动跳转 HTTPS 200）
5. **神行加速 ShenXing**（`https://fugui0077.shenxingaff.com/#/?code=5L345JjO`）

## 权限边界确认
- 未执行 `git push`、未修改 DNS、未部署上线、未向搜索引擎提交。
