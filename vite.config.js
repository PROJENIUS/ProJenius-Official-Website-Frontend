import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { SITE_PAGES, buildPageHtml, buildSiteLinks, buildSitemap } from './src/siteLinks.js'

const DEFAULT_SITE_URL = 'https://projenius.in'

/* Serves (dev) and writes (build) two files made from src/siteLinks.js:
   /site-links.json — read by the backend for the admin "Opens" list
   /sitemap.xml     — for search engines */
function siteLinksFiles(siteUrl) {
  const files = {
    'site-links.json': { type: 'application/json', body: () => `${JSON.stringify(buildSiteLinks(), null, 2)}\n` },
    'sitemap.xml': { type: 'application/xml', body: () => buildSitemap(siteUrl) },
  }
  return {
    name: 'projenius-site-links',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[(req.url || '').split('?')[0].replace(/^\//, '')]
        if (!file) return next()
        res.setHeader('Content-Type', `${file.type}; charset=utf-8`)
        res.setHeader('Cache-Control', 'no-store')
        res.end(file.body())
      })
    },
    generateBundle() {
      for (const [fileName, file] of Object.entries(files)) this.emitFile({ type: 'asset', fileName, source: file.body() })
    },
    /* After the build: one HTML file per listed page (dist/about/index.html …)
       with that page's own title, description, canonical and breadcrumb.
       Vercel serves these directly; the app inside is the same. */
    writeBundle(options) {
      const outDir = options.dir || 'dist'
      const shell = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const page of SITE_PAGES.filter((entry) => entry.sitemap && entry.path !== '/')) {
        const dir = path.join(outDir, ...page.path.split('/').filter(Boolean))
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), buildPageHtml(shell, page, siteUrl))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), siteLinksFiles(env.VITE_SITE_URL || DEFAULT_SITE_URL)],
  }
})
