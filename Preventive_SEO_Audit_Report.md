# 机场融 JichangR（`https://jichangr.blog`）高级预防性 SEO 与 GEO 全站审计报告

**审计日期**：2026-12-08  
**审计对象**：`docs/.vitepress/dist/`（全量 **207** 份已构建静态 HTML 页面、`sitemap.xml`、`robots.txt`、`rss.xml`、`pagefind/`）  
**审计原则**：仅基于爬虫视角、HTML DOM、结构化数据、外链属性与静态正文的客观采样证据；未发现缺陷项如实标注 `PASS`，不使用主观定性词汇，技术特征仅以“高度雷同”“模板指纹”等工程术语描述。

---

## 1. 核心健康评分表（0–100 分，基于本轮修复前基线）

| 审计维度 | 权重占比 | 基线得分 | 核心诊断说明 |
| :--- | :--- | :--- | :--- |
| **索引与抓取机制** | **25%** | **84 / 100** | `PASS`：Canonical 207/207 全页指向规范 HTTPS 自身地址（0 错漏）；0 死链、0 空 `<a>`、0 Soft 404；全站 SSR 直出正文。扣分点：`indexable: false` 开发拦截状态下 207 页含 `noindex,nofollow` 且 `robots.txt` 为 `Disallow: /`，同时 `sitemap.xml`（206 URLs）仍统写固定 `lastmod=2026-12-08`。 |
| **站群风控与合规** | **25%** | **88 / 100** | `PASS`：全部商业推广链接 100% 携带 `rel="nofollow sponsored noopener"`（0 遗漏）；0 第三方统计/广告脚本混用（GA4 / 百度统计 / AdSense = 0）；0 内网 IP 或本机绝对路径泄露。扣分点：`clients/*/index.md` 中共有 25 处 GitHub/App Store 外链因正文纯文本括号粘连触发 `markdown-it` linkify 解析吞字（尾部追加 `%EF%BC%89%E3%80%82...`）且缺少 `noopener`。 |
| **内容深度与 GEO** | **20%** | **74 / 100** | `PASS`：全站 0 占位符（TODO/TBD）、159/207 页含机器友好对比 `<table>`、153/207 页首段提供 Answer-First 核心结论、0 `<details>` 隐藏折叠。扣分点：149 页正文静态汉字 `< 2000`（其中 39 页 `< 1000`，集中于工具、兼容子页与部分融合场景）；检出 5 组同批页面出现高度雷同的 H2 模板指纹。 |
| **E-E-A-T 与信任** | **15%** | **92 / 100** | `PASS`：0 虚构 `AggregateRating` 或捏造评价数；价格/实测均附日期与样本局限（`measured` / `vendor_reported` / `user_supplied` / `historical`）；具备独立 `/about/`、`/methodology/`、`/disclosure/`、`/editorial-policy/`、`/pricing/history/` 治理页面。扣分点：79 处 `<img>` 缺少显式 `width`/`height` 属性。 |
| **Schema 与 SERP** | **15%** | **68 / 100** | `PASS`：207 页全部具备唯一 `<title>`、`description`、`canonical` 与有效 `og:image`（0 缺图），JSON-LD 语法 100% 合法。主要缺陷：多达 **215** 条 `FAQPage` JSON-LD 问题文本与可见正文 H3 问答表述未做到逐字一致；全站 205 个非首页几乎一律标注 `TechArticle`，未对栏目汇总（`CollectionPage`）与交互工具（`WebApplication`）做语义区分。 |
| **加权综合总分** | **100%** | **82.2 / 100** | 商业合规、外链安全、Canonical 与防泄露底座扎实；核心待治项集中于 **FAQ Schema 与正文同步**、**客户端页外链吞字修复**、**Schema 页面类型细分** 与 **图片尺寸/H2 模板差异化**。 |

---

## 2. 漏洞与降权风险清单

