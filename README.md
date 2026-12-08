<div align="center">

<a href="https://jichangr.blog">
  <img src="./docs/public/brand/horizontal-logo.svg" alt="机场融 JichangR" width="320" />
</a>

<h3>融合每一种连接，探索更好的网络体验。</h3>
<p>
  <strong>全场景网络服务评测 · 全平台客户端兼容性百科 · 网络线路与 AI 办公研究平台</strong><br/>
  <sub>从机场推荐到客户端兼容，从网络线路到 AI 办公 · <a href="https://jichangr.blog">https://jichangr.blog</a></sub>
</p>

<p>
  <img src="https://img.shields.io/badge/VitePress-1.6.4-176C83?style=flat-square&logo=vitepress&logoColor=white" alt="VitePress 1.6.4" />
  <img src="https://img.shields.io/badge/Vue-3.5.47-176C83?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5.47" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-183A46?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/Pagefind-1.6.0%20(zh--cn)-176C83?style=flat-square" alt="Pagefind 1.6.0 zh-cn" />
  <img src="https://img.shields.io/badge/Pages-207%20HTML%20(340k%2B%20CJK)-183A46?style=flat-square" alt="207 HTML Pages" />
  <img src="https://img.shields.io/badge/Audits-9%2F9%20Passing-2E7D32?style=flat-square" alt="Audits 9/9 Passing" />
  <img src="https://img.shields.io/badge/Indexable-true%20(Production)-2E7D32?style=flat-square" alt="Indexable true Production" />
</p>

<p>
  <a href="#项目定位与核心差异">项目定位</a> •
  <a href="#数据与内容资产规模">数据资产</a> •
  <a href="#fusion-canvas-视觉规范与原理图">视觉规范</a> •
  <a href="#仓库目录结构">目录结构</a> •
  <a href="#快速开始">快速开始</a> •
  <a href="#自动化验证与-seo-门禁">自动化验证</a> •
  <a href="#静态部署与搜索引擎配置">静态部署</a>
</p>

</div>

---

## 项目定位与核心差异

**机场融（JichangR）** 是面向中文用户的**全场景网络服务评测、跨平台客户端兼容性与网络技术知识平台**。区别于传统榜单站或纯价格比价站，本站以 **“融（Fusion）”** 为核心壁垒，构建十维实体关联图谱：

> **设备 → 操作系统 → 客户端 → 代理内核 → 传输协议 → 订阅格式 → 品牌服务 → 套餐周期 → 使用场景 → 实测证据**

### 三大独立内容与工程体系

| 体系 | 核心定位 | 覆盖范围与典型栏目 |
|---|---|---|
| **A. 教程与知识流量体系** | 承接跨平台客户端、网络内核、协议机制与长尾排错需求 | `/clients/`（6 大平台 24 款客户端）、`/network/`（IEPL/IPLC、VLESS/Hy2、Mihomo/sing-box/Xray、IP 属性）、`/support/`（TUN vs 系统代理、DNS、排错指南） |
| **B. 品牌评测与数据体系** | 单一真实 JSON 数据源驱动，严格区分事实证据层级 | `/research/`（33 家品牌研究、光速云万字旗舰评测）、`/brands/`（含 4 家 2026-08-09 历史归档隔离）、`/pricing/`（237 条套餐与历史价格）、`/lab/`（24 张原始测试与解锁截图） |
| **C. 商业推荐与消费决策体系** | 商业顺序与客观评测分离披露，工具参数跨页联动 | `/recommend/`（14 家固定商业序列与场景推荐）、`/compatibility/`（7 态兼容矩阵）、`/compare/`、`/offers/`、`/tools/`（10 款交互式决策计算器与查询器） |

---

## 数据与内容资产规模

