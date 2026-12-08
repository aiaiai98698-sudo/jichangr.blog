# 机场融 JichangR｜工程架构说明书 (ARCHITECTURE.md)

## 技术栈
- **静态站点生成**：VitePress 1.6.4 + Vue 3.5 + TypeScript
- **全站数据层**：`data/*.json`（单一事实来源，所有组件与 Markdown 统一通过 `docs/.vitepress/theme/utils/data.ts` 读取）
- **全文检索**：Pagefind 1.6.0（构建后对 `docs/.vitepress/dist/` 生成中文分词索引）
- **SEO / GEO / AEO**：`transformHead` 动态注入 Canonical / Open Graph / robots / JSON-LD；构建脚本自动生成 `sitemap.xml`、`rss.xml`、`robots.txt`
- **目标托管**：Apache 静态部署（配置位于 `deployment/apache/`）

## 路由体系
- `/` — 融合科技首页（20大模块画布）
- `/recommend/` — 机场推荐支柱及 16 个二级专题
- `/research/` — 品牌研究总览及 33 家独立品牌深度评测
- `/fusion/` — 融合场景中心（多设备、AI 办公、流媒体等 19 个二级场景）
- `/compatibility/` — 融合兼容性中心（交互矩阵 + 六大平台专题 + 光速云兼容专题）
- `/clients/` — 客户端百科总览 + 6 大 OS 指南 + 24 款客户端档案
- `/pricing/` — 套餐价格数据库、排行榜、计费周期、优惠码、历史价格、光速云套餐
- `/network/` — 网络知识中心（线路、协议、内核、IP、指标、DNS、安全）
- `/support/` — 新手指南与故障诊断中心
- `/brands/` — 33 家机场品牌数据库交互索引
- `/compare/` — 品牌横向比较中心与专题对比
- `/lab/` — Fusion Network Observatory 证据实验室（24张原图归档 + 原理图 + 图表）
- `/tools/` — 10 个消费决策交互工具中心
- `/offers/` — 机场转达中心及 14 家商业品牌独立转达页
- `/intel/` — 风险与运营情报档案
- `/methodology/` `/about/` `/editorial-policy/` `/disclosure/` `/privacy/` `/terms/` `/contact/` `/changelog/` `/sitemap/` — 可信度与站点基础页
