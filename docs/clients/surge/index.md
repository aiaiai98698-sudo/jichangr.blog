---
title: Surge 5 / Surge Mac 客户端档案：支持系统、内核协议、官方来源与机场兼容说明
description: Surge 5 / Surge Mac完整技术百科：核实官方项目地址（App Store (iOS) / NSSurge 官网 (macOS)）、支持操作系统、代理内核、订阅格式、维护状态提醒及机场品牌兼容性查询。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 客户端中心
    href: /clients/
  - label: Surge 5 / Surge Mac
    href: /clients/surge/
faqs:
  - q: "1. Surge 5 / Surge Mac 从哪条官方渠道下载才能彻底避开篡改木马或山寨应用？"
    a: "唯一推荐认准 App Store (iOS) / NSSurge 官网 (macOS) 官方发布地址 。切勿通过国内中文搜索引擎广告或第三方网盘随便下载来历不明的“一键汉化整合包”。"
  - q: "2. Surge 5 / Surge Mac 具体支持哪些协议与订阅格式，买机场前要注意什么？"
    a: "根据档案记录，Surge 5 / Surge Mac 依托 proprietary_apple 核心运行，适配格式为 Surge Conf，支持协议覆盖 Shadowsocks · VMess · Trojan · Hysteria 2 (部分扩展) · WireGuard。买机场前务必核查目标品牌是否开放第三方订阅导入，否则即便协议支持也无法获取配置文件。"
  - q: "3. 使用 Surge 5 / Surge Mac 遇到节点全部超时或导入订阅报错时，应优先排查哪三步？"
    a: "第一步先在浏览器测试原始订阅 URL 能否直接下载出文本；第二步确认设备系统时钟已设为自动对时（防 TLS/VMess 握手失败）；第三步核查本地客户端版本是否过老或订阅格式与当前核心不匹配（可通过机场融订阅导入失败指南逐步排障）。"
---

# Surge 5 / Surge Mac 客户端完全技术百科：核心规格、配置实战与机场兼容审计

**Answer-First 核心定位**：**Surge 5 / Surge Mac**（常见别名：Surge, Surge iOS, Surge Mac）主要服务于 **苹果生态开发者与专业网络调试用户**，覆盖操作系统涵盖 **`ios, macos`** ，底层依托 **`proprietary_apple`** 核心引擎驱动，授权方式为 **商业付费授权 / App Store 内购**。在机场融全平台客户端数据库评估中，它是对应平台下具有明确角色边界的重要工具组件。

---

## 一、核心技术规格档案总表（直读数据库）

| 技术属性维度 | 经核验官方规范数值 |
|---|---|
| **官方正统来源** | App Store (iOS) / NSSurge 官网 (macOS)（`https://nssurge.com/`） |
| **软件授权机制** | 商业付费授权 / App Store 内购 |
| **支持操作系统 (`OS`)** | `ios, macos` |
| **适配 CPU 硬件架构** | `arm64, x64` |
| **底层代理核心 (`Core`)** | `proprietary_apple` |
| **支持传输协议族** | Shadowsocks · VMess · Trojan · Hysteria 2 (部分扩展) · WireGuard |
| **适配订阅 / 配置格式** | `Surge Conf` |
| **当前维护状态评估** | **`active`** |

---

## 二、维护状态深入评估与核心能力解读

> **维护状态实况说明**：定位专业网络调试、抓包分析与高可靠代理，对 VLESS 原生支持长期存在协议取舍差异，购买前需核对品牌是否提供 Surge 托管配置。

在实际节点传输演进中，协议兼容性与维护周期往往比软件外表按钮数量关键得多：
- 当下主流专线机场已大量从单薄的旧版加密向 **VLESS-Reality、Hysteria 2 与 AnyTLS** 过渡（例如[光速云 8/19 实测](/lab/guangsuyun/)可见 VLESS/AnyTLS 70 节点，[一翻云](/research/yifanyun/)含 Hy2 与 Reality 节点）。
- 只有维持在活跃 (`active`) 周期内并持续跟进新版 `proprietary_apple` 核心组件的客户端，才能无缝识别新协议节点特征、免于订阅导入丢节点、并避免旧版内核停更带来的潜在漏洞。更多生命周期判定详情请查阅[维护状态评估与停更软件迁移规范](/clients/maintenance-migration/)。

---

## 三、iPhone / iPad 上手部署与安全避坑流程

