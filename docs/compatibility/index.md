---
title: 机场客户端兼容性查询：Clash、Shadowrocket 与多平台融合中心
description: 机场融核心特色栏目支柱：建立设备、系统、客户端、内核、协议、订阅格式与33家品牌的多维兼容性矩阵，严格执行7态评估标准，绝不把未知状态标记为绿色支持。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 兼容性中心
    href: /compatibility/
faqs:
  - q: "为什么有些机场资料写了支持 VLESS，导入旧版 Clash 却报错或节点为空？"
    a: "因为原版 Clash 内核已停止维护，底层根本不支持 VLESS、Hysteria 2 与 AnyTLS 等新协议。必须使用基于 Mihomo（原 Clash.Meta）内核的 Clash Verge Rev / FlClash / OpenClash，或基于 Xray / sing-box 的新版客户端。"
  - q: "怎么在兼容矩阵里区分“真不支持”和“资料缺漏未知”？"
    a: "机场融采用七态分类：仅当品牌明确声明「不提供订阅链接（纯专属客户端）」时标为 unsupported（已明确不支持）；资料未提及时严格标为 unknown（未知或待核实）或 not_tested（尚未测试），绝不混淆。"
  - q: "品牌标明“支持第三方订阅”是否代表一定完美支持 OpenWrt 软路由和 Shadowrocket？"
    a: "不完全等价。例如快狸明确限制 Clash 与 Shadowrocket「仅限一次性订阅」；而支持通用订阅的品牌也需核实后台下发的是 Clash YAML 还是 Base64 链接，避免格式不匹配。"
  - q: "矩阵里的 264 条兼容性关系会受商业推广排序影响吗？"
    a: "绝对不会。兼容性状态严格依据档案原文、协议观测与技术前提核定，商业主推品牌光速云同样如实披露其 AnyTLS 节点需新版内核与部分场景条件。"
---

# Fusion Compatibility Center｜融合兼容性中心

**Answer-First 核心导读**：兼容不是一句笼统的“全平台支持”。在真实的代理消费中，用户经常陷入四大认知陷阱：**① 把“支持某协议”当成“支持所有版本客户端”；② 把“开放第三方订阅”当成“全套餐、全格式无条件兼容”；③ 把“不限设备安装”当成“无限异地并发在线”；④ 把“某个定制套餐的独享权益”当成“低价基础套餐也自带”。** 本中心汇总了 **33 家品牌 × 8 类核心客户端** 共 **264 条独立验证与审计关系**，严格按照七态模型标注条件与出处。

---

## 一、机场融七态兼容性评估模型（绝不将未知标绿）

| 状态标识 | 中文显示标签 | 判定依据与真实边界 | 典型案例 |
|---|---|---|---|
| `verified` | 已实际验证 | 拥有实际运行截图、抓测协议或可复现操作日志直接证实 | （待后续端到端客户端实测补充） |
| `vendor_supported` | 品牌资料明确支持 | 服务商或用户审计档案**明确点名**支持该客户端/订阅体系 | [光速云](/compatibility/guangsuyun/)、[小明 Cloud](/research/xiaoming/) 明确写明支持 Clash 与 Shadowrocket |
| `conditional` | 条件性兼容 | 存在套餐限制、档案冲突或基于兼容内核推导的适用前提 | [快狸](/research/kuaili/)（Clash/小火箭**仅限一次性订阅**）；[无忧链接](/research/wuyoulink/)（旧汇总与正文订阅描述冲突） |
| `proprietary_only` | 专属客户端方式 | 品牌主打自研/独家定制客户端，未说明是否提供第三方订阅链接 | [飞猫云](/research/flycat/)、[二猫云](/research/ermaoyun/) |
| `unsupported` | 已明确不支持 | 档案明确声明「专属客户端登录即用、**不提供订阅链接**」 | [隐形人](/research/yinxingren/)、[Firefly](/research/firefly/)、[灵猫网络](/research/lingmaonet/)、[SOGO云](/research/sogoyun/)、[闪跃](/research/shanyue/)、[全球云](/research/quanqiuyun/) |
| `not_tested` | 尚未测试 | 资料主推其他生态或暂未对该具体客户端进行测试验证 | 多数品牌的 v2rayN / OpenClash 实测项 |
| `unknown` | 未知或待核实 | 原始档案未提供协议或第三方订阅政策信息 | [暮光加速](/research/twilight/)、[星岛梦](/research/xingdaomeng/)、[U1S1](/research/u1s1/)、[微风网络](/research/weifeng/) 等 |

---