| 资产维度 | 核实规模 | 数据来源与工程位置 |
|---|---|---|
| **静态 Markdown 内容** | **207 篇**（34 万+ 汉字体量，159 页含对比表格） | `docs/`（含光速云旗舰万字深度评测 `/research/guangsuyun/`） |
| **品牌数据库** | **33 家**原始建档品牌（含 **4 家** 2026-08-09 历史隔离品牌） | `data/brands.json` · 14 家商业序严格分离配置 |
| **套餐与历史价格** | **237 条**套餐与入门规格（11 家缺表 `entry_only` 不反推总价） | `data/plans.json`、`data/price-history.json` |
| **客户端与兼容性矩阵** | **24 款**全平台客户端 · **264 条** 7 态兼容性条目 | `data/clients.json`、`data/compatibility.json`（覆盖 Windows / macOS / Linux / iOS / Android / OpenWrt） |
| **原始视觉证据与图谱** | **24 张**只读原始测速/解锁图 · **3 张**原创 SVG 原理图 · **33 张**品牌 OG 卡片 | `docs/public/evidence/`、`docs/public/diagrams/`、`docs/public/og/` |
| **交互式决策工具** | **10 款** Vue 3 组件工具（支持 `?gb=`、`?os=&client=`、`?brands=` URL 联动） | `docs/.vitepress/theme/components/tools/` |
| **站内中文全文检索** | **Pagefind 1.6.0 (`zh-cn`)** · **206 页索引** + 原生 `栏目` 分面过滤 | `scripts/run-pagefind.mjs`、`PagefindSearchModal.vue` |
| **技术 SEO 与结构化数据** | **206 条**规范 `sitemap.xml`（单页真实 `lastmod`）、`rss.xml`、按需细分 Schema | `docs/.vitepress/config.ts`、`scripts/build-seo-assets.mjs` |

> **证据分级纪律**：站点严格区分 `measured`（归档原始实测截图）、`user_supplied`（用户提供历史资料）、`vendor_reported`（服务商公开信息）、`historical`（2026-08-09 历史归档）与 `unknown / not_tested`，未核实字段绝不补零或臆测。详见 [DATA-AUDIT.md](./DATA-AUDIT.md) 与 [COMPATIBILITY-METHODOLOGY.md](./COMPATIBILITY-METHODOLOGY.md)。

---

## Fusion Canvas 视觉规范与原理图

本站采用原创 **Fusion Canvas（融合科技画布）** 设计系统——以云瓷白为底、冰川青为品牌骨架、珊瑚橙作交互点缀，搭配深海墨数据观测图表区（详细规范见 [SITE-DNA.md](./SITE-DNA.md)）。

| Token | Hex | 角色说明 |
|---|---|---|
| `--fc-bg` | `#FAFCFD` | 云瓷白主画布背景 |
| `--fc-surface` | `#FFFFFF` | 内容卡片与文章阅读区背景 |
| `--fc-brand` | `#176C83` | 冰川青主品牌色、链接与核心功能识别 |
| `--fc-accent` | `#EB8D6E` | 珊瑚橙编辑重点、交互反馈与高亮提示 |
| `--fc-ink` | `#183A46` | 深海墨主文字与层级标题 |
| `--fc-mist` | `#EAF4F6` | 浅冰雾模块底色与辅助标签 |
| `--fc-observatory` | `#152831` | Fusion Network Observatory 专业图表深海墨底色 |

<details>
<summary>点击展开预览：3 张原创 Fusion Canvas 技术原理 SVG 图解（点击可查看原图）</summary>

<br/>

| 系统代理 vs TUN 虚拟网卡 | FakeIP DNS 解析链路 | OpenWrt 旁路由 / 双端分流 |
| :---: | :---: | :---: |
| <img src="./docs/public/diagrams/proxy-vs-tun.svg" alt="系统代理与 TUN 模式工作原理图" width="280" /> | <img src="./docs/public/diagrams/fakeip-dns-flow.svg" alt="FakeIP 与 RealIP DNS 分流链路图" width="280" /> | <img src="./docs/public/diagrams/openwrt-double-vpn.svg" alt="OpenWrt 旁路由网关协同原理图" width="280" /> |

</details>

---

## 仓库目录结构

