---
title: Firefly评测：套餐价格、客户端兼容性与数据核查档案
description: Firefly客观品牌评测与资料审计：多入口链接留存与 2026-08-09 历史多周期套餐隔离样本。完整梳理套餐记录、第三方订阅支持状态、冲突备注与证据覆盖情况。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
checkedAt: 2026-12-08
dataStatus: user_supplied
breadcrumbs:
  - label: 品牌研究
    href: /research/
  - label: Firefly
    href: /research/firefly/
faqs:
  - q: "1. Firefly 最值得重点关注的参数长板和短板分别是什么？"
    a: "Firefly 在原始档案中的看点集中于 IPLC专线、原生IP节点 路线定位、VLESS 协议覆盖以及对应梯度的价格布局；短板/待核查之处在于实际本地晚高峰丢包、逐节点流媒体/AI 实时状态（{'supported': ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'], 'conditional': ['Gemini'], 'dataStatus': 'user_supplied'}）以及需要以结账当期折扣和设备限制条款为准。"
  - q: "2. Firefly 究竟能不能直接放进 Clash Verge Rev、Shadowrocket 或家用软路由里用？"
    a: "不能。该品牌当前明确不支持通用第三方订阅链接接入（unsupported），必须使用其官方自研专属软件登录，软路由及高度定制分流规则用户请留意绕开。"
  - q: "3. 买完 Firefly 发现客户端报错连不上或速度不理想怎么办？"
    a: "切勿慌张误判跑路：首先核实电脑系统时间自动同步、客户端是否停留在老旧版本不支持最新协议（如 VLESS/Hy2/AnyTLS），并按节点超时根因排查顺序切换同区备选节点测试。"
---

# Firefly评测：多入口链接留存与 2026-08-09 历史多周期套餐隔离样本

<AffiliateCta slug="firefly" label="Firefly资料核对与访问入口" />
## 1. Answer-First 核心结论

**Firefly（萤火虫）以 IPLC、VLESS、专属客户端为详细资料定位。年付96元、60GB/月，折合8元/月；Lite月付25元/150GB，另有多档流量与一次性套餐。2026-08-09历史记录另列多个计费周期，均保留但不视为当前在售。推广入口保留两个版本。**

* **研究切入点**：多入口链接留存与 2026-08-09 历史多周期套餐隔离样本。
* **核心数据状态**：现行资料档案 · 完整套餐表：已收录 · 原始实测截图：0 张。

---

## 2. 品牌基础档案与参数审计

| 字段 | 资料记载 | 审计状态 |
|---|---|---|
| **品牌名称** | Firefly（原始档案 #15） | `user_supplied` |
| **开业时间资料** | 待核实 | `user_supplied` |
| **线路特征** | IPLC专线 · 原生IP节点 | `vendor_reported` |
| **协议资料/实测** | VLESS | `user_supplied` |
| **设备限制** | 不限客户端及设备数量（品牌资料） | `vendor_reported` |
| **流量倍率** | 待核实 | `vendor_reported` |
| **优惠码记录** | `firefly`（8折（年付版不适用）） | `user_supplied` |

---

## 3. 套餐结构与冲突台账

1）存在 A（`2n7VURre`）与 B（`jTp9wSgZ`）两个推广码，公开使用入口 A 并留存入口 B；2）正文 6 档为当前资料，另有 20 条季/半年/年/两年/三年付属于 2026-08-09 历史记录，不作当前在售；3）明确不提供第三方订阅。

<BrandPlanTable slug="firefly" />

---

## 4. 客户端与跨平台兼容性分析

仅通过专属客户端登录即用（VLESS + IPLC），无法接入第三方软件。

* 若品牌支持第三方订阅且采用 VLESS/Hysteria 2，桌面端建议搭配 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [v2rayN](/clients/v2rayn/)，移动端建议搭配 [Shadowrocket](/clients/shadowrocket/) 或 [FlClash](/clients/flclash/)；
* 若属于纯专属客户端模式，则无法直接导入第三方工具或 OpenWrt 软路由，购买前需核实官网提供的客户端覆盖清单。前往[融合兼容性中心](/compatibility/)查看完整矩阵。

---

## 5. 实测截图与历史文字测速证据

当前资料包**未收录 Firefly 的原始节点测速或流媒体解锁截图**（0 张实测原图），因此不参与任何实测速度对比。
### 2026-10-19 历史文字测速记录（`user_supplied`，非晚高峰）

<ObservatorySpeedChart defaultSlug="firefly" :allowSwitch="false" />

---

## 6. 适合人群与购买前核对事项

