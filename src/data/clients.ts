export interface ClientEntity {
  slug: string;
  name: string;
  kind: 'GUI 客户端' | '代理内核' | '路由器插件';
  platforms: string[];
  core: string;
  protocols: string[];
  officialRepo: string;
  summary: string;
  steps: string[];
  caveats: string[];
  checkedAt: string;
}

export const CLIENTS: ClientEntity[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    kind: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo (Clash.Meta)',
    protocols: ['Shadowsocks', 'VMess', 'VLESS (Reality)', 'Trojan', 'Hysteria 2', 'TUIC'],
    officialRepo: 'https://github.com/clash-verge-rev/clash-verge-rev',
    summary:
      '当前桌面端主流开源代理客户端，基于 Mihomo 内核，支持规则分流、TUN 虚拟网卡模式、订阅自动更新与覆写配置。',
    steps: [
      '从官方 GitHub Releases 下载对应系统与架构（x64 / ARM64）的安装包并完成安装。',
      '在机场控制台复制 Clash / Mihomo 通用订阅链接（切勿泄露给他人）。',
      '打开 Clash Verge Rev → 左侧「订阅 (Profiles)」→ 粘贴订阅链接并点击「导入」。',
      '选中导入的配置文件，在「主页」开启「系统代理」或按需启用「TUN 模式」，最后在「代理」页测试节点延迟。',
    ],
    caveats: [
      '请勿使用已停止维护的旧版 Clash for Windows 或来路不明的第三方修改版安装包。',
      '开启 TUN 模式通常需要管理员/root 权限以创建虚拟网卡。',
    ],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'mihomo-party',
    name: 'Mihomo Party (Clash Party)',
    kind: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    officialRepo: 'https://github.com/mihomo-party-org/clash-party',
    summary:
      '现代化界面的桌面端 Mihomo 客户端，内置常用覆写与内核管理，适合偏好开箱即用与清晰策略组视图的用户。',
    steps: [
      '访问官方仓库获取对应桌面系统安装包。',
      '进入「订阅管理」粘贴机场提供的 Clash 订阅地址并更新。',
      '在主页开启系统代理或虚拟网卡模式，选择「规则模式」进行日常分流。',
    ],
    caveats: ['注意区分软件界面版本与底层 Mihomo 内核版本。'],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    kind: 'GUI 客户端',
    platforms: ['iOS', 'iPadOS'],
    core: '自研多协议内核',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    officialRepo: 'https://apps.apple.com/us/app/id932747118',
    summary:
      'iOS / iPadOS 生态最广泛使用的商业代理客户端（需非国区 Apple ID 在 App Store 购买下载），支持多协议与精细分流规则。',
    steps: [
      '使用已购正版账号从 Apple App Store 下载正版 Shadowrocket（谨防“小火箭安卓版”等假冒仿冒软件）。',
      '在机场控制台点击「一键导入 Shadowrocket」或复制通用订阅链接。',
      '在 App 首页右上角点击「+」→ 类型选择「Subscribe」→ 粘贴 URL 保存并更新。',
      '选择「配置」或「代理」全局路由模式，点击顶部开关并在系统弹窗中允许添加 VPN 配置。',
    ],
    caveats: [
      '不要在来路不明的网页购买或登录未知共享 Apple ID，以免面临锁机或隐私泄露风险。',
      'Android 平台不存在官方正版 Shadowrocket。',
    ],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    kind: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    core: 'Mihomo',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    officialRepo: 'https://github.com/chen08209/FlClash',
    summary:
      '基于 Flutter 构建的跨平台 Mihomo 客户端，界面统一且轻量，同时覆盖桌面端与 Android 手机端。',
    steps: [
      '从 GitHub 官方 Releases 下载对应平台版本。',
      '在「配置」页面导入机场订阅链接并设为当前配置。',
      '返回主界面点击连接按钮即可启动本地代理。',
    ],
    caveats: ['部分老旧系统需确认架构兼容性（如 Android arm64-v8a）。'],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    kind: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Xray-core / sing-box / Mihomo',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    officialRepo: 'https://github.com/2dust/v2rayN',
    summary:
      '老牌开源多内核桌面客户端，支持在 Xray-core 与 sing-box 等内核间灵活切换，适合需要精细控制协议与路由的进阶用户。',
    steps: [
      '从 2dust/v2rayN 官方发布页下载含完整内核的压缩包并解压。',
      '在「订阅分组」中添加机场订阅地址，点击「更新全部订阅（不通过代理）」。',
      '选中节点按 Enter 设为活动服务器，底部系统代理选择「自动配置系统代理」。',
    ],
    caveats: ['下载时注意区分含内核版与纯 GUI 版，避免缺少 core 无法连接。'],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    kind: 'GUI 客户端',
    platforms: ['Android'],
    core: 'Xray-core / sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    officialRepo: 'https://github.com/2dust/v2rayNG',
    summary:
      'Android 平台高稳定性开源客户端，资源占用低，适合安卓手机长期后台挂起使用。',
    steps: [
      '从 GitHub 官方页面或 Google Play 下载安装。',
      '点击左上角菜单 → 「订阅分组设置」→ 添加机场订阅链接。',
      '返回主页点击右上角「更新订阅」，选中节点后点击右下角启动图标。',
    ],
    caveats: ['安卓端需在系统电池优化中设为“不限制”，防止后台被杀导致断流。'],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'karing',
    name: 'Karing',
    kind: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    core: 'sing-box',
    protocols: ['Clash 订阅', 'V2Ray 订阅', 'sing-box', 'Shadowsocks', 'VLESS', 'Hysteria 2'],
    officialRepo: 'https://github.com/KaringX/karing',
    summary:
      '基于 sing-box 内核的全平台客户端，原生兼容 Clash、V2Ray、sing-box 等多种订阅格式，适合多设备统一体验。',
    steps: [
      '根据设备从官方渠道或 App Store 安装 Karing。',
      '在「添加配置」中粘贴机场订阅链接，系统将自动识别格式。',
      '开启主开关并按需调整分流规则组。',
    ],
    caveats: ['iOS 版受地区 App Store 上架政策影响，需使用对应地区账号获取。'],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    kind: 'GUI 客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Hysteria 2', 'TUIC', 'Shadowsocks'],
    officialRepo: 'https://github.com/hiddify/hiddify-app',
    summary:
      '跨平台开源客户端，界面简洁并支持自动节点测速选择，适合不希望手动折腾复杂策略组的新手用户。',
    steps: [
      '从官方发布页安装对应系统版本。',
      '点击「新建配置文件」粘贴订阅链接并导入。',
      '点击主界面大按钮一键连接，系统自动选择可用节点。',
    ],
    caveats: ['部分机场专属 Clash 规则字段在 sing-box 生态下可能需要订阅转换或以官方适配为准。'],
    checkedAt: '2026-12-12',
  },
  {
    slug: 'openclash',
    name: 'OpenClash',
    kind: '路由器插件',
    platforms: ['OpenWrt / 软路由'],
    core: 'Mihomo',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2'],
    officialRepo: 'https://github.com/vernesong/OpenClash',
    summary:
      'OpenWrt 软路由生态中最常用的 Clash/Mihomo 图形化插件，可实现局域网多设备透明代理与统一分流。',
    steps: [
      '确认软路由架构、内存余量与内核依赖满足 OpenClash 运行要求。',
      '在「配置订阅」中添加机场订阅地址并开启定时更新。',
      '配置 Fake-IP 或 Redir-Host 模式，保存应用后检查运行状态与 DNS 解析。',
    ],
    caveats: ['路由器配置不当可能导致全屋断网，修改前务必备份当前固件配置。'],
    checkedAt: '2026-12-12',
  },
];