### 🚨 P0（致命红线 — 本站检查结果：`0` 项触发，仅保持上线开关门禁）
* **外链连坐（`nofollow sponsored` 检查）**：`PASS` — 全站商业推广域名跳转链接全部带有 `rel="nofollow sponsored noopener"`（0 漏标）。
* **跨站追踪代码暴露**：`PASS` — 源码及产物中未发现共用 GA4 / 百度统计 / AdSense 代码。
* **Canonical 劫持 / 多域重复**：`PASS` — 全部 207 页均指向 `https://jichangr.blog/...` 自身规范路径（0 偏差）。
* **上线前状态门禁提醒（Block Gate）**：当前 [site.ts](./docs/.vitepress/config/site.ts) 中 `indexable: false`（输出 `noindex,nofollow` 与 `Disallow: /`）。此项属故意设置的开发阶段安全阀，**正式发布至生产环境前未切换为 `true` 将阻断全站自然收录**。

---

### ⚠️ P1（高危隐患 — 需立即在上线基础设施阶段修复）

1. **`FAQPage` JSON-LD 与页面可见问答文本存在 215 处不一致（Hidden/Mismatched Schema 风险）**
   * **证据位置**：`/about/`、`/brands/guangsuyun/`、`/brands/`、`/changelog/` 及多个栏目/品牌页（共检出 215 条 `FAQPage.mainEntity[].name` 的规范化前缀与页面可见 `<main>` 文本不完全匹配——例如 `about/index.html` JSON-LD 为 `机场融是一家纯客观零广告的非盈利开源站点...` 而页面可见 H3 写作 `2. “机场融”与一般机场榜单站到底差在哪里？`；`/clients/clash-verge-rev/` 与部分扩写页亦存在前后问答措辞微差）。
   * **影响算法机制**：Google 富媒体结构化数据准则明确禁止声明与用户可见 DOM 不一致的 FAQ Schema（易触发“结构化数据误导/Hidden Schema”警告乃至取消全站富媒体展现资格）。
   * **修复建议**：以可见正文 H3 问答为唯一事实源，编写自动同步脚本将全部存在 `FAQPage` 的 `frontmatter.faqs` 逐字对齐页面可见 Q&A，并加入构建后校验确保不一致数为 `0`。

2. **25 处客户端页面出站外链因 Markdown Linkify 吞并中文标点导致 URL 失效**
   * **证据位置**：`/clients/clash-verge-rev/`、`/clients/clash-meta-android/`、`/clients/clash-mi/`、`/clients/clash-nyanpasu/`、`/clients/flclash/` 等 24 个客户端详情页的 FAQ #1 答案段落（例如 `<a href="https://github.com/clash-verge-rev/clash-verge-rev%EF%BC%89%E3%80%82%E5%88%87%E5%8B%BF%E9%80%9A%E8%BF%87...">`），因中文句号/括号紧接裸 URL 致使 `markdown-it` 的 `linkify` 将整句中文编码进 `href`，同时部分普通外链仅带 `noreferrer` 缺少 `noopener`。
   * **影响算法机制**：爬虫沿 `<a href>` 抓取时将收到大量 GitHub `404` 死链信号，降低外链权威度（Outlink Quality）及用户点击体验。
   * **修复建议**：将所有 `clients/*/index.md` 中的裸 URL 改为明确的 Markdown 链接 `[官方发布页](https://...)` 或以空格/反引号隔离，并全站统一外链 `rel="noopener noreferrer"`。

3. **开发期 `sitemap.xml` 使用统一静态 `lastmod` 且与 `noindex` 共存**
   * **证据位置**：[build-seo-assets.mjs](./scripts/build-seo-assets.mjs) 第 65 行统一赋值 `const today = '2026-12-08'` 写入所有 206 个 `<url><lastmod>`；且当 `indexable: false` 时仍输出 206 URL。
   * **影响算法机制**：全站统一时间戳在后续增量更新时会被搜索引擎降权为“无意义的伪造更新信号”；未正式开放索引前应明确标注站点处于 `awaiting-deployment` 状态。
   * **修复建议**：改由各页面实际 HTML `dateModified`（Meta/JSON-LD）提取真实页面更新时间写入 `lastmod`。

---

### 🟡 P2（优化机会 — 在基础设施与后续内容升级中规划解决）

