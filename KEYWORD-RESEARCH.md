# 关键词研究与限制说明 (KEYWORD-RESEARCH.md)

## 研究方法与数据范围
- 本轮关键词工程（`research/keyword-research.csv` 等 10 份台账）基于 V13.0 核心业务域、33 家品牌实体、24 款第三方客户端实体、6 大操作系统、网络协议/线路知识以及中文用户真实自然语言问句构建。
- **研究限制声明**：由于本地离线构建环境未连接 Google Keyword Planner / Ahrefs / Bing Webmaster Tools 商业 API，所有台账中的搜索意图、优先级、实体归属与内耗边界均基于实际搜索行为结构化分析，**未编造任何虚假月搜索量（Search Volume）、关键词难度（KD）或预期曝光数据**（相关数值字段统一标注 `N/A (offline_research)`）。

## 核心 URL 分配与防内耗规则
- 主商业推荐词（机场推荐、梯子推荐、稳定机场）→ `/recommend/` 与 `/recommend/ranking/`
- 品牌评测词（品牌名+评测/体验/测速）→ `/research/<slug>/`
- 品牌转达与固定套餐入口 → `/offers/<slug>/`
- 跨平台与多设备核心词（多设备机场、跨平台机场）→ `/fusion/multi-device/`
- 客户端兼容词（Clash兼容、Shadowrocket兼容）→ `/compatibility/` 及对应 `/clients/<slug>/`
- 价格与周期词（年付机场、不限时机场、单位流量成本）→ `/pricing/` 及对应子页
- AI 与流媒体场景词 → `/fusion/ai-office/`、`/fusion/chatgpt/` 等独立场景页
- 自然语言问答（GEO）→ 合并写入最匹配的唯一目标页面正文与 FAQ，不批量生成孤立问答页。
