---
title: 机场订阅格式解析：Clash YAML、Base64 URI 与 sing-box JSON
description: 解释为什么同一条机场订阅链接在Clash里能用、放进v2rayNG或sing-box却提示格式错误，以及安全的客户端内建转换思路。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 兼容性中心
    href: /compatibility/
  - label: 机场订阅格式解析
    href: /compatibility/subscription-formats/
---

# 三大机场订阅格式差异与安全导入原则

机场后端下发的订阅链接通常按客户端请求头（`User-Agent`）返回不同格式，常见共有三类：
1. **Clash YAML**：包含 `proxies`、`proxy-groups` 与 `rules` 分流规则树，直接被 Clash Verge Rev、FlClash、Stash、OpenClash 读取。
2. **Base64 URI 节点列表**：将 `vless://`、`ss://`、`trojan://` 等单节点链接打包编码，适用于 v2rayN、v2rayNG、Shadowrocket、Streisand。
3. **sing-box JSON**：结构化 JSON 配置文件，原生用于官方 SFA/SFI/SFM 客户端及 HomeProxy。

> **安全警示**：如果品牌后端尚未原生下发 `sing-box JSON`，优先使用能够直接兼容转换 Clash YAML 的客户端（如 [Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)），**不要轻易把自己的私人付费订阅链接粘贴进来源不明的公网第三方订阅转换网站**，以免节点令牌泄露。

---

## 购前兼容性四步核对清单（避免买完无法接入）

1. **查清订阅方式**：确认品牌是否开放第三方通用订阅。隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云均明确标注**不提供第三方订阅链接**；[快狸](/research/kuaili/)限制 Clash/Shadowrocket 仅限一次性订阅；而[光速云](/research/guangsuyun/)与[小明 Cloud](/research/xiaoming/)明确支持 Clash/Shadowrocket。
2. **查清底层协议与客户端内核匹配度**：若品牌使用 VLESS、Hysteria 2 或 AnyTLS（如光速云 8/19 实测电信节点），客户端必须使用新版 Mihomo、Xray 或 sing-box 内核，不能使用停更旧版 Clash 或 Potatso。
3. **查清并发与多端边界**：“不限设备”不代表允许跨省多地无限并发；家庭有 OpenWrt 软路由时，应关掉手机端本机代理避免套娃断网。
4. **查清官方渠道真伪**：开源软件仅从 GitHub Releases 或外区 App Store 获取（切勿下载 Google Play 第三方接管版 NekoBox）。

关联工具与指南：[全平台客户端百科](/clients/) · [订阅格式不兼容排查](/support/format-incompatible/) · [融合兼容性中心总表](/compatibility/)

---

## 四、在线订阅转换网站的安全警报与安全本地解析方案

在日常配置 `Clash YAML`、`Base64 URI` 或 `sing-box JSON` 格式转化时，很多新手为了图省事，习惯打开某搜索引擎搜出一个“免费在线订阅转换接口”，把花钱买来的私人订阅链接原封不动粘贴进去点击生成新链接。**从信息安全角度而言，这是一项风险极高且极度不提倡的操作！**

1. **为什么禁止把主力订阅直接丢给不明公共在线转换站？**
   - 您的机场订阅 URL 包含独一无二的个人令牌（`token=`）。任何人拿到了那串网址，不仅能无成本白嫖跑光您的全部月度流量配额，还能借助服务器访问日志窥探出您的真实使用账号习惯；公共免费后端没有任何义务不在服务器日志中留存转发记录。
2. **安全合规的三条零泄露格式对接路径**：
   - **路径 A（首选品牌自带多格式端点）** ：像[光速云](/research/guangsuyun/)、[快狸](/research/kuaili/)、[小明 Cloud](/research/xiaoming/)等开放型机场，后台一键按钮通常已经区分提供好 Clash 链接、Shadowrocket 链接甚至 sing-box 模板，直接复制对应那条即可；
   - **路径 B（使用自带多格式原生解析器的客户端本地转译）** ：例如全平台 [**v2rayN**](/clients/v2rayn/)、[**Hiddify**](/clients/hiddify/) 与 [**Karing**](/clients/karing/) 可以在您的本地电脑/手机内存中直接吃进不同格式订阅并在软件内部即时生成核心运行参数，全程零外发第三方中转站；
   - **路径 C（如绝对必需，自行在私有本地/Docker 运行 `subconverter`）** ：技术开发者可在自己本地机器启容器跑开源转换工具，处理完毕立即关闭。
