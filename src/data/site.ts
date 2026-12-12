export const SITE_CONFIG = {
  domain: 'jichangpick.cc',
  siteUrl: 'https://jichangpick.cc',
  brandName: '机场精选',
  englishName: 'JiChang Pick',
  tagline: '2026–2027机场推荐排行榜、机场品牌资料与套餐价格对比平台',
  description:
    '机场精选专注2026–2027机场推荐与机场排行榜，整理12家机场品牌资料，涵盖品牌介绍、套餐价格、IPLC/IEPL线路、流量倍率、协议支持及客户端兼容，提供机场推荐榜单、品牌档案和选购参考。',
  primaryBrandSlug: 'edgenova',
  updatedAt: '2026-12-12',
  telegramGroupUrl: '',
  contactEmail: '',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/airport-recommend/',
    children: [
      { label: '2026–2027 机场推荐总览', href: '/airport-recommend/', desc: '选购逻辑与主推品牌解析' },
      { label: '稳定机场推荐专题', href: '/rankings/stable-airports/', desc: '线路架构与稳定性评估' },
      { label: '高性价比机场榜', href: '/rankings/value-airports/', desc: '每 GB 流量成本对比' },
      { label: '月付机场推荐榜', href: '/rankings/monthly-airports/', desc: '低门槛月付试错方案' },
      { label: 'IPLC / IEPL 专线榜', href: '/rankings/iplc-iepl/', desc: '跨境专线资料整理' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '2026–2027 机场综合推荐榜', href: '/rankings/', desc: '12 家品牌综合整理榜单' },
      { label: '稳定机场推荐专题', href: '/rankings/stable-airports/', desc: '入口冗余与稳定性指标' },
      { label: '高性价比机场排行榜', href: '/rankings/value-airports/', desc: '实付价格与流量单价对比' },
      { label: '月付机场推荐榜', href: '/rankings/monthly-airports/', desc: '按月付费与低预算选择' },
      { label: '年付机场套餐比较榜', href: '/rankings/annual-airports/', desc: '年付折扣与重置规则' },
      { label: 'IPLC / IEPL 机场专题榜', href: '/rankings/iplc-iepl/', desc: '专线资料与实测边界' },
      { label: '大流量机场套餐榜', href: '/rankings/high-traffic-airports/', desc: '300GB–1500GB 与不限时' },
      { label: '新手机场选购榜', href: '/rankings/beginner-airports/', desc: '首次购买预算与入门档' },
    ],
  },
  {
    label: '品牌档案',
    href: '/brands/',
    children: [
      { label: '全部 12 家品牌档案', href: '/brands/', desc: '12 家机场完整目录' },
      { label: '主推：边缘节点 EdgeNova', href: '/brands/edgenova/', desc: '全站唯一重点主推品牌' },
      { label: '极连云 JiLianYun', href: '/brands/jilianyun/', desc: '18元月付 / 100GB 档案' },
      { label: '光年梯 Lightyear', href: '/brands/lightyear/', desc: '18元月付 / 89元年付档案' },
    ],
  },
  {
    label: '套餐价格',
    href: '/airport-prices/',
    children: [
      { label: '套餐价格总览账本', href: '/airport-prices/', desc: '月付 → 年付 → 一次性比较' },
      { label: '机场横向对比', href: '/airport-comparison/', desc: '同口径单价与规则对照' },
      { label: '机场选购文章库', href: '/articles/', desc: '20 篇深度选购与算账指南' },
    ],
  },
  { label: '机场评测', href: '/airport-reviews/' },
  { label: '客户端指南', href: '/clients/' },
  { label: 'FAQ', href: '/faq/' },
  { label: '关于我们', href: '/about/' },
];

export const FOOTER_CONFIG = {
  brandIntro: {
    title: '机场精选 · JiChang Pick',
    positioning: '2026–2027机场推荐排行榜、机场品牌资料与套餐价格对比平台。',
    scope:
      '收录 12 家机场品牌公开档案、月付/年付/一次性套餐静态比对、Clash/Shadowrocket 客户端教程及线路协议科普。所有资料均标注来源与核验状态，不虚构实测数据。',
  },
  coreNav: [
    { label: '机场推荐专题', href: '/airport-recommend/' },
    { label: '机场排行榜', href: '/rankings/' },
    { label: '品牌档案与评测', href: '/airport-reviews/' },
    { label: '套餐价格与对比', href: '/airport-comparison/' },
  ],
  knowledgeAndService: [
    { label: '机场选购文章', href: '/articles/' },
    { label: '客户端指南', href: '/clients/' },
    { label: '联系我们', href: '/contact/' },
    { label: '常见问题 FAQ', href: '/faq/' },
  ],
  policyLinks: [
    { label: '关于我们', href: '/about/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '服务条款', href: '/terms/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '内容纠错', href: '/corrections/' },
    { label: '更新记录', href: '/updates/' },
    { label: 'Sitemap', href: '/sitemap/' },
  ],
};
