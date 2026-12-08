# Apache 静态部署与正式上线操作指南

> **当前状态**：项目处于开发阶段（`SITE_CONFIG.indexable = false`），尚未正式上线部署或提交搜索引擎。以下操作仅在获得服务器、DNS 及用户正式授权后执行。

## 一、正式上线切换清单
1. 修改 `docs/.vitepress/config/site.ts` 中 `indexable: false` 为 `true`。
2. 重新执行完整构建与验收（需 `Node.js >= 20.0.0`）：
   ```bash
   npm run build
   ```
   构建脚本将自动生成允许收录的 `robots.txt` 与全部规范 `sitemap.xml` / `rss.xml`。
3. 核对 `docs/.vitepress/dist/` 中仅包含公开静态页面、`/pagefind/`、`/evidence/`、`/brand/` 及 SEO 产物，**切勿上传** `data/` 源码、`reference/`、`research/`、`DATA-AUDIT.md` 等内部文件。

## 二、Apache 上传、备份与回滚
1. 上传 `docs/.vitepress/dist/` 全部内容及 `deployment/apache/.htaccess` 至服务器新版本目录（如 `/var/www/jichangr.blog/releases/v1/`）。
2. 使用原子软链接切换当前版本：
   ```bash
   ln -sfn /var/www/jichangr.blog/releases/v1 /var/www/jichangr.blog/dist
   apache2ctl configtest && systemctl reload apache2
   ```
3. 如需回滚，将软链接指回上一版本目录并 `systemctl reload apache2`。

## 三、Google Search Console 与 Bing Webmaster Tools
1. 完成 DNS TXT 或 HTML 文件所有权验证。
2. 在 GSC 与 Bing Webmaster Tools 分别提交 `https://jichangr.blog/sitemap.xml`。
3. **关于 IndexNow**：IndexNow 协议适用于 Bing 等支持该协议的搜索引擎主动推送；**Google 目前不采用 IndexNow**，请勿将其误称为 Google 收录提交工具。