1. **5 组高度雷同的 H2 骨架模板指纹（潜在 Template Footprint 提示）**
   * **证据位置**：
     * `/research/` 下 22 家非重点归档品牌页共享相同的首组 H2 序列（`1. Answer-First 核心结论` / `2. 品牌基础档案与参数审计` / `3. 套餐结构与冲突台账`）；
     * `/clients/` 下 10 款桌面客户端、7 款 iOS 客户端、4 款 OpenWrt 插件各自复用相同编号体例（`一、核心技术规格档案总表` / `二、维护状态深入评估` / `三、...安装与部署`）；
     * 4 家历史归档品牌页（`yuzhouyun` / `lingdongyun` / `langwang` / `edgenova`）结构高度对称。
   * **影响算法机制**：在大量程序化生成页面场景下，高度重合的 DOM 与 H2 序列可能削弱爬虫对单页差异化信息增量的识别。
   * **修复建议**：各页正文虽已按独立数据填充且无占位符，后续深度扩写时可将 H2 标题进一步结合品牌特征、特有协议和关键风险具体化（例如《微风网络 7 月 VLESS 截图与 7 元历史勘误》、《NekoBox Google Play 风险排查》）。

2. **非文章类型页面滥用 `TechArticle` Schema（205/207 页）**
   * **证据位置**：`docs/.vitepress/config.ts` 第 96 行对所有非首页一律输出 `@type: TechArticle`，导致 `/tools/budget-calculator/`、`/recommend/`、`/about/`、`/privacy/` 均被标记为技术文章。
   * **修复建议**：按页面真实语义细分为 `CollectionPage`（各级栏目总览）、`WebApplication`（10 款交互计算器）、`WebPage`（关于/隐私/条款/披露治理页）与 `TechArticle`（深度指南与品牌评测），并补充统一的 `Organization` / `WebSite` `@id`。

3. **79 处 `<img>` 缺少显式 `width` / `height` 属性**
   * **证据位置**：`/evidence/...`（24 张截图缩略图，来自 `EvidenceGallery.vue` 第 69 行）以及 6 处 `/diagrams/*.svg` 内嵌图未声明原生宽高，存在轻微布局偏移潜在诱因与核心网页指标规范扣分。
   * **修复建议**：为 `EvidenceGallery.vue` 缩略图与 Markdown 技术原理 SVG 图补齐明确的 `width` 与 `height` 属性。

4. **部分功能/兼容子页正文汉字偏少（39 页 `< 1000` 汉字）且缺站长平台校验钩子**
   * **证据位置**：主要集中于 `compatibility/*` 矩阵页（以交互查询器为主）、部分 `fusion/*` 场景页（如 `compatibility/protocols-cores/` 正文约 800–900 字）；此外项目尚未在 `site.ts` / `config.ts` 预留 Google Search Console、Bing、百度与神马站长验证 Meta 占位接口。
   * **修复建议**：在 `site.ts` 增加零硬编码占位符的可选平台验证接口；对纯工具/矩阵页在审计台账中明确标注“工具/矩阵类豁免理由”，对核心场景/融合专题在后续阶段分批补齐差异化实操深度。

---

## 3. 终极改造行动 SOP（按 ROI 排序 Top 5）

| 优先级 | 行动名称 | 目标产出与影响 |
|---:|---|---|
| **1** | **全量同步 `FAQPage` JSON-LD 与可见 Q&A** | 彻底清除 215 处 Schema 与可见 DOM 错位，消除 Hidden Schema 降权触发点，保护搜索问答展示资格。 |
| **2** | **修复 24 处客户端文档 `linkify` 吞字外链并补齐 `noopener`** | 修复 25 条错误拼装出站 URL，让爬虫和用户 100% 精准跳转至 GitHub / App Store 正版仓库。 |
| **3** | **精细化 Schema 页面类型与 `@id` 统一图谱 + `lastmod` 真实化** | 将首页 `Organization`/`WebSite` `@id` 贯穿全站，拆分 `CollectionPage`/`WebApplication`/`WebPage`/`TechArticle`，提取每页真实修改时间输出 Sitemap。 |
| **4** | **补全全站 `<img>` 显式宽高与多平台站长 Meta 接入能力** | 消除 79 处图片尺寸属性缺失，完成 Google/Bing/百度/神马及可选 Bing IndexNow 脚本就绪。 |
| **5** | **部署前执行 V5.0 全量基础设施审计并输出 `reports/` 台账** | 建立机器可读资产清单（`site-url-inventory.csv`、`site-content-depth-audit.csv`、`prelaunch-seo-validation.json`）与上线切换清单，确保正式发布切换 `indexable: true` 时零阻塞上线。 |
