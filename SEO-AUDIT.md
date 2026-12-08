# 机场融 JichangR｜SEO / GEO / AEO 审计报告 (SEO-AUDIT.md)

**审计日期**：2026-12-08  
**目标域名**：`https://jichangr.blog`  
**当前索引状态**：`SITE_CONFIG.indexable = false`（开发阶段，`robots` 元标签输出 `noindex,nofollow`，`robots.txt` 输出 `Disallow: /`；正式上线版配置预备于 `deployment/apache/robots.production.txt`）

---

## 一、技术 SEO 验收实况
- **静态页面总数**：207 个 HTML 文件（其中 206 个公开规范页面收录入 `sitemap.xml`，`404.html` 不入 sitemap）。
- **Title / Meta Description / Canonical**：经 `scripts/audit-seo.mjs` 遍历全部 207 个生成页面，全部具备唯一 `<title>`、唯一 `<meta name="description">` 及唯一 `https://jichangr.blog/...` Canonical URL，0 重复、0 缺失。
- **结构化数据 (JSON-LD)**：
  - 首页注入 `Organization` + `WebSite`；
  - 正文页注入 `TechArticle`（含 `datePublished` / `dateModified` / `inLanguage: zh-CN`），存在面包屑时附 `BreadcrumbList`，存在显式可见 FAQ 时附 `FAQPage`。
  - 严格禁用虚构 `AggregateRating` 或虚假评价数量（已通过脚本断言验证）。
- **根级 SEO 与检索产物**：`sitemap.xml`（206 URLs）、`rss.xml`（20 条核心内容）、`robots.txt`、`404.html`、`/sitemap/` HTML 地图、`/pagefind/pagefind.js`（`zh-cn` 索引 **206 页 / 43,510 词 / 1 个栏目过滤维度**），以及 `docs/public/og/` 下的 33 张品牌专属 OG 分享 SVG 卡全部就绪。
- **内部链接与孤立页**：经 `scripts/audit-links.mjs` 检查全部 207 个 HTML 文件，0 死链、0 缺失图片（含 24 张只读实测原图与 6 个原创 SVG）、0 孤立页。
- **私有文件隔离**：`DATA-AUDIT.md`、`SITE-DNA.md`、`reference/`、`research/`、`data/` 原始结构文件均未泄露至 `docs/.vitepress/dist/`。

## 二、关键词研究与 GEO / AEO 建设
- **关键词研究**：`research/keyword-research.csv` 收录 **197 组**具有独立检索价值的中文关键词及长尾词（覆盖核心词、商业词、多设备/兼容性词、33 家品牌词、24 款客户端词、协议/线路/排错词）；由于离线环境未接入付费搜索量 API，所有搜索量与 KD 统一标为 `N/A (offline_research)`，绝无编造。
- **GEO 问答库**：`research/geo-question-bank.json` 收录 **40 条**自然语言问题并映射至唯一目标 URL 与 Answer-First 核心结论，避免批量生成重复问答页。
- **防内耗边界**：严格划分商业推广序（`/recommend/`、`/offers/`）、客观价格排序（`/pricing/ranking/`）、品牌深度评测（`/research/<slug>/`）与多维兼容性查询（`/compatibility/`），详看 `research/keyword-cannibalization-report.md`。
