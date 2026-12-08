---
title: 全平台代理客户端百科大全：24 款第三方工具、内核依赖与 6 大系统指南
description: 机场融全平台客户端中心支柱页：覆盖Windows、macOS、Android、iOS、Linux、OpenWrt六大平台24款代理客户端，核实GitHub/App Store官方源、安全风险警告与停更迁移指南。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 客户端中心
    href: /clients/
faqs:
  - q: "2026年电脑和手机端最稳妥的第三方开源代理客户端有哪些？"
    a: "桌面端首选基于 Mihomo 内核的 Clash Verge Rev 或 FlClash，以及多核心的 v2rayN；Android 端首选 v2rayNG、FlClash、Hiddify 或 Karing；iOS 端付费首选 Shadowrocket 或 Stash，免费替代可关注 Hiddify、Karing 与 Streisand。"
  - q: "为什么 Mihomo Party 和 NekoBox 需要特别核实渠道或维护状态？"
    a: "资料提示 Mihomo Party 需单独核实项目维护状态，不宜未经核实列为持续更新首选；NekoBox 官方仓库则明确警告不要使用 Google Play 上已被第三方控制的同名版本，仅可从官方 GitHub Releases 核验。"
  - q: "macOS 和 OpenWrt 安装代理客户端最容易犯什么错误？"
    a: "macOS 最容易混淆 Apple Silicon (arm64) 与 Intel (x86_64) 安装包；OpenWrt 软路由最容易忽略固件版本、CPU 架构与防火墙后端（如 Nikki 官方要求 OpenWrt 24.10+ 与 nftables）。"
  - q: "iOS 上的 Shadowrocket、Stash 和 Quantumult X 是免费的吗？"
    a: "不是。Shadowrocket、Stash 和 Quantumult X 在非中国大陆区 App Store 显示为付费买断应用，Surge 包含应用内购或商业授权；具体价格与上架状态以所属地区 App Store 为准。"
---

# 全平台代理客户端百科（24 款第三方软件与 6 大系统全览）

**Answer-First 核心导读**：代理客户端直接决定了一条机场订阅能否稳定运行、能否兼容 **VLESS / Trojan / Shadowsocks / Hysteria 2 / AnyTLS** 现代协议，以及能否实现“AI 走日美、流媒体避开送中、国内直连省流量”。市面上客户端主要分为两类：**第三方通用客户端**（可导入兼容订阅并自由切换多家机场）与**机场专属客户端**（由服务商提供，登录即用但封闭或限制第三方导入）。本站严格核对所有 24 款软件的官方 GitHub 仓库、官方文档与 App Store 渠道，绝不收录来路不明的第三方修改版安装包。

---

## 一、六大操作系统平台选型总图

