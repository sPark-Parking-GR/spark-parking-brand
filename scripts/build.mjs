import { cp, rm, mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { renderPage, renderLegalPage } from '../src/template.mjs'
import {
  SITE,
  CONTACT_EMAIL,
  LOCALES,
  LOCALE_CODES,
  DEFAULT_LOCALE,
  AUDIENCES,
  LAST_UPDATED,
  pagePath,
} from '../src/content.mjs'
import { LEGAL_KINDS, LEGAL_VERSIONS, legalPath } from '../src/legal.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`

await rm(dist, { recursive: true, force: true })
await mkdir(dist, { recursive: true })

await cp(`${root}src/assets`, `${dist}/assets`, { recursive: true })
await cp(`${root}src/styles.css`, `${dist}/styles.css`)
await cp(`${root}src/main.js`, `${dist}/main.js`)

for (const code of LOCALE_CODES) {
  const locale = LOCALES[code]
  const dir = locale.dir ? `${dist}/${locale.dir}` : dist
  if (locale.dir) await mkdir(dir, { recursive: true })
  for (const audience of AUDIENCES) {
    const pageDir = `${dir}/${audience === 'business' ? 'business' : ''}`
    await mkdir(pageDir, { recursive: true })
    await writeFile(`${pageDir}/index.html`, renderPage(code, audience), 'utf8')
  }

  for (const kind of LEGAL_KINDS) {
    await mkdir(`${dir}/${kind}`, { recursive: true })
    await writeFile(`${dir}/${kind}/index.html`, renderLegalPage(code, kind), 'utf8')
  }
}

const alternates = (pathOf) =>
  LOCALE_CODES.map(
    (other) =>
      `    <xhtml:link rel="alternate" hreflang="${other}" href="${SITE}${pathOf(LOCALES[other])}"/>`,
  )
    .concat(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${pathOf(LOCALES[DEFAULT_LOCALE])}"/>`,
    )
    .join('\n')

const entry = (pathOf, locale, changefreq, priority, lastmod) => `  <url>
    <loc>${SITE}${pathOf(locale)}</loc>${
      lastmod
        ? `
    <lastmod>${lastmod}</lastmod>`
        : ''
    }
${alternates(pathOf)}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`

const urls = [
  ...AUDIENCES.flatMap((audience) =>
    LOCALE_CODES.map((code) => {
      const top = audience === 'drivers' ? 1.0 : 0.9
      const priority = (code === DEFAULT_LOCALE ? top : top - 0.1).toFixed(1)
      return entry(
        (locale) => pagePath(locale, audience),
        LOCALES[code],
        'weekly',
        priority,
        LAST_UPDATED,
      )
    }),
  ),
  ...LEGAL_KINDS.flatMap((kind) =>
    LOCALE_CODES.map((code) =>
      entry((locale) => legalPath(locale, kind), LOCALES[code], 'yearly', '0.3'),
    ),
  ),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`

await writeFile(`${dist}/sitemap.xml`, sitemap, 'utf8')
await writeFile(
  `${dist}/legal-versions.json`,
  `${JSON.stringify(LEGAL_VERSIONS)}
`,
  'utf8',
)
const llmsSection = (code) => {
  const t = LOCALES[code]
  const list = (audience) => {
    const d = t[audience]
    return `- [${d.meta.title}](${SITE}${pagePath(t, audience)}): ${d.meta.description}`
  }
  const facts = (audience) => t[audience].what.facts.map(([k, v]) => `- ${k}: ${v}`).join('\n')
  const scope = t.drivers.scope
  const bullets = (items) => items.map((i) => `- ${i}`).join('\n')
  return `## ${t.label}

${t.drivers.what.def}

${t.drivers.what.note}

### ${t.nav.drivers}

${facts('drivers')}

### ${t.nav.business}

${t.business.what.def}

${facts('business')}

### ${scope.does.t}

${bullets(scope.does.items)}

### ${scope.doesnt.t}

${bullets(scope.doesnt.items)}

### Pages

${list('drivers')}
${list('business')}
`
}

const llms = `# sPark

> ${LOCALES[DEFAULT_LOCALE].meta.siteDescription}

Contact: ${CONTACT_EMAIL}. Last updated: ${LAST_UPDATED}.

${LOCALE_CODES.map(llmsSection).join('\n')}`

await writeFile(`${dist}/llms.txt`, llms, 'utf8')
await writeFile(
  `${dist}/robots.txt`,
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  'utf8',
)

console.log(
  `landing: built dist/ — ${LOCALE_CODES.flatMap((c) => [...AUDIENCES.map((a) => pagePath(LOCALES[c], a)), ...LEGAL_KINDS.map((k) => legalPath(LOCALES[c], k))]).join(', ')}`,
)
