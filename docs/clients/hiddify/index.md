---
title: Hiddify 客户端档案：支持系统、内核协议、官方来源与机场兼容说明
description: Hiddify完整技术百科：核实官方项目地址（GitHub (hiddify/hiddify-app)）、支持操作系统、代理内核、订阅格式、维护状态提醒及机场品牌兼容性查询。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 客户端中心
    href: /clients/
  - label: Hiddify
    href: /clients/hiddify/
faqs:
  - q: "1. Hiddify 从哪条官方渠道下载才能彻底避开篡改木马或山寨应用？"
    a: "唯一推荐认准 GitHub (hiddify/hiddify-app) 官方发布地址 。切勿通过国内中文搜索引擎广告或第三方网盘随便下载来历不明的“一键汉化整合包”。"
  - q: "2. Hiddify 具体支持哪些协议与订阅格式，买机场前要注意什么？"
    a: "根据档案记录，Hiddify 依托 sing-box 核心运行，适配格式为 sing-box JSON · Clash YAML · Base64 URI，支持协议覆盖 VLESS · VMess · Trojan · Shadowsocks · Hysteria 2 · TUIC。买机场前务必核查目标品牌是否开放第三方订阅导入，否则即便协议支持也无法获取配置文件。"
  - q: "3. 使用 Hiddify 遇到节点全部超时或导入订阅报错时，应优先排查哪三步？"
    a: "第一步先在浏览器测试原始订阅 URL 能否直接下载出文本；第二步确认设备系统时钟已设为自动对时（防 TLS/VMess 握手失败）；第三步核查本地客户端版本是否过老或订阅格式与当前核心不匹配（可通过机场融订阅导入失败指南逐步排障）。"
---

# Hiddify 客户端完全技术百科：核心规格、配置实战与机场兼容审计

**Answer-First 核心定位**：**Hiddify**（常见别名：Hiddify Next, Hiddify App）主要服务于 **追求全平台一致界面与多协议兼容的新手**，覆盖操作系统涵盖 **`windows, macos, android, ios, linux`** ，底层依托 **`sing-box`** 核心引擎驱动，授权方式为 **GPL-3.0 开源免费**。在机场融全平台客户端数据库评估中，它是对应平台下具有明确角色边界的重要工具组件。

---

## 一、核心技术规格档案总表（直读数据库）

| 技术属性维度 | 经核验官方规范数值 |
|---|---|
| **官方正统来源** | GitHub (hiddify/hiddify-app)（`https://github.com/hiddify/hiddify-app`） |
| **软件授权机制** | GPL-3.0 开源免费 |
| **支持操作系统 (`OS`)** | `windows, macos, android, ios, linux` |
| **适配 CPU 硬件架构** | `x64, arm64` |
| **底层代理核心 (`Core`)** | `sing-box` |
| **支持传输协议族** | VLESS · VMess · Trojan · Shadowsocks · Hysteria 2 · TUIC |
| **适配订阅 / 配置格式** | `sing-box JSON · Clash YAML · Base64 URI` |
| **当前维护状态评估** | **`active`** |

---

## 二、维护状态深入评估与核心能力解读

> **维护状态实况说明**：基于 sing-box 的全平台客户端，支持自动选点与多格式订阅兼容。

在实际节点传输演进中，协议兼容性与维护周期往往比软件外表按钮数量关键得多：
- 当下主流专线机场已大量从单薄的旧版加密向 **VLESS-Reality、Hysteria 2 与 AnyTLS** 过渡（例如[光速云 8/19 实测](/lab/guangsuyun/)可见 VLESS/AnyTLS 70 节点，[一翻云](/research/yifanyun/)含 Hy2 与 Reality 节点）。
- 只有维持在活跃 (`active`) 周期内并持续跟进新版 `sing-box` 核心组件的客户端，才能无缝识别新协议节点特征、免于订阅导入丢节点、并避免旧版内核停更带来的潜在漏洞。更多生命周期判定详情请查阅[维护状态评估与停更软件迁移规范](/clients/maintenance-migration/)。

---

## 三、全平台安装安全检验与核心接入流程

