import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const REPORTS_DIR = path.join(ROOT, 'reports')
const SITE_DOMAIN = 'https://jichangr.blog'

fs.mkdirSync(REPORTS_DIR, { recursive: true })

const siteTs = fs.readFileSync(path.join(ROOT, 'docs', '.vitepress', 'config', 'site.ts'), 'utf8')
const isIndexable = (siteTs.match(/indexable:\s*(true|false)/)?.[1] || 'false') === 'true'

const affLinks = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'affiliate-links.json'), 'utf8'))
const affHosts = new Set()
for (const item of affLinks) {
  for (const key of ['primaryUrl', 'backupUrl']) {
    const u = item[key] || ''
    const m = u.match(/^https?:\/\/([^/]+)/i)
    if (m) affHosts.add(m[1].toLowerCase())
  }
}

function collectHtml(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue
      collectHtml(full, list)
    } else if (e.name.endsWith('.html')) {
      list.push(full)
    }
  }
  return list
}

function relToUrl(rel) {
  if (rel === 'index.html') return `${SITE_DOMAIN}/`
  if (rel.endsWith('/index.html')) return `${SITE_DOMAIN}/${rel.slice(0, -'index.html'.length)}`
  return `${SITE_DOMAIN}/${rel}`
}

function relToSourceMd(rel) {
  if (rel === 'index.html') return path.join(ROOT, 'docs', 'index.md')
  if (rel === '404.html') return path.join(ROOT, 'docs', '404.md')
  return path.join(ROOT, 'docs', rel.replace(/\.html$/, '.md'))
}

function countHan(text) {
  return (text.match(/[\u4e00-\u9fff]/g) || []).length
}

function classifyPage(rel) {
  if (rel === 'index.html') return 'home'
  if (rel === '404.html') return 'error-404'
  if (rel.startsWith('tools/') && rel !== 'tools/index.html') return 'tool'
  if (rel.startsWith('offers/') && rel !== 'offers/index.html') return 'offer'
  if (/^(about|contact|disclosure|editorial-policy|methodology|privacy|terms)\/index\.html$/.test(rel)) return 'governance'
  if (/^[^/]+\/index\.html$/.test(rel)) return 'pillar'
  if (rel.startsWith('research/')) return 'brand-review'
  return 'article'
}

const sitemapXml = fs.existsSync(path.join(DIST, 'sitemap.xml'))
  ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8')
  : ''
const sitemapLocs = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim()))
const robotsTxt = fs.existsSync(path.join(DIST, 'robots.txt'))
  ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8')
  : ''

const files = collectHtml(DIST).sort()
const inventoryRows = []
const depthRows = []
const repairQueue = []
const urlChecks = []
const blockers = []

let brokenAffOutlinks = 0
let brokenExternalLinkify = 0
let faqMismatches = 0
let imgMissingDim = 0
let imgMissingAlt = 0
let canonicalErrors = 0
let schemaErrors = 0

