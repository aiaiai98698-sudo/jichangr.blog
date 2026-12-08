---
title: OpenWrt / 软路由 机场与客户端兼容性指南
description: 查询适用于 OpenWrt / 软路由 系统的代理客户端与33家机场品牌兼容状态，避免购买不支持该系统的专属客户端或过期内核。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 兼容性中心
    href: /compatibility/
  - label: OpenWrt / 软路由 机场与客户端兼容性指南
    href: /compatibility/openwrt/
---

# OpenWrt / 软路由 平台兼容性与品牌适配指南

针对 **OpenWrt / 软路由** 平台，选购机场前请先确认两点：第一，若品牌明确不提供第三方订阅（如隐形人、Firefly、SOGO云、灵猫网络、闪跃、全球云），必须确认其官方自研客户端是否真实提供最新的 OpenWrt / 软路由 安装版本；第二，若支持第三方订阅（如[光速云](/research/guangsuyun/)、[小明 Cloud](/research/xiaoming/)等），请配合下文交互查询器筛选对应 OpenWrt / 软路由 客户端的最新兼容状态。

## OpenWrt / 软路由 平台实时兼容性查询

<ToolCompatibilityChecker />

前往该系统完整软件列表：[OpenWrt / 软路由 客户端百科](/clients/openwrt/)

---

## 购前兼容性四步核对清单（避免买完无法接入）

1. **查清订阅方式**：确认品牌是否开放第三方通用订阅。隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云均明确标注**不提供第三方订阅链接**；[快狸](/research/kuaili/)限制 Clash/Shadowrocket 仅限一次性订阅；而[光速云](/research/guangsuyun/)与[小明 Cloud](/research/xiaoming/)明确支持 Clash/Shadowrocket。
2. **查清底层协议与客户端内核匹配度**：若品牌使用 VLESS、Hysteria 2 或 AnyTLS（如光速云 8/19 实测电信节点），客户端必须使用新版 Mihomo、Xray 或 sing-box 内核，不能使用停更旧版 Clash 或 Potatso。
3. **查清并发与多端边界**：“不限设备”不代表允许跨省多地无限并发；家庭有 OpenWrt 软路由时，应关掉手机端本机代理避免套娃断网。
4. **查清官方渠道真伪**：开源软件仅从 GitHub Releases 或外区 App Store 获取（切勿下载 Google Play 第三方接管版 NekoBox）。

关联工具与指南：[全平台客户端百科](/clients/) · [订阅格式不兼容排查](/support/format-incompatible/) · [融合兼容性中心总表](/compatibility/)
