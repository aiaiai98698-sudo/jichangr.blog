# 机场融 JichangR｜工程交付与运维交接手册 (HANDOFF.md)

## 一、运行环境要求（必读）
本工程要求 `Node.js >= 20.0.0`（本地验证基线为 `v24.11.1` / `npm 10.9.2`）。若 Node 安装于自定义目录，请在执行工程命令前确保已加入 `PATH` 并进入仓库根目录：

```bash
node -v && npm -v
```

## 二、常用开发、预览与全链路验证命令
```bash
npm run dev            # 启动 VitePress 本地热更新开发服务
npm run build:og       # 生成 33 家品牌专属 Open Graph SVG 分享卡片
npm run build          # 生成 OG 卡 + VitePress 构建 + sitemap/rss/robots + Pagefind 中文索引
npm run preview        # 启动生产静态产物本地预览 (http://127.0.0.1:4173)
npm run typecheck      # 运行 vue-tsc --noEmit 类型检查
npm run audit:freshness# 校验 14 家推广页、33 张 OG 卡及待核查/限时条目清单
npm run verify         # 一键串行执行全套类型、数据、构建、时效、内容、SEO、链接与动态端口浏览器验收
```

## 三、正式上线部署前操作（当前未授权，仅完成本地准备）
1. 本项目当前保持 `indexable: false`（`docs/.vitepress/config/site.ts`），尚未向外部服务器上传或向 Google / Bing 提交任何索引。
2. 获得用户正式部署授权后：
   - 将 `docs/.vitepress/config/site.ts` 中的 `indexable` 改为 `true`；
   - 运行 `npm run verify` 重新生成生产级 `robots.txt`（`Allow: /` + `Sitemap`）与全部 `<meta name="robots" content="index,follow">`；
   - 参照 `deployment/apache/DEPLOY-GUIDE.md` 将 `docs/.vitepress/dist/` 与 `deployment/apache/.htaccess` 部署至 Apache 服务器并配置 HTTPS 证书。

## 四、关键目录索引
- `docs/`：207 篇 Markdown 内容、主题组件（`docs/.vitepress/theme/`）与静态资源（`docs/public/brand/`、`docs/public/evidence/`）
- `data/`：全站单一真实数据源（16 个 JSON 文件）
- `reference/` & `research/`：数据审计台账与关键词/GEO/实体台账（不发布至 `dist/`）
- `scripts/`：SEO 生成、Pagefind 索引与 5 个自动化审计脚本
- `deployment/apache/`：VirtualHost、`.htaccess`、生产 `robots.txt` 与部署手册
