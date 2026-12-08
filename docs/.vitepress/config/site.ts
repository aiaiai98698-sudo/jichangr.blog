export interface NavChildItem {
  label: string
  href: string
  desc?: string
}

export interface NavGroupItem {
  label: string
  href: string
  children: NavChildItem[]
}

export const SITE_CONFIG = {
  domain: 'https://jichangr.blog',
  brandCn: '机场融',
  brandEn: 'JichangR',
  titleSuffix: '机场融',
  slogan: '融合每一种连接，探索更好的网络体验。',
  subtitle: '从机场推荐到客户端兼容，从网络线路到 AI 办公。',
  description:
    '机场融 JichangR 是全场景网络服务评测、跨平台客户端兼容性与网络技术知识平台，整合 33 家机场品牌档案、24 款全平台代理客户端、实测截图实验室与消费决策工具。',
  indexable: false, // 开发阶段保持 false；正式上线经用户授权切换为 true
  siteVerification: {
    google: '',
    bing: '',
    baidu: '',
    shenma: ''
  },
  defaultEditor: '机场融编辑部',
  telegramHandle: '@XXFF555333',
  telegramUrl: 'https://t.me/XXFF555333',
  copyrightYear: '2026',
  commercialDisclosure:
    '本站部分链接为商业推广链接，通过相关链接注册可能为机场融带来佣金，但不改变客观价格数据、兼容性状态标注与原始测试截图记录。'
} as const

