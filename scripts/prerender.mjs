// Build step: turns the Vite SPA into real HTML per route, so crawlers that do not
// run JavaScript (most AI crawlers) still get the full content, headings and schema.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const { render, ROUTES, SITE } = await import(pathToFileURL(resolve(root, 'dist-server/entry-server.js')).href)

const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head({ path, title, description }) {
  const url = `${SITE.url}${path === '/' ? '' : path}`
  const image = `${SITE.url}/og-image.png`
  return `<!--seo:start-->
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Shloq Creatives" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Shloq Creatives wordmark on textured paper" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${image}" />
    <!--seo:end-->`
}

for (const route of ROUTES) {
  const html = template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head(route))
    .replace('<div id="root"></div>', `<div id="root">${render(route.path)}</div>`)
  // "/" -> index.html, "/graphic-design" -> graphic-design.html (served via cleanUrls)
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`
  writeFileSync(resolve(dist, file), html)
  console.log(`prerendered ${route.path.padEnd(28)} -> dist/${file}  (${(html.length / 1024).toFixed(0)} kB)`)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${SITE.url}${r.path === '/' ? '' : r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)
console.log('wrote dist/sitemap.xml')
