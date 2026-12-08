---
title: DNS 基础知识：Fake-IP 与 Redir-Host 对代理分流、隐私和网速的影响
description: 深入浅出讲解代理软件中的DNS防泄漏、DNS污染原理、以及Clash/Mihomo/sing-box中Fake-IP模式与Redir-Host模式的技术差异和取舍。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: editorial
breadcrumbs:
  - label: 网络知识
    href: /network/
  - label: DNS 基础知识
    href: /network/dns-basics/
faqs:
  - q: "什么是 DNS 污染，代理软件为什么必须接管 DNS？"
    a: "DNS 负责把“chatgpt.com”翻译成数字 IP 地址。如果本机通过传统未加密 UDP 53 端口向外查询被污染的境外域名，本地就会提前拿到一个虚假或不可达 IP，从而导致分流规则失效或连接直接超时。"
  - q: "Fake-IP 模式和 Redir-Host 模式哪个更快、该用哪一个？"
    a: "对于绝大多数普通上网、AI 办公和流媒体用户，Fake-IP 模式响应最快（无需等待本地出站 DNS 结果即可发包，且避免本地 IP 泄漏）；仅当部分特殊企业内网、本地开发工具或游戏联机异常时，才需要临时切回 Redir-Host。"
  - q: "浏览器里自带的“安全 DNS (DoH)”需要关闭吗？"
    a: "建议在使用 TUN 模式或 Clash DNS 模块时关闭浏览器内置的自定义 DoH，否则浏览器可能会绕过代理客户端的 DNS 拦截，使基于 IP/域名的分流规则出现错乱。"
---

# DNS 基础知识：Fake-IP vs Redir-Host 底层逻辑与最佳配置

**Answer-First 核心结论**：DNS 是每一次网络访问的“第一公里”。哪怕你的机场专线速度高达 500Mbps，只要本地 DNS 出现解析污染或浏览器与客户端各自抢跑 DNS，就会出现“节点测速全绿、网页却一直转圈”的假死故障。在现代 Mihomo 与 sing-box 客户端中，开启内置加密 DNS 并优先采用 **`Fake-IP` 模式**，是目前兼顾首屏响应速度与防泄漏的最优解。

---

## 一、Fake-IP 与 Redir-Host 工作流对比

<img src="/diagrams/fakeip-dns-flow.svg" alt="DNS分流防泄漏原理：Fake-IP与Redir-Host流向图" width="920" height="400" loading="lazy" />

| 对比维度 | Redir-Host（传统/真实 IP 模式） | Fake-IP（虚拟 IP 映射模式，推荐默认） |
|---|---|---|
| **解析执行顺序** | 先由本地向加密 DNS 查出真实海外 IP → 再匹配 IP/GeoIP 规则 | 立即返回一个保留段虚拟 IP (`198.18.0.0/16`) 给浏览器 → 把**原始域名**交给远端节点去解析 |
| **首屏延迟表现** | 需等待真实 DNS 往返结果，略慢半拍 | **极快（0 本地解析等待）** |
| **防 DNS 泄漏能力** | 必须仔细配置 fallback 与国内/外分流 DNS，否则容易漏出本地 ISP | **极强**：境外域名根本不在本地发起真实公网解析 |
| **潜在兼容性边界** | 兼容所有依赖真实 IP 校验的软件 | 极少数局域网工具或需要直连真实 IP 的游戏联机软件可能不适应虚拟段 |

---

## 二、常见 DNS 误配置导致的四大故障

1. **开启浏览器自带安全 DNS（Chrome / Edge / Firefox DoH）** ：浏览器强行把域名解析发给自己的 DoH 服务器，导致 Mihomo 的 `Fake-IP` 拦截失效，进而使 `GeoIP CN` 直连规则误判。
2. **忘记在 `fake-ip-filter` 中放行内网与特殊服务域名**：例如企业内网域名、苹果 `time.apple.com` 时间校准、Windows 网络连接状态指示（NCSI）或部分即时通讯域名，放入 `fake-ip-filter` 列表中可防止系统误判“无 Internet 连接”。
3. **DNS 配置指向了纯海外服务器解析国内域名**：如果 `baidu.com` 或 `taobao.com` 被发往海外 `8.8.8.8` 解析，返回了 CDN 绕远节点，打开国内站点也会明显变慢。配合国内 DoH（如 `223.5.5.5` / `119.29.29.29`）作为 `nameserver` 分流可彻底解决。

详细实操排错步骤请查阅：[DNS 故障排查专篇](/support/dns-troubleshooting/)。

---

## 三、常见问题（FAQ）

### 什么是 DNS 污染，代理软件为什么必须接管 DNS？
DNS 负责把“chatgpt.com”翻译成数字 IP 地址。如果本机通过传统未加密 UDP 53 端口向外查询被污染的境外域名，本地就会提前拿到一个虚假或不可达 IP，从而导致分流规则失效或连接直接超时。

### Fake-IP 模式和 Redir-Host 模式哪个更快、该用哪一个？
对于绝大多数普通上网、AI 办公和流媒体用户，Fake-IP 模式响应最快（无需等待本地出站 DNS 结果即可发包，且避免本地 IP 泄漏）；仅当部分特殊企业内网、本地开发工具或游戏联机异常时，才需要临时切回 Redir-Host。

### 浏览器里自带的“安全 DNS (DoH)”需要关闭吗？
建议在使用 TUN 模式或 Clash DNS 模块时关闭浏览器内置的自定义 DoH，否则浏览器可能会绕过代理客户端的 DNS 拦截，使基于 IP/域名的分流规则出现错乱。