## 二、全站 264 条多维兼容性实时查询矩阵

<CompatibilityMatrix />

---

## 三、跨平台兼容性的四个核心技术法则

### 法则 1：协议支持链取决于“内核”，而不取决于“软件名字”
* 例如 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Mi](/clients/clash-mi/) 与 [OpenClash](/clients/openclash/) 的灵魂都是 **Mihomo（Clash.Meta）内核**；而 [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 与 [HomeProxy](/clients/homeproxy/) 底层则运行 **sing-box**。
* 当你在 [光速云 8/19 实测图](/lab/guangsuyun/)中看到节点同时包含 **Shadowsocks + VLESS + AnyTLS** 时，只有升级到新版 Mihomo、sing-box 或新版 Shadowrocket 才能完整加载所有电信专线与常规节点；若仍运行几年前停更的 Clash for Windows，则会出现部分节点丢失或连不上。

### 法则 2：订阅格式三足鼎立（Clash YAML vs Base64 URI vs sing-box JSON）
* 即使同一家机场支持第三方订阅，面板下发默认链接时也可能只适应某一种客户端请求头（`User-Agent`）。若将纯 Base64 节点串粘贴入仅认 Clash YAML 的软件中，就会直接报解析错误。深入理解请查阅：[订阅格式差异专题](/compatibility/subscription-formats/) 与 [订阅格式不兼容排查](/support/format-incompatible/)。

### 法则 3：专属客户端品牌与软路由/Linux 生态的天然互斥
* 如果你的刚需场景包括 OpenWrt 家庭软路由（OpenClash / PassWall2 / Nikki）或无图形界面的 Linux NAS（v2rayA），请**直接过滤掉所有标为 `unsupported` 与 `proprietary_only` 的品牌**，专注考察明确支持第三方订阅的选项。特别提醒：SOGO云虽在宣传特色中提及主流软路由，但其档案正文同时注明“不提供订阅链接”，购买前必须与客服确认其软路由具体落地方式。

### 法则 4：区分“允许装几台设备”与“允许同时并发几条链路”
* 不限设备安装数通常指不校验硬件设备指纹，允许你随身携带电脑、手机、平板随时切换；但这不意味着允许将同一账号同时发给多地多人并发挂机下载。详细条款分析见：[设备数量与并发限制专题](/compatibility/device-limits/)。

---

## 四、分操作系统与专题深入入口

* **六大系统平台兼容指南**：[Windows 兼容](/compatibility/windows/) · [macOS 兼容](/compatibility/macos/) · [Android 兼容](/compatibility/android/) · [iOS 兼容](/compatibility/ios/) · [Linux 兼容](/compatibility/linux/) · [OpenWrt 兼容](/compatibility/openwrt/)
* **核心深度专题**：[光速云客户端兼容性全核查](/compatibility/guangsuyun/) · [协议与内核依赖矩阵](/compatibility/protocols-cores/) · [设备数量与并发限制](/compatibility/device-limits/) · [订阅格式差异](/compatibility/subscription-formats/)
* **交互辅助工具**：[设备兼容性查询工具](/tools/compatibility-checker/) · [多设备核查清单](/tools/multi-device-checklist/)

---

## 五、常见问题（FAQ）

### 为什么有些机场资料写了支持 VLESS，导入旧版 Clash 却报错或节点为空？
因为原版 Clash 内核已停止维护，底层根本不支持 VLESS、Hysteria 2 与 AnyTLS 等新协议。必须使用基于 Mihomo（原 Clash.Meta）内核的 Clash Verge Rev / FlClash / OpenClash，或基于 Xray / sing-box 的新版客户端。

### 怎么在兼容矩阵里区分“真不支持”和“资料缺漏未知”？
机场融采用七态分类：仅当品牌明确声明「不提供订阅链接（纯专属客户端）」时标为 unsupported（已明确不支持）；资料未提及时严格标为 unknown（未知或待核实）或 not_tested（尚未测试），绝不混淆。

### 品牌标明“支持第三方订阅”是否代表一定完美支持 OpenWrt 软路由和 Shadowrocket？
不完全等价。例如快狸明确限制 Clash 与 Shadowrocket「仅限一次性订阅」；而支持通用订阅的品牌也需核实后台下发的是 Clash YAML 还是 Base64 链接，避免格式不匹配。

### 矩阵里的 264 条兼容性关系会受商业推广排序影响吗？
绝对不会。兼容性状态严格依据档案原文、协议观测与技术前提核定，商业主推品牌光速云同样如实披露其 AnyTLS 节点需新版内核与部分场景条件。