1. **唯一官方源头下载及架构校对**：前往 `GitHub (hiddify/hiddify-app)` 官方仓库地址（`https://github.com/hiddify/hiddify-app`）下载安装包。
   - **Windows 电脑**：常规选 `x64`（骁龙 X/ARM 笔记本选 `arm64`）；
   - **macOS 电脑**：M1/M2/M3/M4 芯片务必下载原生 **`arm64 / aarch64`** 包以防 Rosetta 转译额外耗电（遇系统提示未经公证拦截时，确认来源于上方官方仓库后在隐私安全里放行或终端执行 `xattr -cr` 解除隔离）；
   - **Linux 桌面/服务器**：按发行版匹配 `.deb`、`.rpm`、`AppImage` 或 systemd 无头后端服务。
2. **区分“系统代理”与“TUN 虚拟网卡”接管粒度**：
   - 日常仅浏览器上外网，打开 **System Proxy（系统代理）** 即可轻量满速运行；
   - 若要让终端 CLI、Git、Docker、AI 编程工具（如 Claude Code / Codex CLI）及各类游戏走通，必须先授权安装内置 Service 服务 / macOS Helper 再打开 **TUN 模式**。
3. **严格维持 Rule（规则分流）而非 Global（全局）** ：导入支持 `sing-box JSON · Clash YAML · Base64 URI` 格式的订阅 URL 后点击更新列表，将代理开关固定在 `Rule` 模式，防止国内网盘下载与系统更新白白吞噬机场月流量配额。

---

## 四、33 家机场品牌兼容性交叉实操规则

在购买之前一定要记住机场融一再重申的技术常识：“**客户端能跑这个协议 ≠ 机场愿意让你用这个客户端导入配置**”。

- **本软件原生最适配的机场类型**：原生采用 `sing-box JSON` 引擎，多款新锐分支如 Hiddify、Karing 同时自带内置转换可兼容通用 Clash YAML 与 Base64 节点列表（若使用原生官方 `SFA/SFI/SFM` 且所购品牌仅提供 YAML 订阅，需核实或借助合规转换机制）。适配支持第三方订阅的开放阵营品牌（如[光速云](/research/guangsuyun/)、[快狸](/research/kuaili/)、[小明 Cloud](/research/xiaoming/)等），不支持纯封闭专属端品牌。
- **如何避免买完发现导入不了？** 请立即结合你的设备进入[跨平台兼容性自查工具](/tools/compatibility-checker/)，或点击查阅你手头系统专页：[Windows](/clients/windows/) · [macOS](/clients/macos/) · [Android](/clients/android/) · [iOS](/clients/ios/) · [Linux](/clients/linux/) · [OpenWrt](/clients/openwrt/)。

---

## 五、同生态对比工具与排障直通车

* **同台横向比对替代方案**：[Clash Verge Rev](/clients/clash-verge-rev/) · [v2rayN](/clients/v2rayn/) · [FlClash](/clients/flclash/) · [Clash Nyanpasu](/clients/clash-nyanpasu/) ｜ [客户端多维功能对比工具](/tools/client-compare/)
* **高频报错快速诊断**：[订阅拉取/更新失败排查](/support/subscription-failed/) ｜ [订阅格式不兼容转换原因](/support/format-incompatible/) ｜ [节点连接全部超时根因排查](/support/node-timeout/) ｜ [客户端日常维护与降级安全规范](/clients/maintenance-migration/)

---

## 常见问题（FAQ）

### 1. Hiddify 从哪条官方渠道下载才能彻底避开篡改木马或山寨应用？
唯一推荐认准 GitHub (hiddify/hiddify-app) [官方发布地址](https://github.com/hiddify/hiddify-app) 。切勿通过国内中文搜索引擎广告或第三方网盘随便下载来历不明的“一键汉化整合包”。

### 2. Hiddify 具体支持哪些协议与订阅格式，买机场前要注意什么？
根据档案记录，Hiddify 依托 sing-box 核心运行，适配格式为 sing-box JSON · Clash YAML · Base64 URI，支持协议覆盖 VLESS · VMess · Trojan · Shadowsocks · Hysteria 2 · TUIC。买机场前务必核查目标品牌是否开放第三方订阅导入，否则即便协议支持也无法获取配置文件。

### 3. 使用 Hiddify 遇到节点全部超时或导入订阅报错时，应优先排查哪三步？
第一步先在浏览器测试原始订阅 URL 能否直接下载出文本；第二步确认设备系统时钟已设为自动对时（防 TLS/VMess 握手失败）；第三步核查本地客户端版本是否过老或订阅格式与当前核心不匹配（可通过机场融[订阅导入失败指南](/support/subscription-failed/)逐步排障）。
