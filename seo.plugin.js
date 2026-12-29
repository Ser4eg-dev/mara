// Після збірки створює окремий HTML для кожної сторінки з власними мета-тегами
// (месенджери не виконують JavaScript), а також sitemap.xml і robots.txt.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { runnerImport } from 'vite'

const escape = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

// Google забороняє розмітку для неіснуючих вакансій, тому лише для реальних з datePosted.
function jobPosting(site, siteUrl, vacancy) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: vacancy.title,
    description: vacancy.description,
    datePosted: vacancy.datePosted,
    hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: siteUrl },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: vacancy.location, addressCountry: 'UA' },
    },
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

function renderPage(template, { site, siteUrl, route, seo }) {
  const url = `${siteUrl}${route}`
  const tags = [
    `<link rel="canonical" href="${escape(url)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="uk_UA" />',
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(seo.title)}" />`,
    `<meta property="og:description" content="${escape(seo.description)}" />`,
    `<meta property="og:url" content="${escape(url)}" />`,
    `<meta property="og:image" content="${escape(siteUrl)}/og-image.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ]
  if (site.isDemo) tags.push('<meta name="robots" content="noindex" />')
  else if (seo.vacancy?.datePosted) tags.push(jobPosting(site, siteUrl, seo.vacancy))

  return template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(seo.title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, () => `<meta name="description" content="${escape(seo.description)}" />`)
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
}

export default function seoPagesPlugin() {
  let config

  return {
    name: 'mara-seo-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    async writeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir)
      const { module } = await runnerImport('/src/data/seo.js', { root: config.root, logLevel: 'error' })
      const { seoPages, site } = module
      // Netlify передає адресу сайту в URL.
      const siteUrl = (process.env.SITE_URL || process.env.URL || site.url).replace(/\/+$/, '')
      const template = await readFile(path.join(outDir, 'index.html'), 'utf8')

      for (const [route, seo] of Object.entries(seoPages)) {
        const file = path.join(outDir, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, renderPage(template, { site, siteUrl, route, seo }))
      }

      const urls = Object.keys(seoPages).map((route) => `  <url><loc>${escape(siteUrl + route)}</loc></url>`)
      await writeFile(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      )
      await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
    },
  }
}
