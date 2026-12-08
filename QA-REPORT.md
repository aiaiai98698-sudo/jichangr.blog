# 机场融 JichangR｜全站质量保证报告 (QA-REPORT.md)

**验证日期**：2026-12-08  
**执行环境**：macOS / Node.js v24.11.1 / VitePress 1.6.4 / Pagefind 1.6.0 (Extended) / Playwright 1.57.0 + Google Chrome

---

## 一、自动化验收总结果（`npm run verify` 退出码 `0`）

| 检查阶段 | 脚本命令 | 实测结果 | 核心覆盖范围 |
|---|---|---|---|
| **TypeScript 类型检查** | `npm run typecheck` | **PASSED** (0 errors) | 全部 `.ts` / `.vue` / `.d.ts` 与 `data/*.json` 类型校验 |
| **结构化数据审计** | `npm run audit:data` | **PASSED** | 33 品牌唯一 slug、14 家固定商业序、237 套餐/规格（含 11 entry_only 无价格反推）、24 客户端、264 兼容性 7 态校验、24 证据图片文件存在性、推广 URL/Hash 保真 |
| **生产静态构建 + SEO + 检索** | `npm run build` | **PASSED** (6.25s + 1.637s) | 生成 33 张品牌专属 OG SVG、207 HTML 页面、`sitemap.xml` (206 URLs)、`rss.xml` (20 items)、`robots.txt` (`indexable=false`)、Pagefind `zh-cn` (**206 页 / 43,510 词 / 1 个栏目过滤器**) |
| **时效性与商业链接巡检** | `npm run audit:freshness` | **PASSED** | 14 家商业转达链接与页码齐备、33 张定制 OG 卡存在、33 家 `checkedAt` 日期格式合法，并自动输出 28 条限时套餐与 11 家缺表观察清单 |
| **静态 HTML 内容审计** | `npm run audit:content` | **PASSED** | 206 个公开内容 HTML 页均严格单 `<h1>`、静态正文非空、0 占位符、0 原始 `T00:00:00.000Z`、0 未汉化 `>editorial<` 徽标、**0 未解析 `**` 粗体字符**、**0 同页重复 `<h2>` 标题**、主支柱静态 HTML 中文 ≥1,800 / 子页 ≥700、光速云旗舰页 ≥7,000 |
| **全站技术 SEO 审计** | `npm run audit:seo` | **PASSED** | 207 页 Title/Description/Canonical 唯一性、JSON-LD 可解析与无虚构评分、`noindex` 状态验证、0 私有文件泄露 |
| **内链与资源完整性** | `npm run audit:links` | **PASSED** | 207 页内部锚点、图片 `src`（含 3 张原创原理图 SVG + 24 张只读测试原图）与入站引用全扫描：0 死链、0 缺图、0 孤立页 |
| **Playwright 真实浏览器实测** | `npm run audit:browser` | **PASSED** | 动态独立端口避免撞车；`375px`/`390px`/`768px`/`1280px`/`1440px` 5 档视口无横向溢出、11 个核心路由 0 console/pageerror、悬停下拉与移动抽屉正常、9 个中文词及「品牌评测」栏目筛选器全部命中、预算与横评 URL 参数串联预填通过、`/diagrams/proxy-vs-tun.svg` 实机渲染通过、404 页面渲染正常；本地 `/` 实验室指标：`LCP=100ms`、`CLS=0` |

### 视觉与元数据修复复核
- 已于 `/support/node-timeout/`、`/network/lines/iepl-vs-iplc/` 与 `/pricing/guangsuyun/` 实机桌面视口（`1280×800`）验证：`ArticleMeta` 日期规范显示为 `2026-12-08`，状态徽标正确显示 `编辑研究 (Editorial)` / `用户提供资料 (User Supplied)`，多级 H2/H3、数据对比表、FAQ 与右侧 Sticky 目录（`本页目录`）均零横向溢出、零控制台报错。

---

## 二、待核实信息与审核状态说明（如实披露）
1. **原始截图 `reviewStatus: review-required`**：全部 24 张测试截图（含 8/11 16张、7月补档 3张、8/19 光速云 5张）均为用户提供原始实测图片（`measured`），其中可信云 8/11 截图底部年份未露全已保留复核备注；正式商业推广前需按 `README_16个机场测速实测资料_最新版.txt` 完成责任主体与原件复核确认。
2. **12 家缺完整套餐表品牌**：大佬云、速界、宇宙云、极连云、光年梯、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均缺失完整多档表格，本站未反推总价，待官网实时核实。
3. **4 家历史品牌隔离**：宇宙云、灵动云、浪网、边缘节点标为 `2026-08-09` 历史档案，未核实当前存续状态。
4. **线下离线限制**：197 组关键词的商业搜索量与 KD 标注为 `N/A (offline_research)`。