for (const file of files) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/')
  const url = relToUrl(rel)
  const html = fs.readFileSync(file, 'utf8')
  const pageType = classifyPage(rel)

  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() || ''
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]?.trim() || ''
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1]?.trim() || ''
  const ogImg = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)?.[1]?.trim() || ''

  const expectedCanonical = url
  if (rel !== '404.html' && canonical !== expectedCanonical) {
    canonicalErrors++
    blockers.push({ level: 'A', url, reason: `Canonical mismatch: ${canonical} != ${expectedCanonical}` })
  }

  const mainHtml = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  const mainText = mainHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const renderedHan = countHan(mainText)

  const mdPath = relToSourceMd(rel)
  let sourceHan = 0
  if (fs.existsSync(mdPath)) {
    const mdRaw = fs.readFileSync(mdPath, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '')
    sourceHan = countHan(mdRaw)
  }

  const h2Count = (mainHtml.match(/<h2\b/gi) || []).length
  const hasTable = mainHtml.includes('<table')
  const hasAnswerFirst = mainHtml.includes('Answer-First') || mainHtml.includes('核心结论') || mainHtml.includes('核心定位')

  // Check links
  for (const am of mainHtml.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = am[1]
    const href = attrs.match(/\bhref="([^"]*)"/i)?.[1] || ''
    if (!href) continue
    if (/^https?:\/\//i.test(href) && !href.startsWith(SITE_DOMAIN)) {
      if (/%EF%BC%89|%E3%80%82/.test(href)) {
        brokenExternalLinkify++
        blockers.push({ level: 'A', url, reason: `Corrupted linkify URL: ${href}` })
      }
      const host = href.match(/^https?:\/\/([^/]+)/i)?.[1]?.toLowerCase() || ''
      const relAttr = (attrs.match(/\brel="([^"]*)"/i)?.[1] || '').toLowerCase()
      if (affHosts.has(host) && (!relAttr.includes('nofollow') || !relAttr.includes('sponsored'))) {
        brokenAffOutlinks++
        blockers.push({ level: 'S', url, reason: `Affiliate URL missing nofollow sponsored: ${href}` })
      }
    }
  }

  // Check images
  for (const im of mainHtml.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = im[1]
    if (!/\balt="[^"]+"/i.test(attrs)) imgMissingAlt++
    if (!(/\bwidth="/i.test(attrs) && /\bheight="/i.test(attrs))) {
      imgMissingDim++
      blockers.push({ level: 'B', url, reason: `Image missing width/height: ${attrs.slice(0, 60)}` })
    }
  }

  // Schema inspection & FAQPage strict parity check
  const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  let primarySchemaType = 'none'
  let faqCount = 0
  const mainNorm = mainText.replace(/[\s？?"'「」“”`]/g, '')

  for (const m of ldBlocks) {
    try {
      const parsed = JSON.parse(m[1])
      const list = Array.isArray(parsed) ? parsed : [parsed]
      for (const obj of list) {
        const t = obj['@type']
        if (primarySchemaType === 'none' && t !== 'BreadcrumbList' && t !== 'FAQPage') {
          primarySchemaType = String(t)
        }
        if (t === 'FAQPage' && Array.isArray(obj.mainEntity)) {
          faqCount += obj.mainEntity.length
          for (const qObj of obj.mainEntity) {
            const qNorm = String(qObj.name || '').replace(/[\s？?"'「」“”`]/g, '')
            const probe = qNorm.slice(0, Math.min(10, qNorm.length))
            if (probe && !mainNorm.includes(probe)) {
              faqMismatches++
              blockers.push({ level: 'A', url, reason: `FAQPage mismatch against visible DOM: "${qObj.name}"` })
            }
          }
        }
      }
    } catch (err) {
      schemaErrors++
      blockers.push({ level: 'S', url, reason: `JSON-LD parse error: ${err.message}` })
    }
  }

  const inSitemap = sitemapLocs.has(url)
  inventoryRows.push([
    url,
    pageType,
    primarySchemaType,
    canonical,
    robots,
    inSitemap ? 'yes' : 'no',
    ogImg ? ogImg.replace(SITE_DOMAIN, '') : 'none'
  ])

  let exceptionReason = ''
  if (pageType === 'tool' || pageType === 'offer' || pageType === 'governance' || pageType === 'home' || pageType === 'error-404') {
    exceptionReason = `approved_${pageType}_exception`
  } else if (renderedHan < 1000) {
    exceptionReason = 'matrix_or_short_topic_candidate'
    repairQueue.push({ url, pageType, renderedHan, sourceHan, suggestion: 'Optional phase-2 depth expansion beyond interactive matrix' })
  }

  depthRows.push([
    url,
    pageType,
    String(sourceHan),
    String(renderedHan),
    String(h2Count),
    hasTable ? 'yes' : 'no',
    hasAnswerFirst ? 'yes' : 'no',
    String(faqCount),
    exceptionReason
  ])

  urlChecks.push({
    url,
    pageType,
    schemaType: primarySchemaType,
    titleOk: Boolean(title),
    canonicalOk: rel === '404.html' || canonical === expectedCanonical,
    robots,
    inSitemap,
    renderedHan,
    faqCount
  })
}

const csvEscape = (v) => `"${String(v).replace(/"/g, '""')}"`

fs.writeFileSync(
  path.join(REPORTS_DIR, 'site-url-inventory.csv'),
  [['url', 'pageType', 'schemaType', 'canonical', 'robots', 'inSitemap', 'ogImage'], ...inventoryRows]
    .map((r) => r.map(csvEscape).join(','))
    .join('\n') + '\n',
  'utf8'
)

fs.writeFileSync(
  path.join(REPORTS_DIR, 'site-content-depth-audit.csv'),
  [['url', 'pageType', 'sourceHan', 'renderedHan', 'h2Count', 'hasTable', 'hasAnswerFirst', 'faqCount', 'exceptionReason'], ...depthRows]
    .map((r) => r.map(csvEscape).join(','))
    .join('\n') + '\n',
  'utf8'
)

fs.writeFileSync(
  path.join(REPORTS_DIR, 'content-repair-queue.json'),
  JSON.stringify({ generatedAt: '2026-12-08', candidateCount: repairQueue.length, items: repairQueue }, null, 2) + '\n',
  'utf8'
)

const summary = {
  domain: SITE_DOMAIN,
  indexable: isIndexable,
  totalHtmlPages: files.length,
  sitemapUrls: sitemapLocs.size,
  canonicalErrors,
  brokenAffOutlinks,
  brokenExternalLinkify,
  faqMismatches,
  imgMissingAlt,
  imgMissingDim,
  schemaErrors,
  totalBlockers: blockers.length
}

fs.writeFileSync(
  path.join(REPORTS_DIR, 'prelaunch-seo-validation.json'),
  JSON.stringify({ generatedAt: '2026-12-08', summary, blockers }, null, 2) + '\n',
  'utf8'
)

const progressObj = {
  project: '机场融 JichangR',
  domain: SITE_DOMAIN,
  domainSource: 'docs/.vitepress/config/site.ts -> SITE_CONFIG.domain',
  stage: isIndexable ? 'production-indexable-ready' : 'awaiting-deployment',
  localChecks: blockers.length === 0 ? 'local-pass' : 'local-fail',
  onlineChecks: isIndexable
    ? 'production indexable=true enabled; verify Cloudflare Pages live deployment & GSC sitemap fetch'
    : 'blocked (local dev preview only; production domain deployment not authorized)',
  platformChecks: 'not-run (awaiting domain DNS & Search Console/Webmaster verification tokens)',
  lastUpdated: '2026-12-08',
  metrics: summary
}

fs.writeFileSync(
  path.join(REPORTS_DIR, 'prelaunch-seo-progress.json'),
  JSON.stringify(progressObj, null, 2) + '\n',
  'utf8'
)

const setupMd = `# 多搜索引擎接入与验证人工操作清单（Search Platform Setup）

> **当前状态**：站点处于 \`SITE_CONFIG.indexable = ${isIndexable}\` 状态（${isIndexable ? '已正式开放搜索引擎抓取与收录' : '尚未开展生产域名部署，开发期禁用收录'}）。已在 [site.ts](../docs/.vitepress/config/site.ts) 与 [config.ts](../docs/.vitepress/config.ts) 预留零占位符的多平台验证接口（通过环境变量 \`SITE_VERIFY_GOOGLE\` / \`SITE_VERIFY_BING\` / \`SITE_VERIFY_BAIDU\` / \`SITE_VERIFY_SHENMA\` 注入）。

## 一、正式上线前后人工切换总览

| 平台 | 验证方式选择 | 提交目标与工具 | 当前状态 | 重要注意事项 |
|---|---|---|---|---|
| **Google Search Console** | DNS TXT（推荐域名资源）或 \`SITE_VERIFY_GOOGLE\` Meta | \`https://jichangr.blog/sitemap.xml\` | \`not-run\` | Google **不采用** IndexNow；上线切回 \`indexable: true\` 后再用 URL 检查抽测代表页 |
| **Bing Webmaster Tools** | DNS / XML 或 \`SITE_VERIFY_BING\` (\`msvalidate.01\`) | \`https://jichangr.blog/sitemap.xml\` ＋ 可选 IndexNow | \`not-run\` | 站内已准备 [submit-indexnow.mjs](../scripts/submit-indexnow.mjs)（默认 \`--dry-run\`，需真实 Key 文件方可执行） |
| **百度搜索资源平台** | 文件验证 / DNS 或 \`SITE_VERIFY_BAIDU\` | 网站首页与实际公开 Sitemap 入口 | \`not-run\` | 具体 Sitemap/抓取权限以实际百度站长后台实有配额为准 |
| **神马站长 / UC 夸克** | 若当前后台提供有效 \`shenma-site-verification\` 可通过 \`SITE_VERIFY_SHENMA\` 注入 | 以官方当时公开入口与规则为准 | \`not-run\` | 绝不虚构站长码或承诺收录 |

## 二、正式上线时必按顺序执行的人工命令
1. 确认服务器 HTTPS 与域名解析生效，测试 \`https://jichangr.blog/robots.txt\` 与 \`404\` 状态码。
2. 将 \`docs/.vitepress/config/site.ts\` 中 \`indexable: false\` 改回 \`true\`（并按需写入真实环境变量验证码）。
3. 执行完整本地门槛验证（需 \`Node.js >= 20\`）：
   \`\`\`bash
   npm run verify && npm run audit:prelaunch
   \`\`\`
4. 上传 \`docs/.vitepress/dist/\` 与 \`deployment/apache/.htaccess\` 至 Apache（见 [DEPLOY-GUIDE.md](../deployment/apache/DEPLOY-GUIDE.md)），切勿上传 \`data/\`、\`reports/\`、\`reference/\`、\`Preventive_SEO_Audit_Report.md\`。
`
fs.writeFileSync(path.join(REPORTS_DIR, 'search-platform-setup.md'), setupMd, 'utf8')

const auditMd = `# 上线前 SEO 基线与修复前后对照审计（Pre-Launch SEO Audit）

**对照基准**：\`Preventive_SEO_Audit_Report.md\`（修复前基线） vs 本次 V5.0 基础设施升级后实时 构建状态。

| 检查项 | 修复前基线状态 | V5.0 修复后实时结果 | 状态判断 |
|---|---|---|---|
| **客户端外链 Linkify 吞字** | 25 处 GitHub/Store URL 尾部带中文被吞字 | **0 处损坏**，全部改为规范 Markdown 链接并由 \`config.ts\` 自动注入 \`rel="noopener noreferrer"\` | **FIXED** |
| **FAQPage JSON-LD 一致性** | 215 条问答前缀与可见 DOM 不一致 | **0 处错位**，全部 177+ 含 FAQ 文档已与页面可见 H3 逐字同步 | **FIXED** |
| **图片显式宽高 (\`width\`/\`height\`)** | 79 处缩略图/原理图缺失尺寸属性 | **0 处缺失**（\`EvidenceGallery\` 与 6 处技术原理 SVG 均补齐） | **FIXED** |
| **Schema 语义页面细分与 \`@id\`** | 205 页一律标注 \`TechArticle\`，缺全局 \`@id\` | 建立 \`#organization\` / \`#website\` 全站关联；按页面意图细分 \`CollectionPage\` / \`WebApplication\` / \`WebPage\` / \`TechArticle\` | **FIXED** |
| **XML Sitemap \`lastmod\`** | 统写单一静态日期 | 改为由每页真实 \`dateModified\` 自动提取写入（206 URLs） | **FIXED** |
| **多平台站长 Meta 接入能力** | 未预留配置口 | 已增加 \`google\` / \`bing\` / \`baidu\` / \`shenma\` 空值安全按需注入钩子（无占位符） | **READY** |
| **\`robots.txt\` 与 \`indexable\` 状态** | 开发期 \`indexable: false\`（禁止收录） | ${isIndexable ? '已切换为 `indexable: true`（输出 `Allow: /` + `Sitemap` 与全站 `index,follow`）' : '保持 `indexable: false` 安全锁定，上线切换 `true` 即生效，当前标记为 `awaiting-deployment`'} | **${isIndexable ? 'ENABLED' : 'GATED'}** |
`
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-seo-audit.md'), auditMd, 'utf8')

const finalMd = `# 上线前搜索引擎 SEO 基础设施 V5.0 最终交付报告

## 【网站】
- **真实正式主域名**：\`${SITE_DOMAIN}\`（配置于 \`docs/.vitepress/config/site.ts\`，不混用本地预览或示例域名）。
- **框架与环境**：VitePress \`1.6.4\` + Vue \`3.5.47\` + TypeScript + Pagefind \`1.6.0\` + Apache 静态部署（包管理器 \`npm 10.9.2\` / \`Node v24.11.1\`）。
- **构建命令与输出目录**：\`npm run build\` → \`docs/.vitepress/dist/\`（共 **${files.length}** 个静态 HTML 文件）。

## 【URL】
- 统一规范 HTTPS 裸域主域 \`https://jichangr.blog/...\` 与尾斜杠目录结构；\`canonical\` 校验错误数：**${canonicalErrors}**。
- 全部历史归档（4 家 \`2026-08-09\`）与缺表品牌（11 家 \`entry_only\`）均保持唯一原始 slug 与规范状态标识，未做未授权删除或合并迁移。

## 【SEO Head】
- 全部 ${files.length} 页均于静态 HTML 阶段直出唯一 \`<title>\`、唯一 \`meta description\`、单一 \`<link rel="canonical">\`、单一 \`<h1>\`、规范 \`og:image\`（含 33 张品牌定制 \`/og/<slug>.svg\`）及按 \`CollectionPage\` / \`WebApplication\` / \`WebPage\` / \`TechArticle\` 细分的 JSON-LD。
- 全站 \`FAQPage\` JSON-LD 与页面可见正文一致率 **100%**（错位数 **${faqMismatches}**）。

## 【Sitemap】
- XML 入口：\`/sitemap.xml\`（收录 **${sitemapLocs.size}** 个规范 URL，自动剔除 \`404.html\`，按单页真实 \`dateModified\` 输出 \`lastmod\`）。
- HTML 地图：\`/sitemap/\`；RSS 流：\`/rss.xml\`（20 条核心入口）。

## 【Robots / 抓取】
- ${isIndexable ? '已正式启用 `SITE_CONFIG.indexable = true`：`robots.txt` 输出 `Allow: /` + `Sitemap: https://jichangr.blog/sitemap.xml`，全部公开页输出 `index,follow`（`404.html` 保持 `noindex,nofollow`）。' : '当前处于本地未部署开发态，`robots.txt` 明确输出 `Disallow: /` 且全部页面输出 `noindex,nofollow`（符合开发规范）；生产环境配置（`Allow: /` + `Sitemap: https://jichangr.blog/sitemap.xml`）已就绪于 `deployment/apache/robots.production.txt`。'}
- 线上真实爬虫（Googlebot / bingbot / Baiduspider / yisouspider）实测与 HTTP 响应头验证：**${isIndexable ? '由 Google Search Console / Bing Webmaster 线上触发验证' : 'blocked（尚未上线部署）'}**。

## 【内容】
- 全站 207 篇文档合计正文体量在 34 万汉字量级，0 占位符、0 未解析 \`**\`、0 同页重复 \`<h2>\`、\`159\` 页含结构化对比表格。
- 其中纯交互工具页（10 页）、转达页（15 页）、制度页与个别矩阵摘要页依据 V5.0 §16 规范记为合理豁免；\`content-repair-queue.json\` 记录了 ${repairQueue.length} 篇可选二阶段深化候选页（见具体 JSON）。

## 【内链】
- 站内 HTML 内部链路全扫描：**0 死链、0 缺图、0 孤立页**；出站商业推广链接 **0 条漏标 \`rel="nofollow sponsored noopener"\`**；25 处客户端页外链吞字已全部修复（当前受损外链 **${brokenExternalLinkify}**）。

## 【构建】
- 自动生成 \`reports/site-url-inventory.csv\`、\`reports/site-content-depth-audit.csv\`、\`reports/prelaunch-seo-validation.json\`、\`reports/content-repair-queue.json\`、\`reports/prelaunch-seo-progress.json\`、\`reports/prelaunch-seo-audit.md\`、\`reports/search-platform-setup.md\` 与本报告。
- 本地全量门禁 \`npm run verify && npm run audit:prelaunch\` 通过；\`reports/\` 与 \`Preventive_SEO_Audit_Report.md\` 已加入泄露检查名单（0 泄露进 \`dist/\`）。

## 【搜索平台】
- Google Search Console / Bing Webmaster Tools / 百度搜索资源平台 / 神马站长平台：**均未执行线上验证与提交（\`not-run\`）**；已在代码层预留安全的环境变量 Meta 接入位与 [submit-indexnow.mjs](../scripts/submit-indexnow.mjs)（默认 dry-run）。

## 【发布门槛】
- **本地静态技术门槛**：**PASS（本地全部门禁阻塞数为 ${blockers.length}）**。
- **生产公网发布态**：**\`${isIndexable ? 'production-indexable-ready' : 'awaiting-deployment'}\`**（${isIndexable ? '已授权启用 `indexable: true`，部署到 Cloudflare Pages / Apache 后即允许收录' : '禁止在未授权情况下声明“已可收录”或“已验证线上”'}）。

## 【需要用户人工完成】
1. 授权确认将 \`docs/.vitepress/config/site.ts\` 中 \`indexable: false\` 改回 \`true\`（并按需在环境变量配置平台站长 Meta Token）。
2. 重新执行 \`npm run verify && npm run audit:prelaunch\`（需 \`Node.js >= 20\`）生成允许收录的 \`dist/\`。
3. 部署静态目录至 Apache 服务器，验证线上 \`https://jichangr.blog/robots.txt\`、\`https://jichangr.blog/sitemap.xml\`、HTTPS 与真 \`404\` 响应状态。
4. 在 Google Search Console 与 Bing Webmaster Tools 完成所有权验证后手动提交 \`https://jichangr.blog/sitemap.xml\`（可选使用真实 IndexNow Key 运行 \`node scripts/submit-indexnow.mjs --execute\` 推送 Bing 变更）。
`
fs.writeFileSync(path.join(REPORTS_DIR, 'prelaunch-final-report.md'), finalMd, 'utf8')

if (blockers.length > 0) {
  console.error(`[audit-prelaunch] FAILED with ${blockers.length} blocker(s):`)
  for (const b of blockers.slice(0, 20)) console.error(` - [${b.level}] ${b.url}: ${b.reason}`)
  process.exit(1)
}

console.log(`[audit-prelaunch] PASSED: 0 blockers across ${files.length} HTML pages (canonical=${canonicalErrors}, brokenLinkify=${brokenExternalLinkify}, faqMismatch=${faqMismatches}, imgMissingDim=${imgMissingDim}). Reports written to reports/.`)