* **适合与不适合人群**：习惯专属客户端操作、关注 IPLC 与原生 IP 描述的苹果/安卓/电脑常见系统用户。
* **待核实事项**：当前官网实时可访问性、退款条款细则、并发 IP 风控阈值以及未在 2026-08 批次中涵盖的 AI/流媒体实测状态。

---

### 6.1 完整套餐价格算术与周期策略拆解
- **月付主力梯度（共 4 档）** ：门槛从 **Firefly Lite（¥25/月 · 150GB）** 延伸至最高 **Firefly Nova（¥150/月 · 1000GB）** ；建议首次试用固定从最小单月档切入，验证本地三网夜间流畅度。
- **年付轻量入口（共 1 档）** ：最低年费为 **Firefly 年付版（¥96/年 · 60GB，折合约 ¥8.0/月）** ；注意查验该档是否排除了新人优惠码折扣。
- **一次性不限时池（共 1 档）** ：起步为 **Firefly 不限时（实付 ¥100 · 总量 100GB）** ；按全站规律，不限时单 GB 价格远高于月付，更适合作为双机场容灾防断流冷备，且部分标有 `limited_time` 限量状态。

---

## 7. 客户端实操兼容性与生态协同深度点评

* **路线与协议组合底座**：路线记录为 `IPLC专线、原生IP节点`，协议支持覆盖 `VLESS`，设备策略资料标注为 `不限客户端及设备数量（品牌资料）`，资料优惠码线索为 `firefly`（8折（年付版不适用））。
* **客户端兼容性实战判断**：**严正生态提示**：Firefly 在全站兼容库明确归类为 **不支持第三方通用订阅（`unsupported`，纯自研专属客户端模式）** 。这意味着购买后你只能运行其官方发布的专属端登录连接，**无法导入 Clash Verge Rev、Shadowrocket、Stash 或 OpenWrt 软路由**；如果你极其依赖规则自定义或多机场整合热切换，需谨慎斟酌再入手（可比对[专属客户端 vs Clash 阵营横评](/compare/proprietary-vs-clash-brands/)）。
* **AI 与流媒体合规声明 boundary**：{'supported': ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'], 'conditional': ['Gemini'], 'dataStatus': 'user_supplied'}（如需精准筛选各家流媒体与 AI 工具在文档中的真实支持情况，可配合使用 [AI 与流媒体状态检索器](/tools/ai-streaming-lookup/)）。

---

## 8. 实测证据审视边界与购前三步排查规范

* **证据链客观评估**：本品牌**暂缺 2026-07 / 2026-08 原始测速截图档案（0 张原图）** ，当前仅依据用户提供的 2026-10-19 非晚高峰文字表做基础参考。对于缺乏可视化原图佐证的品牌，更应严格执行“最低月付试错”原则。
* **消费者购前必查清单（保护现金安全）** ：
  1. **首选最小月付验证期**：即使看中长周期折扣，第一单依然务必购买最短的月付（或确认官网最低实际周期），亲手验证你所在城市的电信/移动/联通夜间 21:00–23:00 网页秒开率与视频缓冲稳定性；
  2. **核对退款门槛与不打折条目**：消费前浏览[退款与长期锁仓风险指南](/support/refund-risks/)与[全站优惠码排除规则](/pricing/coupons/)，防备百元特价小包不支持优惠码或不支持按日退费；
  3. **多备一套应急小包与防失联地址**：注册后第一时间保存品牌官网发布页书签，如主力消费强度较大，推荐额外搭配一份[百元不限时冷备方案](/recommend/backup/)形成双机场抗风险网。

---

## 9. 常见问题（FAQ）

### 1. Firefly 最值得重点关注的参数长板和短板分别是什么？
Firefly 在原始档案中的看点集中于 `IPLC专线、原生IP节点` 路线定位、VLESS 协议覆盖以及对应梯度的价格布局；短板/待核查之处在于实际本地晚高峰丢包、逐节点流媒体/AI 实时状态（{'supported': ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'], 'conditional': ['Gemini'], 'dataStatus': 'user_supplied'}）以及需要以结账当期折扣和设备限制条款为准。

### 2. Firefly 究竟能不能直接放进 Clash Verge Rev、Shadowrocket 或家用软路由里用？
不能。该品牌当前明确不支持通用第三方订阅链接接入（unsupported），必须使用其官方自研专属软件登录，软路由及高度定制分流规则用户请留意绕开。

### 3. 买完 Firefly 发现客户端报错连不上或速度不理想怎么办？
切勿慌张误判跑路：首先核实电脑系统时间自动同步、客户端是否停留在老旧版本不支持最新协议（如 VLESS/Hy2/AnyTLS），并按[节点超时根因排查](/support/node-timeout/)顺序切换同区备选节点测试。

<AffiliateCta slug="firefly" label="前往 Firefly 入口核实实时套餐" />
