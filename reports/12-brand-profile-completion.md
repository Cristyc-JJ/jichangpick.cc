# 机场精选 jichangpick.cc｜12家机场品牌档案录入完成报告 V4.0

**统一数据源**：`src/data/airports.ts`（`src/data/brands.ts` 保持兼容重导出）  
**品牌详情页模板**：`src/pages/brands/[slug].astro`  
**最后核验日期**：2026-12-12

## 1. 品牌录入总览与官方入口可达性

12 家用户指定品牌及其原始 `code=` 参数已原样录入 `src/data/airports.ts`，并经 `HEAD` 请求核验入口可达性（12/12 返回 `200`）：

| 序号 | 品牌 | 规范路径 | 主推/收录层级 | 套餐与参数核验状态 | 用户指定官方注册入口 |
|---|---|---|---|---|---|
| 01 | 边缘节点 EdgeNova | `/brands/edgenova/` | **唯一重点主推** | **已核验**（月付/年付/不限时完整录入） | `https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9` |
| 02 | 极连云 JiLianYun | `/brands/jilianyun/` | 标准档案 | **已核验** | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` |
| 03 | 光年梯 Lightyear | `/brands/lightyear/` | 标准档案 | **已核验** | `https://gnt001.gntvipaff.cc/#/?code==5bgItxnH` |
| 04 | 速界 SpeedWorld | `/brands/speedworld/` | 标准档案 | **已核验** | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` |
| 05 | 快狸 KuaiLi | `/brands/kuaili/` | 标准档案 | **已核验** | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` |
| 06 | 可信云 Kosing Cloud | `/brands/kosing/` | 标准档案 | **已核验** | `https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx` |
| 07 | 云界线 YunJieXian | `/brands/yunjiexian/` | 待核验档案 | **部分待核验**（入口可达，公开套餐待核实） | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` |
| 08 | 大佬云 DaLaoYun | `/brands/dalaoyun/` | 标准档案 | **已核验** | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` |
| 09 | 环球梯 HuanQiuTi | `/brands/huanqiuti/` | 待核验档案 | **部分待核验**（入口可达，公开套餐待核实） | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` |
| 10 | 闪电鼠 ShanDianShu | `/brands/shandianshu/` | 待核验档案 | **部分待核验**（入口可达，公开套餐待核实） | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` |
| 11 | 榴莲云 LiuLianYun | `/brands/liulianyun/` | 待核验档案 | **部分待核验**（HTTP 入口自动跳转 HTTPS 200，套餐待核实） | `http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` |
| 12 | 神行加速 ShenXing | `/brands/shenxing/` | 待核验档案 | **部分待核验**（入口可达，公开套餐待核实） | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` |

## 2. 独立文案与结构化字段完成情况
- **独立简介**：12 家品牌均配有 100–200 字 `shortDescription` 与 400–800 字 `fullDescription`，各自围绕不同的计费模式、协议架构或待核验事实撰写，无同质化套话。
- **套餐排序**：所有套餐均按 `月付 → 季付 → 半年付 → 年付 → 一次性付费` 统一排序展示。
- **字段级核验标记**：每家档案页均展示 `verificationStatus` 6 维状态表（官方入口、套餐价格、线路架构、支持协议、客户端兼容、试用与退款），上述 5 家待核验品牌未伪造价格或节点数量，统一引导用户前往官方注册入口核对。
- **旧版路径兼容**：保留 `guangnianti`、`sujie`、`kexinyun` 别名路由并设置 `canonical` 指向规范路径及 `noindex`，避免重复索引。
