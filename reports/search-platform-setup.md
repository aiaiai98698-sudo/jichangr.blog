# 多搜索引擎接入与验证人工操作清单（Search Platform Setup）

> **当前状态**：站点处于本地验证完成状态（`SITE_CONFIG.indexable = false`），尚未开展生产域名部署，**所有外部提交均未执行**。已在 [site.ts](../docs/.vitepress/config/site.ts) 与 [config.ts](../docs/.vitepress/config.ts) 预留零占位符的多平台验证接口（通过环境变量 `SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA` 注入）。

## 一、正式上线前后人工切换总览

| 平台 | 验证方式选择 | 提交目标与工具 | 当前状态 | 重要注意事项 |
|---|---|---|---|---|
| **Google Search Console** | DNS TXT（推荐域名资源）或 `SITE_VERIFY_GOOGLE` Meta | `https://jichangr.blog/sitemap.xml` | `not-run` | Google **不采用** IndexNow；上线切回 `indexable: true` 后再用 URL 检查抽测代表页 |
| **Bing Webmaster Tools** | DNS / XML 或 `SITE_VERIFY_BING` (`msvalidate.01`) | `https://jichangr.blog/sitemap.xml` ＋ 可选 IndexNow | `not-run` | 站内已准备 [submit-indexnow.mjs](../scripts/submit-indexnow.mjs)（默认 `--dry-run`，需真实 Key 文件方可执行） |
| **百度搜索资源平台** | 文件验证 / DNS 或 `SITE_VERIFY_BAIDU` | 网站首页与实际公开 Sitemap 入口 | `not-run` | 具体 Sitemap/抓取权限以实际百度站长后台实有配额为准 |
| **神马站长 / UC 夸克** | 若当前后台提供有效 `shenma-site-verification` 可通过 `SITE_VERIFY_SHENMA` 注入 | 以官方当时公开入口与规则为准 | `not-run` | 绝不虚构站长码或承诺收录 |

## 二、正式上线时必按顺序执行的人工命令
1. 确认服务器 HTTPS 与域名解析生效，测试 `https://jichangr.blog/robots.txt` 与 `404` 状态码。
2. 将 `docs/.vitepress/config/site.ts` 中 `indexable: false` 改回 `true`（并按需写入真实环境变量验证码）。
3. 执行完整本地门槛验证（需 `Node.js >= 20`）：
   ```bash
   npm run verify && npm run audit:prelaunch
   ```
4. 上传 `docs/.vitepress/dist/` 与 `deployment/apache/.htaccess` 至 Apache（见 [DEPLOY-GUIDE.md](../deployment/apache/DEPLOY-GUIDE.md)），切勿上传 `data/`、`reports/`、`reference/`、`Preventive_SEO_Audit_Report.md`。
