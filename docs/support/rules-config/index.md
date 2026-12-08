---
title: 分流规则配置核心逻辑：AI 地区分流、流媒体避坑与国内直连省流
description: 详解Mihomo / Clash Verge Rev与Shadowrocket的分流规则配置逻辑：国内直连省流量、ChatGPT走日美、Gemini走新加坡、YouTube避开送中(CN)及自动故障转移。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: editorial
breadcrumbs:
  - label: 教程与诊断
    href: /support/
  - label: 分流规则配置
    href: /support/rules-config/
faqs:
  - q: "为什么不要长期使用“全局模式 (Global)”？"
    a: "全局模式下所有流量（包括淘宝、微信传图、B站高清、国内网盘与企业内网）都会先绕去海外服务器再绕回国内，不仅访问国内网站慢如蜗牛、公司内网打不开，还会白白耗光你的付费境外流量额度。日常应始终使用「规则模式 (Rule)」。"
  - q: "怎么设置规则才能同时用顺畅 ChatGPT 和 Google Gemini？"
    a: "依据 2026-08-19 实测经验，香港节点往往仅支持 OpenAI APP 且 Gemini 失败，而新加坡解锁 Gemini 却易遇到 YouTube 送中。因此在策略组里建议分别建立 AI-OpenAI（匹配日本/美国）与 AI-Gemini（匹配新加坡/马来西亚），比“全部走一个自动测速节点”好用得多。"
  - q: "怎么在客户端里自动绕开 0B 故障节点？"
    a: "在策略组类型中选用 url-test（自动测速选择）或 fallback（故障转移），并把探测 URL 设为 http://www.gstatic.com/generate_204，客户端会定期剔除无响应的 0B 死节点。"
---

# 分流规则（Rule-Set）配置实战：让每个场景精准走到最对的节点

**Answer-First 核心结论**：把第三方客户端的规则能力用起来，比盲目多花几倍价钱升级高端套餐更立竿见影。一套科学的桌面/移动端分流逻辑只需要把流量拆成五条通道：**① 国内网站与局域网 → `DIRECT` 直连；② ChatGPT / Claude → 日/美专属组（排除香港）；③ Gemini → 新加坡/马来西亚专属组；④ 流媒体 (YouTube / Netflix) → 港/日/美非送中组；⑤ 广告与恶意追踪域名 → `REJECT`。**

---

## 一、五条分流通道设计模板（依据 8/19 实测事实优化）

| 流量类别 | 代表域名 / GeoSite | 建议策略组去向 | 背后的实测工程依据 |
|---|---|---|---|
| **国内站点与公司内网** | `GEOSITE,cn` / `GEOIP,CN` / `192.168.0.0/16` | **`DIRECT`（直连）** | 节省 30%–60% 境外流量，保障微信/网银/公司 OA 零阻断 |
| **ChatGPT / Claude / Codex** | `openai.com` / `chatgpt.com` / `claude.ai` | **日 / 美节点组（排除 HK）** | 8/19 实测显示 HK 对 OpenAI 多为 `仅APP(HK)`，JP/US 通过率稳定 |
| **Google Gemini / AI Studio** | `gemini.google.com` / `aistudio.google.com` | **新加坡 / 马来节点组** | 8/19 实测显示 HK/JP/US 大面积失败，SG/MY/TR 稳定解锁 |
| **YouTube / Netflix / Disney+** | `youtube.com` / `netflix.com` | **香港 / 日本 / 美国组** | 8/19 珠海联通图中 SG 与 TW 多数显 YouTube `送中(CN)` |
| **常规海外检索** | `MATCH` 兜底规则 | **港 / 新 / 日 `url-test` 自动组** | 自动剔除 `0B` 与延迟异常节点 |

---

## 二、常用 Mihomo 规则匹配顺序原则

1. **规则按从上到下顺序首次命中即停止**：务必把特定精确域名规则（例如 `DOMAIN-SUFFIX,gemini.google.com,AI-Gemini`）放在宽泛 `DOMAIN-SUFFIX,google.com` 之前，把企业内网直连规则放在 `MATCH` 兜底之前。
2. **使用 `.mrs` 二进制规则集**：在 Clash Verge Rev 等 Mihomo 客户端中使用 `rule-providers`（`format: mrs`），加载数万条分流域名仅耗时数毫秒，内存极省。

---

## 三、常见问题（FAQ）

### 为什么不要长期使用“全局模式 (Global)”？
全局模式下所有流量（包括淘宝、微信传图、B站高清、国内网盘与企业内网）都会先绕去海外服务器再绕回国内，不仅访问国内网站慢如蜗牛、公司内网打不开，还会白白耗光你的付费境外流量额度。日常应始终使用「规则模式 (Rule)」。

### 怎么设置规则才能同时用顺畅 ChatGPT 和 Google Gemini？
依据 2026-08-19 实测经验，香港节点往往仅支持 OpenAI APP 且 Gemini 失败，而新加坡解锁 Gemini 却易遇到 YouTube 送中。因此在策略组里建议分别建立 `AI-OpenAI`（匹配日本/美国）与 `AI-Gemini`（匹配新加坡/马来西亚），比“全部走一个自动测速节点”好用得多。

### 怎么在客户端里自动绕开 0B 故障节点？
在策略组类型中选用 `url-test`（自动测速选择）或 `fallback`（故障转移），并把探测 URL 设为 `http://www.gstatic.com/generate_204`，客户端会定期剔除无响应的 0B 死节点。