```text
jichangr.blog/
├── docs/                                # VitePress 站点源码（构建产物不入库）
│   ├── .vitepress/
│   │   ├── config.ts                    # 站点主配置、HTML Head/JSON-LD 注入与 Markdown 外链安全规则
│   │   ├── config/site.ts               # 核心站点配置（域名、导航结构、indexable 安全阀、站点验证码接口）
│   │   └── theme/                       # Fusion Canvas 自定义 Vue 3 主题、21 个业务组件 + 10 个决策工具
│   ├── public/
│   │   ├── _headers                     # Cloudflare Pages 安全响应头与静态缓存规则
│   │   ├── brand/                       # 原创 SVG 品牌标识体系（logo、mark、favicon、og-default）
│   │   ├── diagrams/                    # 3 张原创技术原理 SVG 图表
│   │   ├── evidence/                    # 24 张按日期批次归档的只读原始测试/解锁图片
│   │   └── og/                          # 自动生成的 33 张 1200×630 品牌专属 OG 分享卡
│   ├── recommend/ · research/ · fusion/ # 推荐、评测与融合场景专题内容（共 207 篇 Markdown）
│   ├── clients/ · pricing/ · network/   # 客户端百科、套餐价格数据库、网络技术知识库
│   ├── compatibility/ · compare/ · tools/ # 7 态兼容矩阵、横向对比、10 款交互决策工具
│   └── offers/ · lab/ · support/ · ...  # 商业转达页、证据实验室、诊断指南与 9 篇治理制度页
├── data/                                # 全站单一真实 JSON 数据底座（16 份结构化数据，不发布至 dist/）
├── scripts/                             # OG 生成、SEO 资产、Pagefind 索引、全链路审计与 IndexNow 脚本
├── deployment/apache/                   # Apache VirtualHost、.htaccess、生产 robots.txt 与上线指南
├── reports/                             # 自动化基线审计、URL 盘点、内容深度与上线路标报告
├── research/                            # 关键词研究、搜索意图映射、GEO 问题库与内链图谱（内部工程）
├── reference/                           # 原始资料注册表与冲突审计台账（内部工程）
├── DATA-AUDIT.md · SITE-DNA.md          # 数据审计台账与视觉设计规范
├── QA-REPORT.md · SEO-AUDIT.md          # 全站 QA 验收报告与技术 SEO 审计
└── HANDOFF.md · Preventive_SEO_Audit_Report.md # 运维交接手册与预防性 SEO 基线报告
```

---

## 快速开始

### 环境要求
- **Node.js**：`>= 20.0.0`（项目已在 `Node v24.11.1` / `npm 10.9.2` 下完成全量验证）
- **浏览器测试依赖**（可选，运行 `audit:browser` 时需要）：Playwright 1.57.0 与本机 Chrome/Chromium

### 本地开发与构建

```bash
# 1. 克隆仓库
git clone https://github.com/aiaiai98698-sudo/jichangr.blog.git
cd jichangr.blog

# 2. 安装依赖
npm install

# 3. 启动本地热更新开发服务
npm run dev

# 4. 执行生产静态构建（生成 33 张 OG 卡 -> VitePress SSG -> Sitemap/RSS/Robots -> Pagefind 中文索引）
npm run build

# 5. 启动本地生产产物预览 (http://127.0.0.1:4173)
npm run preview
```

---

## 自动化验证与 SEO 门禁

本项目通过 `npm run verify` 串联完整的静态类型、数据契约、构建产物、内容合规、技术 SEO、内链完整性、Playwright 真实浏览器端到端巡检以及上线前预防性 SEO 检查：

```bash
# 一键运行全部 9 个验证阶段
npm run verify
```