export const PRIMARY_NAV: NavGroupItem[] = [
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: '综合推荐支柱', href: '/recommend/', desc: '选型方法、14家商业推荐与多场景匹配' },
      { label: '机场排行榜', href: '/recommend/ranking/', desc: '区分商业顺序与客观价格/证据维度' },
      { label: '性价比机场', href: '/recommend/value/', desc: '周期实付成本与预算梯队拆解' },
      { label: '稳定与老牌机场', href: '/recommend/stable/', desc: '开业资料与多时段风险提示' },
      { label: 'Clash 兼容机场', href: '/recommend/clash/', desc: '明确支持 vs 仅一次性 vs 不支持' },
      { label: '专属客户端机场', href: '/recommend/proprietary-client/', desc: '免订阅一键登录方案与限制' },
      { label: 'VPN 与机场区别', href: '/recommend/vpn-vs-airport/', desc: '架构、分流与成本对照' }
    ]
  },
  {
    label: '品牌研究',
    href: '/research/',
    children: [
      { label: '全部评测总览', href: '/research/', desc: '33 家品牌档案与深度评测索引' },
      { label: '光速云旗舰评测', href: '/research/guangsuyun/', desc: '万字深度：7档套餐、跨端兼容与三网实测' },
      { label: '暮光加速评测', href: '/research/twilight/', desc: 'BGP智能调度、跨平台与多周期成本' },
      { label: '飞猫云评测', href: '/research/flycat/', desc: '专属客户端体验与第三方订阅边界' },
      { label: '微风网络评测', href: '/research/weifeng/', desc: 'IEPL/VLESS 与历史价格冲突核查' },
      { label: '全部 33 家品牌库', href: '/brands/', desc: '搜索、筛选与历史档案隔离检索' },
      { label: '品牌横向比较', href: '/compare/', desc: '同价位与不同客户端路径深度对比' }
    ]
  },
  {
    label: '融合场景',
    href: '/fusion/',
    children: [
      { label: '融合场景总览', href: '/fusion/', desc: '设备、场景与服务能力融合指南' },
      { label: '多设备机场研究', href: '/fusion/multi-device/', desc: '不限设备 vs 同时在线与跨端流量' },
      { label: 'AI 办公网络专题', href: '/fusion/ai-office/', desc: 'ChatGPT / Claude / Gemini / Codex' },
      { label: 'Windows + iPhone', href: '/fusion/windows-iphone/', desc: '常见办公双机协同配置路径' },
      { label: 'macOS + iPhone', href: '/fusion/macos-iphone/', desc: '苹果生态客户端与规则迁移' },
      { label: '流媒体网络研究', href: '/fusion/netflix/', desc: 'Netflix / YouTube / Disney+ / TikTok' },
      { label: '融合兼容性中心', href: '/compatibility/', desc: '7 态兼容性矩阵查询（核心特色）' }
    ]
  },
  {
    label: '客户端中心',
    href: '/clients/',
    children: [
      { label: '全平台客户端百科', href: '/clients/', desc: '24 款第三方客户端档案总览' },
      { label: 'Windows 客户端', href: '/clients/windows/', desc: 'Clash Verge Rev / v2rayN / FlClash' },
      { label: 'macOS 客户端', href: '/clients/macos/', desc: '区分 Apple Silicon 与 Intel 架构' },
      { label: 'Android 客户端', href: '/clients/android/', desc: 'v2rayNG / FlClash / NekoBox 风险警示' },
      { label: 'iOS / iPadOS', href: '/clients/ios/', desc: 'Shadowrocket / Stash / Quantumult X / Surge' },
      { label: 'Linux 与 OpenWrt', href: '/clients/openwrt/', desc: 'OpenClash / PassWall2 / Nikki / HomeProxy' },
      { label: '自研 vs 第三方', href: '/clients/proprietary-vs-third-party/', desc: '新手门槛与长期可迁移性权衡' }
    ]
  },
  {
    label: '套餐价格',
    href: '/pricing/',
    children: [
      { label: '完整套餐数据库', href: '/pricing/', desc: '237 条套餐与入门规格统一检索' },
      { label: '客观价格排行榜', href: '/pricing/ranking/', desc: '月付/年付/一次性分榜，排除缺表品牌' },
      { label: '光速云 7 档套餐', href: '/pricing/guangsuyun/', desc: '月付、年付、147永久与折扣适用条件' },
      { label: '年付机场合集', href: '/pricing/yearly/', desc: '区分年付实付与折合月价' },
      { label: '不限时一次性流量', href: '/pricing/one-time/', desc: '备用与低频场景按总价对比' },
      { label: '单位流量成本', href: '/pricing/unit-cost/', desc: '周期流量与一次性流量分开核算' },
      { label: '优惠码汇总', href: '/pricing/coupons/', desc: '各品牌记录优惠码与使用限制' }
    ]
  },
  {
    label: '网络知识',
    href: '/network/',
    children: [
      { label: '网络知识总览', href: '/network/', desc: '线路、协议、内核与性能指标百科' },
      { label: 'IEPL 与 IPLC 区别', href: '/network/lines/iepl-vs-iplc/', desc: '物理专线原理与宣传辨析' },
      { label: 'VLESS / Trojan / SS / Hy2', href: '/network/protocols/vless/', desc: '现代协议与客户端内核依赖' },
      { label: 'Mihomo / sing-box / Xray', href: '/network/cores/mihomo-singbox-xray/', desc: '三大代理内核与订阅格式关系' },
      { label: '原生 IP 与共享 IP', href: '/network/ip/native-dedicated-shared/', desc: '对流媒体地区判定与 AI 风控影响' },
      { label: '网络证据实验室', href: '/lab/', desc: '24 张原始测试截图与局限规范' }
    ]
  },
  {
    label: '教程与工具',
    href: '/support/',
    children: [
      { label: '教程与故障诊断', href: '/support/', desc: '新手入门与常见报错排查' },
      { label: '消费决策工具中心', href: '/tools/', desc: '10 项兼容性/预算/流量/对比工具' },
      { label: '订阅失败与节点超时', href: '/support/node-timeout/', desc: '时间校准、TUN 模式与 DNS 排查' },
      { label: '系统代理 vs TUN', href: '/support/system-proxy-vs-tun/', desc: '解决终端与 AI 工具不走代理问题' },
      { label: '机场转达入口', href: '/offers/', desc: '14 家商业品牌独立介绍与推广直达' },
      { label: '风险与运营情报', href: '/intel/', desc: '历史档案、跑路预警与合规避坑' }
    ]
  }
]
