---
title: 订阅格式不兼容排查：Clash YAML、Base64 与 sing-box 内核错配解决
description: 解决导入订阅后提示格式错误、节点列表为空或部分VLESS/AnyTLS/Hysteria 2节点神秘消失的技术根因与各平台客户端替换方案。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: editorial
breadcrumbs:
  - label: 教程与诊断
    href: /support/
  - label: 订阅格式不兼容
    href: /support/format-incompatible/
faqs:
  - q: "为什么我的机场在 iPhone 小火箭里导入有 70 个节点，导入电脑 Clash 却只有 0 个或少了一半？"
    a: "两个核心原因：第一，电脑端仍在使用已停更的原版 Clash 内核，不支持 VLESS、Hysteria 2 与 AnyTLS，导致这些新协议节点在解析时被直接过滤掉（参考光速云 8/19 实测含 VLESS+AnyTLS 共 70 节点）；第二，订阅链接尾部未带对应参数或后台下发了 Base64 文本给只认 YAML 的软件。"
  - q: "Base64 订阅、Clash YAML 订阅和 sing-box JSON 订阅肉眼怎么区分？"
    a: "在浏览器打开或用记事本打开：能直接看到 proxies:、proxy-groups: 和 rules: 缩进结构的是 Clash YAML；是一整段无空格的字母数字长字符串（解码后为 vless://、ss:// 行）的是 Base64 URI；以 { \"outbounds\": [...] } 开头的大括号结构则是 sing-box JSON。"
  - q: "不想找第三方网站在线转换订阅，有什么安全的本地软件替代方案？"
    a: "可直接改用跨格式兼容能力极强的本地开源客户端，如 Hiddify、Karing 或 v2rayN，它们在设备本地即可解析多种异构订阅，无需把你的私人令牌交给第三方转换服务器。"
---

# 订阅格式不兼容与节点缺失排查指南

**Answer-First 核心结论**：把订阅链接导进客户端却提示“格式错误”“找不到节点”或者“70 个节点只剩 40 个”，几乎全部源于两件事：**订阅输出格式（YAML / Base64 / JSON）与软件期望不匹配**，或者**客户端底层代理内核版本过旧，把机场下发的 VLESS / Hysteria 2 / AnyTLS 节点静默丢弃了**。

---

## 一、三大格式与主流客户端对应关系表

| 订阅内容特征 | 格式名称 | 原生读取客户端 | 错配常见报错 |
|---|---|---|---|
| `proxies:` / `proxy-groups:` | **Clash / Mihomo YAML** | [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Stash](/clients/stash/)、[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) | 若喂给纯 Xray 客户端（如旧版 v2rayNG）会无法识别 |
| 一长串 Base64 编码文本（解码为 `vless://` / `ss://`） | **Base64 URI 节点表** | [v2rayNG](/clients/v2rayng/)、[v2rayN](/clients/v2rayn/)、[Shadowrocket](/clients/shadowrocket/)、[Streisand](/clients/streisand/)、[v2rayA](/clients/v2raya/) | 喂给只认 YAML 的 Clash 界面会报 `YAML parse error` 或 `No proxies found` |
| `{"dns":..., "outbounds":...}` | **sing-box JSON** | [sing-box (SFA/SFI/SFM)](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[HomeProxy](/clients/homeproxy/) | 若机场面板没提供 sing-box 专项转换，官方 SFA 无法直接导入 YAML |

---

## 二、为什么“节点数对不上”（70 节点导入只剩一半或 0 个）？

在现代机场中，同一套订阅经常混布多种协议——例如我们在 [光速云 2026-08-19 实测](/lab/guangsuyun/) 中看到的 60 条 `VLESS` + 10 条 `AnyTLS` 电信节点，或 [一翻云](/research/yifanyun/) 的 `Hysteria 2 / VLESS-Reality / SS`。
1. 如果你电脑端还留着几年前的 **Clash for Windows / 老 ClashX**，它会把 VLESS 与 AnyTLS 全部当作非法协议忽略，最终只显示出传统节点甚至 0 节点；
2. 解决唯一途径是**升级至持续维护的 [Clash Verge Rev](/clients/clash-verge-rev/)（Mihomo 内核）、[FlClash](/clients/flclash/) 或 [Hiddify](/clients/hiddify/) / [Karing](/clients/karing/)** ，并在客户端设置里确保内核已更新至最新稳定版。

---

## 三、常见问题（FAQ）

### 为什么我的机场在 iPhone 小火箭里导入有 70 个节点，导入电脑 Clash 却只有 0 个或少了一半？
两个核心原因：第一，电脑端仍在使用已停更的原版 Clash 内核，不支持 VLESS、Hysteria 2 与 AnyTLS，导致这些新协议节点在解析时被直接过滤掉（参考光速云 8/19 实测含 VLESS+AnyTLS 共 70 节点）；第二，订阅链接尾部未带对应参数或后台下发了 Base64 文本给只认 YAML 的软件。

### Base64 订阅、Clash YAML 订阅和 sing-box JSON 订阅肉眼怎么区分？
在浏览器打开或用记事本打开：能直接看到 `proxies:`、`proxy-groups:` 和 `rules:` 缩进结构的是 Clash YAML；是一整段无空格的字母数字长字符串（解码后为 `vless://`、`ss://` 行）的是 Base64 URI；以 `{ "outbounds": [...] }` 开头的大括号结构则是 sing-box JSON。

### 不想找第三方网站在线转换订阅，有什么安全的本地软件替代方案？
可直接改用跨格式兼容能力极强的本地开源客户端，如 Hiddify、Karing 或 v2rayN，它们在设备本地即可解析多种异构订阅，无需把你的私人令牌交给第三方转换服务器。