| 阶段脚本 | 核心校验内容 | 最新基线状态 |
|---|---|---|
| `npm run typecheck` | `vue-tsc --noEmit` 全量 Vue 3 / TypeScript / JSON 类型检查 | `PASSED` (0 errors) |
| `npm run audit:data` | 33 品牌、14 商业序列、237 套餐、`entry_only` 不反推校验、264 兼容性 7 态、推广 URL/Hash 保真 | `PASSED` |
| `npm run build` | 33 张品牌 OG SVG + 207 页 SSG 构建 + `sitemap.xml` (206 URLs) + `rss.xml` (20 条) + Pagefind `zh-cn` | `PASSED` |
| `npm run audit:freshness` | 14 家商业页、33 张 OG 卡、`checkedAt` 时效及限时/缺表观察清单检查 | `PASSED` |
| `npm run audit:content` | 单 `<h1>`、非空正文、0 占位符、0 原始 ISO 时间/英文徽标、0 未解析 `**`、0 重复 `<h2>` | `PASSED` |
| `npm run audit:seo` | 207 页 Title / Description / Canonical 唯一性、JSON-LD 合法性、0 内部文件泄露进 `dist/` | `PASSED` |
| `npm run audit:links` | 全站内部锚点、图片路径、入站引用扫描（0 死链、0 缺图、0 孤立页） | `PASSED` |
| `npm run audit:browser` | 动态端口 Playwright 多视口（`375px`–`1440px`）溢出、中文搜索+栏目筛选、URL 联动、SVG 渲染、0 报错、`CLS = 0` | `PASSED` |
| `npm run audit:prelaunch` | Canonical、外链 Linkify、`FAQPage` JSON-LD 逐字一致、图片显式宽高、Schema 报错全面核查 | `PASSED` (`0 blockers`) |
| `npm run indexnow:dryrun` | Bing IndexNow 安全推送预演脚本（默认 `--dry-run`，需真实 Key 文件方可执行推送） | `DRY-RUN` |

详细检查清单与上线前核查记录见 [reports/prelaunch-final-report.md](./reports/prelaunch-final-report.md) 与 [reports/prelaunch-seo-validation.json](./reports/prelaunch-seo-validation.json)。

---

## 静态部署与搜索引擎配置

> [!NOTE]
> **生产收录开关已启用 (`SITE_CONFIG.indexable = true`)**：  
> 当前 [docs/.vitepress/config/site.ts](./docs/.vitepress/config/site.ts) 中的 `SITE_CONFIG.indexable` 为 `true`，构建产物会生成 `robots.txt`（`Allow: /` + `Sitemap: https://jichangr.blog/sitemap.xml`）与全站公开页 `index,follow`（`404.html` 保持 `noindex,nofollow`）。

本项目支持 **Cloudflare Pages** 与 **Apache** 两种静态托管方式：

- **Cloudflare Pages**（推荐）：直接连接本仓库，构建命令填写 `npm run build`，输出目录填写 `docs/.vitepress/dist`，环境变量设置 `NODE_VERSION=22`；[docs/public/_headers](./docs/public/_headers) 会自动生效为响应头与缓存策略。
- **Apache 静态部署**：参照 [deployment/apache/DEPLOY-GUIDE.md](./deployment/apache/DEPLOY-GUIDE.md) 仅部署 `docs/.vitepress/dist/` 与 `deployment/apache/.htaccess`（参照 `deployment/apache/jichangr.blog.conf` 配置 VirtualHost）；**严禁将 `data/`、`reference/`、`research/`、`reports/` 等源码及内部台账上传至 Web 根目录**。
- **站长平台验证（可选环境变量）**：可通过 `SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA` 注入验证码（零占位符设计，未设置时不输出对应 Meta），详见 [reports/search-platform-setup.md](./reports/search-platform-setup.md)。

---

## 编辑透明声明与联络方式

- **商业推广披露**：本站部分品牌页面与转达入口（`/offers/`）包含商业推广链接，通过相关链接注册可能为机场融带来佣金支持，但商业合作顺序与客观价格数据、跨平台兼容性 7 态标注及原始测试截图记录完全分离披露（详见 `/disclosure/`）。
- **编辑部联络**：Telegram [@XXFF555333](https://t.me/XXFF555333)（仅受理本站数据纠错、兼容勘误与站点事务联络，非任何被评测服务商的官方客服渠道）。
