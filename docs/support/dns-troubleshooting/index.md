---
title: DNS 故障排查指南：网页打不开、假连接与浏览器 DoH 冲突解决
description: 解决代理节点延迟正常但网页提示DNS_PROBE_FINISHED_NXDOMAIN、无法解析域名或IP归属地判断错乱的实操排错方案。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: editorial
breadcrumbs:
  - label: 教程与诊断
    href: /support/
  - label: DNS 故障排查
    href: /support/dns-troubleshooting/
faqs:
  - q: "浏览器报 DNS_PROBE_FINISHED_NXDOMAIN 但机场节点测速全绿怎么回事？"
    a: "通常是本地电脑保留了污染后的系统 DNS 缓存，或者浏览器内置的“安全 DNS (DoH)”绕过了代理客户端 DNS 拦截，也可能是配置中启用了错误的 DNS 上游（如全部走无法直连的海外 IP）。"
  - q: "退出代理客户端后发现国内网站也全部打不开了是什么原因？"
    a: "多数是上一次异常强杀客户端导致系统残留了 198.18.x.x Fake-IP 缓存或残留了系统代理端口。重新启动再正常关闭一次客户端，并刷新系统 DNS 缓存即可立即恢复。"
  - q: "Fake-IP 和 Redir-Host 在排查问题时怎么切换？"
    a: "在 Clash Verge Rev / Mihomo 配置的 DNS 设置中切换 enhanced-mode。日常优先用 fake-ip 防泄漏，遇个别内网或特殊应用无法解析时可临时改用 redir-host 验证。"
---

# DNS 故障排查：破解“节点全绿却打不开网页”的解析僵局

**Answer-First 核心结论**：代理连通后浏览器却提示 `ERR_NAME_NOT_RESOLVED` 或 `DNS_PROBE_FINISHED_NXDOMAIN`，几乎总是 **本地 DNS 缓存污染、浏览器内置 DoH 抢跑、或者客户端异常退出残留了 `198.18.0.0/16` Fake-IP 记录**。按下面四步清理和校准即可快速恢复。

---

## 一、四步定位与修复方案

<img src="/diagrams/fakeip-dns-flow.svg" alt="DNS分流防泄漏排查示意图" width="920" height="400" loading="lazy" />

1. **关闭浏览器自带的“使用安全 DNS (DoH)”** ：
   * 在 Chrome / Edge 设置中搜索 `安全 DNS`（Secure DNS），在开启代理客户端期间将其关闭，让域名解析权统一交回给 Mihomo / sing-box 的分流引擎。
2. **用 `nslookup` 验证是否命中 Fake-IP 劫持**：
   ```bash
   nslookup www.google.com
   ```
   * 在开启 Mihomo TUN + `fake-ip` 正常状态下，返回 `198.18.x.x` 保留段地址即证明客户端 DNS 接管成功；若返回了明显无效的本地劫持公网 IP，则检查 TUN 与 DNS 配置是否启用。
3. **清理操作系统残留 DNS 缓存（异常退出后必做）** ：
   * **Windows**：管理员命令提示符执行 `ipconfig /flushdns`；
   * **macOS**：终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`。
4. **把企业内网与特定系统域名加入 `fake-ip-filter`** ：
   * 防止系统自带网络连接探测（如 Windows NCSI）或企业内网服务因为拿到虚拟 IP 而报告“无网络访问”。

延伸技术原理请阅读：[DNS 基础知识（Fake-IP vs Redir-Host）](/network/dns-basics/)。

---

## 二、常见问题（FAQ）

### 浏览器报 DNS_PROBE_FINISHED_NXDOMAIN 但机场节点测速全绿怎么回事？
通常是本地电脑保留了污染后的系统 DNS 缓存，或者浏览器内置的“安全 DNS (DoH)”绕过了代理客户端 DNS 拦截，也可能是配置中启用了错误的 DNS 上游（如全部走无法直连的海外 IP）。

### 退出代理客户端后发现国内网站也全部打不开了是什么原因？
多数是上一次异常强杀客户端导致系统残留了 198.18.x.x Fake-IP 缓存或残留了系统代理端口。重新启动再正常关闭一次客户端，并刷新系统 DNS 缓存即可立即恢复。

### Fake-IP 和 Redir-Host 在排查问题时怎么切换？
在 Clash Verge Rev / Mihomo 配置的 DNS 设置中切换 `enhanced-mode`。日常优先用 `fake-ip` 防泄漏，遇个别内网或特殊应用无法解析时可临时改用 `redir-host` 验证。

---

## 五、客户端常见 DNS 配置排错黄金准则（防泄露、防国内慢、防公司内网打架）

很多连接时好时坏、“明明节点延迟才 30ms 网页却转圈 10 秒才出现白屏”的问题，罪魁祸首几乎都不是服务器带宽，而是你本地客户端或路由器里错乱的 **DNS 解析链路（DNS Leak / DNS Hijacking）** ：

| 常见故障现象 | 典型 DNS 配置成因 | 精准修正实操做法 |
|---|---|---|
| **访问国内京东/B站高清视频突然变得极慢或连去海外 CDN** | 把境外 DoH（如 `8.8.8.8` / `1.1.1.1`）设为了所有请求的唯一主 DNS，导致国内站点解析出了海外节点 IP | 确保开启客户端内建 **国内/国外分流 DNS（`nameserver` 用国内 `223.5.5.5 / 119.29.29.29` 直连，仅 `fallback` 或分流域名用海外 DoH）** |
| **使用 `Fake-IP` 模式后，连接公司内网域名 / Docker / 部分游戏报错** | 部分企业内部域名依赖内网私有 DNS 返回真实内网 IP，Fake-IP 返回的 `198.18.x.x` 虚拟地址导致内网验证失败 | 在配置文件中将企业内部后缀（如 `*.corp.internal`）写进 `fake-ip-filter` 排除列表，或调试期间暂时切换为 `redir-host` 模式观察 |
| **打开特定地区网页依然被精准定位回大陆真实宽带省份** | 发生了经典 **DNS 泄漏（DNS Leak）** ：请求虽走了海外代理节点，解析指令却通过本地运营商明文 53 端口偷跑了 | 桌面或软路由启用 **`TUN 模式` 并开启 `dns-hijack`（劫持 UDP 53 端口交由内核接管）** ，随后打开浏览器 `dnsleaktest` 复测确保仅显示目标落地国出口 DNS |
