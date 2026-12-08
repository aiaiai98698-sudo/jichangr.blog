import { spawn } from 'node:child_process'
import net from 'node:net'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = process.cwd()
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer()
    srv.unref()
    srv.on('error', reject)
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address()
      const port = typeof addr === 'object' && addr ? addr.port : 4179
      srv.close(() => resolve(port))
    })
  })
}

function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now()
  return new Promise((resolve, reject) => {
    const check = async () => {
      try {
        const res = await fetch(url)
        if (res.ok) return resolve()
      } catch {}
      if (Date.now() - start > timeoutMs) {
        return reject(new Error(`Preview server timeout at ${url}`))
      }
      setTimeout(check, 300)
    }
    check()
  })
}

async function run() {
  const PREVIEW_PORT = await getFreePort()
  const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}`
  const vpBin = path.join(ROOT, 'node_modules', '.bin', 'vitepress')
  let stderrBuf = ''
  const server = spawn(vpBin, ['preview', 'docs', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT)], {
    stdio: ['ignore', 'ignore', 'pipe'],
    detached: false
  })
  server.stderr?.on('data', (d) => {
    stderrBuf += d.toString()
  })
  server.on('exit', (code) => {
    if (code && code !== 0 && stderrBuf.trim()) {
      console.error(`[audit-browser] Preview server exited (${code}): ${stderrBuf.trim()}`)
    }
  })

  try {
    await waitForServer(BASE_URL)
    const browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true
    })

    const errors = []
    const consoleErrors = []
    const pageErrors = []

    const keyRoutes = [
      '/',
      '/recommend/',
      '/research/guangsuyun/',
      '/fusion/multi-device/',
      '/compatibility/',
      '/clients/clash-verge-rev/',
      '/pricing/ranking/',
      '/compare/',
      '/lab/',
      '/tools/budget-calculator/',
      '/offers/guangsuyun/'
    ]

    const viewports = [
      { name: '375px', width: 375, height: 812 },
      { name: '390px', width: 390, height: 844 },
      { name: '768px', width: 768, height: 1024 },
      { name: '1280px', width: 1280, height: 800 },
      { name: '1440px', width: 1440, height: 900 }
    ]

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    // 1. Check all viewports on core routes for overflow & rendering
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height })
      const routesForVp = vp.width <= 390 || vp.width === 1440 ? keyRoutes : ['/', '/compatibility/', '/tools/budget-calculator/']
      for (const route of routesForVp) {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' })
        const metrics = await page.evaluate(() => {
          const docEl = document.documentElement
          const overflow = docEl.scrollWidth > window.innerWidth + 2
          const h1 = document.querySelector('h1')?.textContent?.trim() || ''
          return { overflow, scrollWidth: docEl.scrollWidth, innerWidth: window.innerWidth, h1 }
        })
        if (metrics.overflow) {
          errors.push(`Horizontal overflow at ${vp.name} on ${route}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`)
        }
        if (!metrics.h1) {
          errors.push(`Empty H1 at ${vp.name} on ${route}`)
        }
      }
    }

    // 2. Test desktop dropdown hover & mobile drawer menu
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    await page.hover('.fc-nav-item:first-child')
    const dropdownVisible = await page.locator('.fc-nav-item:first-child .fc-nav-dropdown').isVisible()
    if (!dropdownVisible) errors.push('Desktop navigation dropdown did not reveal on hover')

    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    await page.click('.fc-burger-btn')
    const drawerVisible = await page.locator('.fc-mobile-drawer').isVisible()
    if (!drawerVisible) errors.push('Mobile navigation drawer did not open')
    await page.click('.fc-burger-btn')

    // 3. Test Pagefind Chinese Search on all 9 required keywords
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    const searchKeywords = ['光速云', 'Clash Verge Rev', 'Shadowrocket', '多设备', 'VLESS', 'IEPL', '年付机场', '节点超时', 'AI办公']
    await page.click('.fc-search-btn')
    await page.waitForSelector('.fc-search-input')
    // Allow Pagefind WASM + entry manifest to initialize on first modal open
    await page.waitForTimeout(700)

    for (const kw of searchKeywords) {
      await page.fill('.fc-search-input', '')
      await page.waitForTimeout(150)
      await page.fill('.fc-search-input', kw)
      try {
        await page.waitForSelector('.fc-result-item', { timeout: 4000 })
      } catch {}
      const count = await page.locator('.fc-result-item').count()
      if (count === 0) {
        errors.push(`Pagefind returned 0 results for keyword: "${kw}"`)
      }
    }
    // Test Pagefind facet filter chip ("品牌评测")
    await page.fill('.fc-search-input', '光速云')
    await page.click('.fc-cat-chip:has-text("品牌评测")')
    await page.waitForSelector('.fc-result-item', { timeout: 4000 })
    const filteredHref = await page.locator('.fc-result-item a').first().getAttribute('href')
    if (!filteredHref || (!filteredHref.startsWith('/research/') && !filteredHref.startsWith('/brands/'))) {
      errors.push(`Pagefind 品牌评测 filter returned unexpected URL: ${filteredHref}`)
    }
    await page.click('.fc-cat-chip:has-text("全部")')

    // Click first search hit to confirm navigation works
    await page.fill('.fc-search-input', '光速云')
    await page.waitForSelector('.fc-result-item', { timeout: 4000 })
    const firstHref = await page.locator('.fc-result-item a').first().getAttribute('href')
    await page.locator('.fc-result-item a').first().click()
    await page.waitForLoadState('networkidle')
    if (!page.url().includes(firstHref || '')) {
      errors.push(`Search result click did not navigate cleanly to ${firstHref}`)
    }

    // 4. Test Interactive Tools (normal, empty, invalid, no-result + URL Query cross-linking)
    await page.goto(`${BASE_URL}/tools/budget-calculator/?gb=200`, { waitUntil: 'networkidle' })
    const prefilledGb = await page.locator('.fc-calc-grid input[type="number"]').nth(1).inputValue()
    if (prefilledGb !== '200') {
      errors.push(`Budget calculator failed URL query prefill (?gb=200), got "${prefilledGb}"`)
    }
    await page.goto(`${BASE_URL}/tools/brand-compare/?brands=guangsuyun,weifeng,xingdaomeng`, { waitUntil: 'networkidle' })
    const selB = await page.locator('.fc-bc-selects select').nth(1).inputValue()
    if (selB !== 'weifeng') {
      errors.push(`Brand compare failed URL query prefill (?brands=...), second select got "${selB}"`)
    }
    await page.goto(`${BASE_URL}/support/system-proxy-vs-tun/`, { waitUntil: 'networkidle' })
    const diagLoaded = await page.evaluate(() => {
      const img = document.querySelector('img[src="/diagrams/proxy-vs-tun.svg"]')
      return Boolean(img && img.complete && img.naturalWidth > 0)
    })
    if (!diagLoaded) {
      errors.push('Embedded technical diagram /diagrams/proxy-vs-tun.svg failed to render')
    }
    await page.goto(`${BASE_URL}/tools/budget-calculator/`, { waitUntil: 'networkidle' })
    const normalRows = await page.locator('.fc-calc-table tbody tr').count()
    if (normalRows === 0) errors.push('Budget calculator returned 0 rows for default valid input')

    await page.fill('.fc-calc-grid input[type="number"]', '-5')
    const errText = await page.locator('.fc-tool-err').textContent()
    if (!errText || !errText.includes('大于 0')) errors.push('Budget calculator failed invalid negative input guard')

    await page.fill('.fc-calc-grid input[type="number"]', '1')
    const emptyVisible = await page.locator('.fc-tool-empty').isVisible()
    if (!emptyVisible) errors.push('Budget calculator did not render empty-result state for 1 RMB ceiling')

    await page.goto(`${BASE_URL}/tools/traffic-calculator/`, { waitUntil: 'networkidle' })
    await page.fill('.fc-tc-grid input', '')
    const trafficErr = await page.locator('.fc-tool-err').isVisible()
    if (!trafficErr) errors.push('Traffic calculator did not guard empty input')

    // 5. Measure local lab LCP & CLS on homepage
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    const perf = await page.evaluate(() => {
      return new Promise((resolve) => {
        let cls = 0
        let lcp = 0
        try {
          const poCls = new PerformanceObserver((list) => {
            for (const e of list.getEntries()) {
              if (!e.hadRecentInput) cls += e.value
            }
          })
          poCls.observe({ type: 'layout-shift', buffered: true })

          const poLcp = new PerformanceObserver((list) => {
            const entries = list.getEntries()
            if (entries.length) lcp = entries[entries.length - 1].startTime
          })
          poLcp.observe({ type: 'largest-contentful-paint', buffered: true })
        } catch {}
        setTimeout(() => resolve({ cls: Number(cls.toFixed(4)), lcpMs: Math.round(lcp) }), 600)
      })
    })

    // Snapshot runtime errors before intentional 404 probe
    if (consoleErrors.length) errors.push(`Console errors: ${consoleErrors.join(' | ')}`)
    if (pageErrors.length) errors.push(`Page errors: ${pageErrors.join(' | ')}`)

    // 6. Verify 404 page
    const res404 = await page.goto(`${BASE_URL}/non-existent-route-check-404/`, { waitUntil: 'networkidle' })
    const body404 = await page.textContent('main')
    if (!body404?.includes('404')) {
      errors.push('404 fallback page did not render 404 heading')
    }

    await browser.close()

    if (errors.length > 0) {
      console.error('[audit-browser] FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'))
      process.exit(1)
    }

    console.log(
      `[audit-browser] PASSED: Tested 5 viewports, 11 key routes, 9 Pagefind Chinese queries, tool edge cases, 0 console/page errors. Local lab metrics on /: LCP=${perf.lcpMs}ms, CLS=${perf.cls} (status404=${res404?.status()}).`
    )
  } finally {
    server.kill('SIGTERM')
  }
}

run().catch((err) => {
  console.error('[audit-browser] Fatal:', err)
  process.exit(1)
})
