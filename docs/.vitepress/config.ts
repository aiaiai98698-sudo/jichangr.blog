import { defineConfig } from 'vitepress'
import { SITE_CONFIG } from './config/site'

function formatSchemaDate(val: unknown): string {
  if (val instanceof Date && !Number.isNaN(val.getTime())) return val.toISOString().slice(0, 10)
  const s = String(val ?? '').trim()
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/)
  return m ? m[1] : s
}

function normalizePathToUrl(relativePath: string): string {
  let p = relativePath.replace(/\\/g, '/')
  if (p === 'index.md') return `${SITE_CONFIG.domain}/`
  if (p.endsWith('/index.md')) {
    return `${SITE_CONFIG.domain}/${p.slice(0, -'index.md'.length)}`
  }
  if (p.endsWith('.md')) {
    return `${SITE_CONFIG.domain}/${p.slice(0, -3)}/`
  }
  return `${SITE_CONFIG.domain}/${p}`
}

export default defineConfig({
  lang: 'zh-CN',
  title: `${SITE_CONFIG.brandCn} ${SITE_CONFIG.brandEn}`,
  description: SITE_CONFIG.description,
  appearance: false,
  lastUpdated: false,
  cleanUrls: false,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#176C83' }],
    ['meta', { property: 'og:site_name', content: `${SITE_CONFIG.brandCn} ${SITE_CONFIG.brandEn}` }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],

  transformHead({ pageData, siteData }) {
    const head: Array<[string, Record<string, string>] | [string, Record<string, string>, string]> = []
    const canonical = normalizePathToUrl(pageData.relativePath)
    const isNotFound = pageData.relativePath === '404.md' || pageData.frontmatter?.is404 === true
    const pageIndexable =
      SITE_CONFIG.indexable && pageData.frontmatter?.indexable !== false && !isNotFound

    head.push(['link', { rel: 'canonical', href: canonical }])
    head.push([
      'meta',
      { name: 'robots', content: pageIndexable ? 'index,follow' : 'noindex,nofollow' }
    ])

    // Multi-platform verification hooks (emitted strictly when real tokens are configured)
    const envObj = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env || {}
    const verifyTokens = {
      google: SITE_CONFIG.siteVerification.google || envObj.SITE_VERIFY_GOOGLE || '',
      bing: SITE_CONFIG.siteVerification.bing || envObj.SITE_VERIFY_BING || '',
      baidu: SITE_CONFIG.siteVerification.baidu || envObj.SITE_VERIFY_BAIDU || '',
      shenma: SITE_CONFIG.siteVerification.shenma || envObj.SITE_VERIFY_SHENMA || ''
    }
    if (verifyTokens.google) {
      head.push(['meta', { name: 'google-site-verification', content: verifyTokens.google }])
    }
    if (verifyTokens.bing) {
      head.push(['meta', { name: 'msvalidate.01', content: verifyTokens.bing }])
    }
    if (verifyTokens.baidu) {
      head.push(['meta', { name: 'baidu-site-verification', content: verifyTokens.baidu }])
    }
    if (verifyTokens.shenma) {
      head.push(['meta', { name: 'shenma-site-verification', content: verifyTokens.shenma }])
    }

    const fullTitle =
      pageData.frontmatter?.seoTitle ||
      (pageData.title ? `${pageData.title}｜${SITE_CONFIG.titleSuffix}` : siteData.title)
    const desc =
      pageData.frontmatter?.description || pageData.description || SITE_CONFIG.description

    head.push(['meta', { property: 'og:title', content: fullTitle }])
    head.push(['meta', { property: 'og:description', content: desc }])
    head.push(['meta', { property: 'og:url', content: canonical }])
    head.push([
      'meta',
      {
        property: 'og:type',
        content: pageData.relativePath === 'index.md' ? 'website' : 'article'
      }
    ])
    const relUnix = pageData.relativePath.replace(/\\/g, '/')
    const brandMatch = relUnix.match(/^(?:research|offers)\/([^/]+)\/index\.md$/)
    const ogImg = brandMatch
      ? `${SITE_CONFIG.domain}/og/${brandMatch[1]}.svg`
      : `${SITE_CONFIG.domain}/brand/og-default.svg`
    head.push(['meta', { property: 'og:image', content: ogImg }])

    // Structured data strictly matching visible page metadata and semantic page type
    const orgRef = {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.domain}/#organization`,
      name: `${SITE_CONFIG.brandCn} ${SITE_CONFIG.brandEn}`,
      url: SITE_CONFIG.domain
    }

    if (pageData.relativePath === 'index.md') {
      const orgLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.domain}/#organization`,
        name: `${SITE_CONFIG.brandCn} ${SITE_CONFIG.brandEn}`,
        url: SITE_CONFIG.domain,
        logo: `${SITE_CONFIG.domain}/brand/logo.svg`,
        sameAs: [SITE_CONFIG.telegramUrl]
      }
      const webLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.domain}/#website`,
        name: `${SITE_CONFIG.brandCn} ${SITE_CONFIG.brandEn}`,
        url: SITE_CONFIG.domain,
        description: SITE_CONFIG.description,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` }
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify([orgLd, webLd])])
    } else if (!isNotFound) {
      const govPages = new Set([
        'about/index.md',
        'contact/index.md',
        'disclosure/index.md',
        'editorial-policy/index.md',
        'methodology/index.md',
        'privacy/index.md',
        'terms/index.md'
      ])
      const collectionPages = new Set([
        'recommend/index.md',
        'research/index.md',
        'fusion/index.md',
        'compatibility/index.md',
        'clients/index.md',
        'pricing/index.md',
        'network/index.md',
        'support/index.md',
        'lab/index.md',
        'compare/index.md',
        'brands/index.md',
        'offers/index.md',
        'tools/index.md',
        'sitemap/index.md',
        'intel/index.md',
        'changelog/index.md'
      ])
      const isToolPage = /^tools\/[^/]+\/index\.md$/.test(relUnix)
      const inferredSchemaType = pageData.frontmatter?.schemaType
        ? pageData.frontmatter.schemaType
        : isToolPage
          ? 'WebApplication'
          : collectionPages.has(relUnix)
            ? 'CollectionPage'
            : govPages.has(relUnix)
              ? 'WebPage'
              : 'TechArticle'

      const entityLd: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': inferredSchemaType,
        '@id': `${canonical}#webpage`,
        name: pageData.title || fullTitle,
        description: desc,
        url: canonical,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        publisher: orgRef
      }
      if (inferredSchemaType === 'TechArticle') {
        entityLd.headline = pageData.title || fullTitle
        entityLd.author = {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.domain}/#organization`,
          name: SITE_CONFIG.defaultEditor
        }
      } else if (inferredSchemaType === 'WebApplication') {
        entityLd.applicationCategory = 'UtilitiesApplication'
        entityLd.operatingSystem = 'Web'
      }
      if (pageData.frontmatter?.publishedAt) {
        entityLd.datePublished = formatSchemaDate(pageData.frontmatter.publishedAt)
      }
      if (pageData.frontmatter?.updatedAt) {
        entityLd.dateModified = formatSchemaDate(pageData.frontmatter.updatedAt)
      }

      const graph: unknown[] = [entityLd]

      // Optional BreadcrumbList from frontmatter
      if (Array.isArray(pageData.frontmatter?.breadcrumbs)) {
        const items = pageData.frontmatter.breadcrumbs.map(
          (b: { label: string; href: string }, idx: number) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.label,
            item: b.href.startsWith('http') ? b.href : `${SITE_CONFIG.domain}${b.href}`
          })
        )
        graph.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items
        })
      }

      // Optional FAQPage strictly when visible FAQ items are declared in frontmatter and rendered on page
      if (Array.isArray(pageData.frontmatter?.faqs) && pageData.frontmatter.faqs.length > 0) {
        graph.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: pageData.frontmatter.faqs.map((f: { q: string; a: string }) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a
            }
          }))
        })
      }

      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(graph)])
    }

    return head
  },

  themeConfig: {
    logo: '/brand/mark.svg',
    siteTitle: '机场融 JichangR',
    outline: {
      level: [2, 3],
      label: '本页目录'
    }
  },

  markdown: {
    headers: {
      level: [2, 3]
    },
    config(md) {
      const defaultRender =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const href = token.attrGet('href') || ''
        if (/^https?:\/\//i.test(href) && !href.startsWith(SITE_CONFIG.domain)) {
          if (!token.attrGet('target')) token.attrSet('target', '_blank')
          const curRel = (token.attrGet('rel') || '').split(/\s+/).filter(Boolean)
          for (const req of ['noopener', 'noreferrer']) {
            if (!curRel.includes(req)) curRel.push(req)
          }
          token.attrSet('rel', curRel.join(' '))
        }
        return defaultRender(tokens, idx, options, env, self)
      }
    }
  },

  vite: {
    resolve: {
      alias: {
        '@data': decodeURIComponent(new URL('../../data', import.meta.url).pathname)
      }
    }
  }
})
