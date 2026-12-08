---
title: 系统代理 vs TUN 模式详解：彻底解决终端 CLI 与 AI 工具不走代理问题
description: 深度对比桌面代理客户端中「系统代理(System Proxy)」与「TUN虚拟网卡模式」的工作层级差异，指导Windows/macOS/Linux安全启用TUN接管Codex、Git、Docker和游戏流。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: editorial
breadcrumbs:
  - label: 教程与诊断
    href: /support/
  - label: 系统代理 vs TUN 模式
    href: /support/system-proxy-vs-tun/
faqs:
  - q: "开了“系统代理”为什么 Chrome 能上谷歌，命令行 Git、Python 和 Codex 却连不上？"
    a: "因为“系统代理”只是在 Windows/macOS 系统设置中登记了一个本地 HTTP/SOCKS 端口，只有主动读取系统环境变量或系统代理配置的应用程序（如主流浏览器）才会走代理；绝大多数命令行 CLI、Docker 容器、Java/Go/Python 脚本默认直接连接底层网卡，彻底忽略系统代理。"
  - q: "TUN 模式会比系统代理更耗电或影响国内软件速度吗？"
    a: "TUN 模式会在内核层建立虚拟网卡接管系统流量并进行规则匹配，CPU 开销略高于纯系统代理（但在现代电脑上微乎其微）。只要配好国内域名/CN IP 直连规则，国内软件依然直连高速访问，不会全部绕去海外。"
  - q: "Windows 开 TUN 模式提示失败或权限不足怎么办？"
    a: "在 Clash Verge Rev 等客户端中开启 TUN 前，必须先进入设置页面点击安装并启动「Service Mode（服务模式）」，允许内核以系统服务权限接管虚拟网卡创建。"
---

# 系统代理 vs TUN 模式：开发者与 AI 办公用户的必修课

**Answer-First 核心结论**：如果你只用浏览器刷网页、看 YouTube 或登录网页版 ChatGPT，开启轻量的**系统代理（System Proxy）** 已经足够；一旦你的日常工作涉及 **Codex CLI、Claude Code、Cursor / Windsurf 插件、GitHub SSH/HTTPS 推送、Docker 镜像拉取或 Python 大模型 SDK 调用**，就必须开启客户端的 **TUN 虚拟网卡模式**，否则终端进程几乎必然报错超时。

---

## 一、两大工作模式底层原理与接管范围对照

<img src="/diagrams/proxy-vs-tun.svg" alt="系统代理与TUN虚拟网卡进程接管分层原理图" width="920" height="420" loading="lazy" />

| 对比维度 | 系统代理 (System Proxy) | TUN 虚拟网卡模式 (TUN Mode) |
|---|---|---|
| **网络工作层级** | 应用层代理声明（`127.0.0.1:7897`） | 操作系统内核虚拟网卡驱动（L3 IP 层路由接管） |
| **浏览器 (Chrome/Edge/Safari)** | 完美接管 | 完美接管 |
| **终端命令行 (Git/npm/pip/Codex CLI)** | **默认无效**（除非手动 `export http_proxy`） | **自动全量接管（无需逐个设置环境变量）** |
| **UDP 流量 / 游戏 / 语音通话** | 多数 HTTP 代理不支持标准 UDP 转发 | **支持**（如支持 `gvisor`/`system` 栈的 Mihomo/sing-box） |
| **系统权限与并发互斥** | 无需管理员服务权限 | **需安装服务模式(Win)或网络扩展授权(Mac)** ；严禁与第二款 VPN 同时开启 |

---

## 二、Windows 与 macOS 安全启用 TUN 模式实操

1. **Windows（以 Clash Verge Rev 为例）** ：
   * 进入左侧「设置」→ 找到 **服务模式 (Service Mode)** → 点击安装并授权 UAC 管理员弹窗（状态变为运行中）；
   * 返回开关页开启 **TUN 模式**；建议在堆栈设置保持默认的 `Mixed` 或 `System`；
   * 如遇企业内网域名打不开，务必在覆写规则中将公司内网 IP 段设为 `DIRECT`。
2. **macOS（Apple Silicon / Intel）** ：
   * 首次勾选 TUN 模式时输入 Mac 开机密码授权提权，或在「系统设置 → 隐私与安全性」中放行网络扩展；
   * 若公司装有强制安全软件或零信任 VPN，切忌同时启动两套虚拟网卡，需要切回企业 VPN 时先顺手关掉 TUN 开关。

---

## 三、不开启 TUN 时，如何让单个终端窗口走代理？

如果你不想让整台电脑都进虚拟网卡，仅需当前终端拉取代码或运行 AI CLI，可执行：

```bash
# macOS / Linux zsh（端口请以实际客户端混合端口为准，常见 7890 或 7897）
export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897
export all_proxy=socks5://127.0.0.1:7897
```

---

## 四、常见问题（FAQ）

### 开了“系统代理”为什么 Chrome 能上谷歌，命令行 Git、Python 和 Codex 却连不上？
因为“系统代理”只是在 Windows/macOS 系统设置中登记了一个本地 HTTP/SOCKS 端口，只有主动读取系统环境变量或系统代理配置的应用程序（如主流浏览器）才会走代理；绝大多数命令行 CLI、Docker 容器、Java/Go/Python 脚本默认直接连接底层网卡，彻底忽略系统代理。

### TUN 模式会比系统代理更耗电或影响国内软件速度吗？
TUN 模式会在内核层建立虚拟网卡接管系统流量并进行规则匹配，CPU 开销略高于纯系统代理（但在现代电脑上微乎其微）。只要配好国内域名/CN IP 直连规则，国内软件依然直连高速访问，不会全部绕去海外。

### Windows 开 TUN 模式提示失败或权限不足怎么办？
在 Clash Verge Rev 等客户端中开启 TUN 前，必须先进入设置页面点击安装并启动「Service Mode（服务模式）」，允许内核以系统服务权限接管虚拟网卡创建。
