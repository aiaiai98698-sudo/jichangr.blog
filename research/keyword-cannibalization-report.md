# 关键词内耗审查报告 (keyword-cannibalization-report.md)

## 审查日期：2026-12-08

## 潜在内耗组与边界划分
1. **「机场推荐」vs「机场排行」vs「机场价格排行榜」**
   - `/recommend/`：主攻综合推荐指南、选型方法与场景分流。
   - `/recommend/ranking/`：主攻商业编辑推荐序列（14家固定顺序）与分维度客观榜单索引。
   - `/pricing/ranking/`：严格按实付价格、折合月价与单位流量成本进行排序（排除历史与缺表品牌）。
2. **「品牌评测 /research/<slug>/」vs「品牌转达 /offers/<slug>/」vs「品牌套餐 /pricing/guangsuyun/」**
   - `/research/<slug>/`：深度客观研究、优缺点、证据截图、限制与对比。
   - `/offers/<slug>/`：商业直达入口、代表性固定套餐与透明披露（聚焦转化）。
   - `/pricing/guangsuyun/`：专注 7 档价格拆解、折扣算术与历史/一次性对比。
3. **「多设备机场 /fusion/multi-device/」vs「客户端兼容性 /compatibility/」**
   - `/fusion/multi-device/`：侧重场景需求（同时在线、流量预算、跨端体验）。
   - `/compatibility/`：侧重软件与协议矩阵查询（客户端 × 内核 × 订阅格式 × 品牌）。
4. **33 家独立评测去重机制**
   - 每篇品牌评测独立切入不同核心议题（如光速云跨平台与三网实测、飞猫云专属客户端门槛、快狸一次性订阅限制、5.6元档趋同风险），禁止“替换品牌名”的模板化内耗页面。