1. **核对非中国大陆区 Apple ID 安全边界**：由于相关软件未在中国大陆区 App Store 上架，请务必使用归属本人控制的美区/港区/台区等外区账号在 **App Store** 商店内检索或点击本页官方卡片获取正版（`https://nssurge.com/`）；**绝对禁止在手机系统顶部的 iCloud 设置登录任何共享账号**。
2. **核对订阅格式与协议对位情况**：本软件适配格式为 `Surge Conf`，支持协议范围涵盖 `Shadowsocks · VMess · Trojan · Hysteria 2 (部分扩展) · WireGuard`。从你的机场后台选择对应的一键导入或复制粘贴上述格式的订阅地址。
3. **启用 Rule（规则模式）与按需自动重连**：
   - 日常不要误挂在 `Global（全局）` 模式下以免把国内网银与短视频拖慢并耗光流量；
   - 开启系统设置中的“按需连接（On Demand）”选项，确保手机从室内 Wi-Fi 走出切换到 5G 蜂窝网络时连接自动重建不掉线；
   - 注意核实本软件与所选机场是否存在个别新协议差异（如 Surge 与部分 VLESS 节点、或 Potatso 对现代协议的缺失问题）。

---

## 四、33 家机场品牌兼容性交叉实操规则

在购买之前一定要记住机场融一再重申的技术常识：“**客户端能跑这个协议 ≠ 机场愿意让你用这个客户端导入配置**”。

- **本软件原生最适配的机场类型**：主要依托 **Apple App Store 非中国大陆区** 安装运行。对于支持通用订阅且提供 Shadowrocket / Base64 / Stash 兼容链接的品牌（如[光速云](/research/guangsuyun/)、[**快狸**](/research/kuaili/)、[**小明 Cloud**](/research/xiaoming/)、[**大佬云**](/research/dalaoyun/) 等）表现极其稳健且无掉签隐患；但无法接入不开放订阅的纯专属客户端机场。
- **如何避免买完发现导入不了？** 请立即结合你的设备进入[跨平台兼容性自查工具](/tools/compatibility-checker/)，或点击查阅你手头系统专页：[Windows](/clients/windows/) · [macOS](/clients/macos/) · [Android](/clients/android/) · [iOS](/clients/ios/) · [Linux](/clients/linux/) · [OpenWrt](/clients/openwrt/)。

---

## 五、同生态对比工具与排障直通车

* **同台横向比对替代方案**：[Shadowrocket](/clients/shadowrocket/) · [Stash](/clients/stash/) · [Quantumult X](/clients/quantumult-x/) · [Streisand](/clients/streisand/) ｜ [客户端多维功能对比工具](/tools/client-compare/)
* **高频报错快速诊断**：[订阅拉取/更新失败排查](/support/subscription-failed/) ｜ [订阅格式不兼容转换原因](/support/format-incompatible/) ｜ [节点连接全部超时根因排查](/support/node-timeout/) ｜ [客户端日常维护与降级安全规范](/clients/maintenance-migration/)

---

## 常见问题（FAQ）

### 1. Surge 5 / Surge Mac 从哪条官方渠道下载才能彻底避开篡改木马或山寨应用？
唯一推荐认准 App Store (iOS) / NSSurge 官网 (macOS) [官方发布地址](https://nssurge.com/) 。切勿通过国内中文搜索引擎广告或第三方网盘随便下载来历不明的“一键汉化整合包”。

### 2. Surge 5 / Surge Mac 具体支持哪些协议与订阅格式，买机场前要注意什么？
根据档案记录，Surge 5 / Surge Mac 依托 proprietary_apple 核心运行，适配格式为 Surge Conf，支持协议覆盖 Shadowsocks · VMess · Trojan · Hysteria 2 (部分扩展) · WireGuard。买机场前务必核查目标品牌是否开放第三方订阅导入，否则即便协议支持也无法获取配置文件。

### 3. 使用 Surge 5 / Surge Mac 遇到节点全部超时或导入订阅报错时，应优先排查哪三步？
第一步先在浏览器测试原始订阅 URL 能否直接下载出文本；第二步确认设备系统时钟已设为自动对时（防 TLS/VMess 握手失败）；第三步核查本地客户端版本是否过老或订阅格式与当前核心不匹配（可通过机场融[订阅导入失败指南](/support/subscription-failed/)逐步排障）。