### 1.1 Windows 桌面端（[进入 Windows 专题](/clients/windows/)）
* **代表客户端**：[Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[Mihomo Party](/clients/mihomo-party/)。
* **核心技术要点**：区分“系统代理（仅作用浏览器）”与“**TUN 虚拟网卡模式**（接管终端 Codex CLI、Git、Docker 等全机进程）”；彻底告别多年前已停更的原版 Clash for Windows；注意 Mihomo Party 需单独关注其维护状态。

### 1.2 macOS 苹果电脑（[进入 macOS 专题](/clients/macos/)）
* **代表客户端**：[Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[v2rayN](/clients/v2rayn/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[Surge Mac](/clients/surge/)、[sing-box (SFM)](/clients/sing-box/)。
* **核心技术要点**：下载前**务必区分 Apple Silicon (`arm64` / `aarch64`) 与 Intel (`x64` / `x86_64`)** 安装包；首次开启 TUN 模式需在“系统设置 → 隐私与安全性”中批准系统网络扩展。

### 1.3 Android 安卓手机与平板（[进入 Android 专题](/clients/android/)）
* **代表客户端**：[v2rayNG](/clients/v2rayng/)、[FlClash](/clients/flclash/)、[Clash Meta for Android](/clients/clash-meta-android/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[sing-box (SFA)](/clients/sing-box/)、[NekoBox for Android](/clients/nekobox/)。
* **安全红线**：安卓同一时刻仅允许一个 VPN Service 运行；**切勿从 Google Play 下载已被第三方控制的 NekoBox 同名版本**，一切开源 APK 请仅从官方 GitHub Releases 核验下载。

### 1.4 iOS / iPadOS（[进入 iOS 专题](/clients/ios/)）
* **代表客户端**：[Shadowrocket（小火箭）](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X（圈X）](/clients/quantumult-x/)、[Surge 5](/clients/surge/)、[sing-box (SFI)](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[Streisand](/clients/streisand/)、[Potatso](/clients/potatso/)、[OneClick](/clients/oneclick/)。
* **付费与地区说明**：Shadowrocket、Stash、Quantumult X 与 Surge 5 均需非中国大陆区 App Store 账号购买或内购（实际售价以所在区为准）；追求免费方案可选 Hiddify、Karing、Streisand 或 Clash Mi。注意 Potatso 协议偏传统 SS/SSR，不适配 VLESS 等新协议。

### 1.5 Linux 桌面与无头主机（[进入 Linux 专题](/clients/linux/)）
* **代表客户端**：[Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[v2rayA](/clients/v2raya/)、[sing-box Desktop](/clients/sing-box/)。
* **部署要点**：桌面版注意区分 `.deb`、`.rpm` 与 `.AppImage` 安装包及 `x86_64`/`aarch64` 架构；无桌面环境的服务器、Docker 宿主机与 NAS 强烈建议采用提供 Web 控制界面的 **v2rayA** 或原生 `sing-box` 服务。

### 1.6 OpenWrt / 家庭软路由（[进入 OpenWrt 专题](/clients/openwrt/)）
* **代表客户端**：[OpenClash](/clients/openclash/)、[PassWall2](/clients/passwall2/)、[Nikki](/clients/nikki/)、[HomeProxy](/clients/homeproxy/)、[v2rayA](/clients/v2raya/)。
* **硬件与固件前提**：安装前必须核对 OpenWrt 版本、CPU 架构、包管理器（`opkg` / `apk`）与防火墙后端（`fw3` iptables vs `fw4` nftables）。例如 **Nikki 官方明确要求 OpenWrt 24.10 及以上版本**；且家庭软路由无法直接使用不提供订阅链接的纯专属客户端机场。

---

## 二、客户端参数实时横向对比工具

<ToolClientCompare />

---

## 三、全站 24 款第三方代理客户端结构化索引

| 客户端名称 | 适用系统 | 底层内核 / 架构 | 授权与官方出处 | 关键维护与兼容提示 |
|---|---|---|---|---|
| [**Clash Verge Rev**](/clients/clash-verge-rev/) | Win / Mac / Linux | `mihomo` | GPL-3.0 开源 · GitHub | 当前桌面端主流 Mihomo 客户端，支持 TUN 与规则覆写 |
| [**v2rayN**](/clients/v2rayn/) | Win / Mac / Linux | `xray / sing-box / mihomo` | GPL-3.0 开源 · GitHub | 多核心切换与批量测速能力强 |
| [**FlClash**](/clients/flclash/) | Win / Mac / Android / Linux | `mihomo` | GPL-3.0 开源 · GitHub | 跨桌面与安卓一致的简洁界面 |
| [**Clash Nyanpasu**](/clients/clash-nyanpasu/) | Win / Mac / Linux | `mihomo / clash-rs` | GPL-3.0 开源 · GitHub | 支持多内核与配置链增强 |
| [**Hiddify**](/clients/hiddify/) | Win / Mac / Android / iOS / Linux | `sing-box` | GPL-3.0 开源 · GitHub | 自动选点与多格式订阅兼容，对新手友好 |
| [**Karing**](/clients/karing/) | Win / Mac / Android / iOS / Linux | `sing-box` | 开源免费 · GitHub/App Store | 支持多订阅合并与统一规则预设 |
| [**Clash Mi**](/clients/clash-mi/) | Win / Mac / Android / iOS / Linux | `mihomo` | 免费 · GitHub/App Store | 轻量化跨五大系统 Clash YAML 客户端 |
| [**Mihomo Party**](/clients/mihomo-party/) | Win / Mac / Linux | `mihomo` | 开源 · GitHub | **需单独关注维护状态**，更适合历史教程迁移参照 |
| [**v2rayNG**](/clients/v2rayng/) | Android | `xray` | GPL-3.0 开源 · GitHub | 安卓端经典 Xray 协议客户端 |
| [**Clash Meta for Android**](/clients/clash-meta-android/) | Android | `mihomo` | GPL-3.0 开源 · GitHub | 安卓原生 Mihomo 规则代理 |
| [**NekoBox for Android**](/clients/nekobox/) | Android | `sing-box` | GPL-3.0 开源 · GitHub | **官方警示维护资源有限，严禁使用 Google Play 第三方接管版** |
| [**sing-box (SFA/SFI/SFM)**](/clients/sing-box/) | Android / iOS / Mac / Linux / Win | `sing-box` | GPL-3.0 开源 · 官方文档 | 原生 JSON 配置驱动，协议支持紧跟上游 |
| [**Shadowrocket**](/clients/shadowrocket/) | iOS / iPadOS | 专有核心 | 外区 App Store 付费 | iOS 协议支持最全面（含 SS/VLESS/Hy2/AnyTLS） |
| [**Stash**](/clients/stash/) | iOS / macOS | Clash 兼容核心 | 外区 App Store 付费 | 高度兼容 Clash YAML 策略组与覆写 |
| [**Quantumult X**](/clients/quantumult-x/) | iOS | 专有核心 | 外区 App Store 付费 | 擅长 HTTP 请求重写、脚本与分流 |
| [**Surge 5 / Surge Mac**](/clients/surge/) | iOS / macOS | 专有核心 | 商业付费 / 内购 | 专业抓包调试强，对 VLESS 原生支持需核查订阅格式 |
| [**Streisand**](/clients/streisand/) | iOS | `xray / sing-box` | 外区 App Store 免费 | 免费支持 VLESS Reality 与 Hysteria 2 |
| [**Potatso**](/clients/potatso/) | iOS | 专有核心 | 外区 App Store | **仅偏 SS/SSR/SOCKS 传统协议**，不适配 VLESS |
| [**OneClick**](/clients/oneclick/) | iOS / Android | Xray 兼容 | 外区 App Store 免费 | 轻量支持 VMess / SS / Trojan 基础订阅 |
| [**v2rayA**](/clients/v2raya/) | Linux / OpenWrt | `xray / v2ray` | AGPL-3.0 开源 · GitHub | Web 控制台透明代理，适合无桌面服务器与 NAS |
| [**OpenClash**](/clients/openclash/) | OpenWrt | `mihomo` | GPL-3.0 开源 · GitHub | 软路由主流 Clash/Mihomo 透明代理 |
| [**PassWall2**](/clients/passwall2/) | OpenWrt | `xray / sing-box` | GPL-3.0 开源 · GitHub | 适合 Xray/sing-box 分流软路由用户 |
| [**Nikki**](/clients/nikki/) | OpenWrt | `mihomo` | GPL-3.0 开源 · GitHub | 现代轻量透明代理，**明确要求 OpenWrt 24.10+** |
| [**HomeProxy**](/clients/homeproxy/) | OpenWrt | `sing-box` | GPL-3.0 开源 · GitHub | ImmortalWrt/OpenWrt 原生 sing-box 路由方案 |

---

## 四、深入专题与兼容联动

* [**自研专属客户端 vs 第三方通用客户端**](/clients/proprietary-vs-third-party/)：新手门槛与长期可迁移性的深度权衡。
* [**已停更软件维护状态与安全迁移指南**](/clients/maintenance-migration/)：如何安全从原版 Clash / Mihomo Party 迁移。
* [**融合兼容性中心（264 条关系）**](/compatibility/)：直接查询 33 家机场品牌对以上软件的支持状态。

---

## 五、常见问题（FAQ）

### 2026年电脑和手机端最稳妥的第三方开源代理客户端有哪些？
桌面端首选基于 Mihomo 内核的 Clash Verge Rev 或 FlClash，以及多核心的 v2rayN；Android 端首选 v2rayNG、FlClash、Hiddify 或 Karing；iOS 端付费首选 Shadowrocket 或 Stash，免费替代可关注 Hiddify、Karing 与 Streisand。

### 为什么 Mihomo Party 和 NekoBox 需要特别核实渠道或维护状态？
资料提示 Mihomo Party 需单独核实项目维护状态，不宜未经核实列为持续更新首选；NekoBox 官方仓库则明确警告不要使用 Google Play 上已被第三方控制的同名版本，仅可从官方 GitHub Releases 核验。

### macOS 和 OpenWrt 安装代理客户端最容易犯什么错误？
macOS 最容易混淆 Apple Silicon (arm64) 与 Intel (x86_64) 安装包；OpenWrt 软路由最容易忽略固件版本、CPU 架构与防火墙后端（如 Nikki 官方要求 OpenWrt 24.10+ 与 nftables）。

### iOS 上的 Shadowrocket、Stash 和 Quantumult X 是免费的吗？
不是。Shadowrocket、Stash 和 Quantumult X 在非中国大陆区 App Store 显示为付费买断应用，Surge 包含应用内购或商业授权；具体价格与上架状态以所属地区 App Store 为准。

---

## 五、按使用习惯与技术栈的客户端选型总表（快速定位不踩坑）

很多新手刚进入全平台百科页面时容易在 24 款客户端名字之间迷路。下方直接按你的核心设备栈和折腾预算，给出最稳妥的跨平台官方配置搭配路线：

| 用户使用栈定位 | 推荐首选工具体系 | 适用核心 (`Core`) | 务必配合注意的前提边界 |
|---|---|---|---|
| **Windows / macOS + iPhone 主力** | 桌面 [**Clash Verge Rev**](/clients/clash-verge-rev/) + 手机 [**Shadowrocket**](/clients/shadowrocket/) / [**Stash**](/clients/stash/) | `mihomo` + iOS 原生/兼容 | iPhone 需非中国大陆区 Apple ID 购买正版，避免使用企业签防掉签；桌面注意关掉停更老版 Clash |
| **Windows + Android 全开源生态** | 桌面 [**FlClash**](/clients/flclash/) + 手机 [**Clash Meta for Android**](/clients/clash-meta-android/) | `mihomo` | 安卓坚决禁用 Google Play 第三方接管版 NekoBox，并关闭国产手机省电锁屏杀进程 |
| **多格式混搭与极简直觉流** | 全端 [**Hiddify**](/clients/hiddify/) / [**Karing**](/clients/karing/) | `sing-box` | 支持跨平台统一导入 Base64 / YAML / JSON，适合多订阅合并自动测速选路 |
| **家庭全屋透明分流软路由** | [**Nikki**](/clients/nikki/)（限 OpenWrt 24.10+） / [**OpenClash**](/clients/openclash/) / [**PassWall2**](/clients/passwall2/) | `mihomo` / `sing-box` | 软路由只能部署于**明确开放第三方通用订阅**的品牌（如光速云、快狸、小明 Cloud、大佬云），纯专属端不可用 |
| **Linux 开发机 / NAS 服务器** | [**v2rayA**](/clients/v2raya/)（Web UI） / [**Clash Verge Rev**](/clients/clash-verge-rev/) | `xray` / `mihomo` | 无头服务器上用 browser 控制 `2017` Web 面板极其高效，注意系统 `systemd-resolved` 53 端口冲突 |
