import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import {
  SITE,
  CONTACT_EMAIL,
  SOCIALS,
  LOCALES,
  LOCALE_CODES,
  DEFAULT_LOCALE,
  INTEREST,
  AUDIENCES,
  LAST_UPDATED,
  pagePath,
} from '../src/content.mjs'
import { LEGAL, LEGAL_KINDS, LEGAL_VERSIONS, legalPath } from '../src/legal.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`

const js = await readFile(`${root}src/main.js`, 'utf8')
const css = await readFile(`${root}src/styles.css`, 'utf8')
const robots = await readFile(`${dist}/robots.txt`, 'utf8')
const sitemap = await readFile(`${dist}/sitemap.xml`, 'utf8')

const pageFile = (locale, audience) => `${dist}${pagePath(locale, audience)}index.html`

const pages = Object.fromEntries(
  await Promise.all(
    LOCALE_CODES.flatMap((code) =>
      AUDIENCES.map(async (audience) => [
        `${code}/${audience}`,
        await readFile(pageFile(LOCALES[code], audience), 'utf8'),
      ]),
    ),
  ),
)

const meta = (html, name) =>
  (html.match(new RegExp(`<meta (?:name|property)="${name}"[^>]*content="([^"]*)"`)) ?? [])[1]

const UMAMI_SRC = 'https://cloud.umami.is/script.js'
const externalScriptSrcs = (html) =>
  [...html.matchAll(/<script[^>]+src="(https?:\/\/[^"]+)"/gi)].map((m) => m[1])

const forEachPage = (fn) => {
  for (const code of LOCALE_CODES)
    for (const audience of AUDIENCES)
      fn(code, pages[`${code}/${audience}`], LOCALES[code], audience)
}

const pageName = (code, audience) => `${code}/${audience}`
const ldGraph = (html) =>
  JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']

test('every page emits the right lang attribute', () => {
  forEachPage((code, html, locale, audience) => {
    assert.match(
      html,
      new RegExp(`<html lang="${code}">`),
      `${pageName(code, audience)}: wrong or missing lang`,
    )
  })
})

test('canonical, og:url and hreflang form a complete reciprocal set', () => {
  forEachPage((code, html, locale, audience) => {
    const label = pageName(code, audience)
    const path = pagePath(locale, audience)
    assert.match(
      html,
      new RegExp(`<link rel="canonical" href="${SITE}${path}">`),
      `${label}: canonical`,
    )
    assert.equal(meta(html, 'og:url'), `${SITE}${path}`, `${label}: og:url`)
    for (const other of LOCALE_CODES) {
      assert.ok(
        html.includes(`hreflang="${other}" href="${SITE}${pagePath(LOCALES[other], audience)}"`),
        `${label}: missing hreflang pointing at ${other}`,
      )
    }
    assert.ok(
      html.includes(
        `hreflang="x-default" href="${SITE}${pagePath(LOCALES[DEFAULT_LOCALE], audience)}"`,
      ),
      `${label}: missing x-default`,
    )
  })
})

test('the two audiences are separate pages with their own title, description and h1', () => {
  for (const code of LOCALE_CODES) {
    const [drivers, business] = AUDIENCES.map((a) => pages[pageName(code, a)])
    for (const tag of ['og:title', 'description']) {
      assert.notEqual(meta(drivers, tag), meta(business, tag), `${code}: ${tag} is shared`)
    }
    const h1 = (html) => html.match(/<h1>([^<]*)<\/h1>/)[1]
    assert.notEqual(h1(drivers), h1(business), `${code}: h1 is shared`)
    assert.notEqual(pagePath(LOCALES[code], 'drivers'), pagePath(LOCALES[code], 'business'))
  }
})

test('sitemap lists every page with its alternates and last modification', () => {
  for (const code of LOCALE_CODES)
    for (const audience of AUDIENCES) {
      assert.ok(
        sitemap.includes(`<loc>${SITE}${pagePath(LOCALES[code], audience)}</loc>`),
        `sitemap missing ${code}/${audience}`,
      )
    }
  assert.ok(sitemap.includes(`<lastmod>${LAST_UPDATED}</lastmod>`))
  assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`))
  assert.ok(sitemap.includes('hreflang="x-default"'))
})

test('translations are complete — no locale falls back to another', () => {
  const shape = (value, path = '') => {
    if (Array.isArray(value)) return value.flatMap((v, i) => shape(v, `${path}[${i}]`))
    if (value && typeof value === 'object')
      return Object.entries(value).flatMap(([k, v]) => shape(v, `${path}.${k}`))
    return [path]
  }
  const reference = shape(LOCALES[DEFAULT_LOCALE]).sort()
  for (const code of LOCALE_CODES) {
    assert.deepEqual(
      shape(LOCALES[code]).sort(),
      reference,
      `${code} has a different content shape`,
    )
  }
})

test('Greek pages carry Greek copy, English pages carry English copy', () => {
  assert.match(pages['el/drivers'], /Δες από πριν πού να παρκάρεις/)
  assert.match(pages['el/business'], /Έχεις επιχείρηση πάρκινγκ;/)
  assert.match(pages['en/drivers'], /See where to park before you set off/)
  assert.match(pages['en/business'], /Run a parking business\?/)
  for (const audience of AUDIENCES) {
    assert.doesNotMatch(
      pages[`en/${audience}`],
      /Δες από πριν|Έχεις επιχείρηση/,
      'English leaked Greek',
    )
    assert.doesNotMatch(
      pages[`el/${audience}`],
      /See where to park|Run a parking business/,
      'Greek leaked English',
    )
  }
})

test('the page does not claim what the app cannot do', () => {
  const banned = [
    /real[- ]time/i,
    /live map/i,
    /cheapest/i,
    /fill every spot/i,
    /smarter cities/i,
    /σε πραγματικό χρόνο/,
    /ζωντανό/,
    /φθηνότερ/,
    /γέμισε κάθε θέση/i,
    /εξυπνότερες πόλεις/,
  ]
  forEachPage((code, html, locale, audience) => {
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, '')
    for (const pattern of banned)
      assert.doesNotMatch(visible, pattern, `${pageName(code, audience)}: ${pattern}`)
  })
})

test('each page ships only its own locale and audience to the browser', () => {
  forEachPage((code, html, locale, audience) => {
    const runtime = JSON.parse(html.match(/window\.__SPARK__ = (\{.*?\});<\/script>/s)[1])
    assert.equal(runtime.locale, code)
    assert.equal(runtime.audience, audience)
    assert.equal(runtime.audiences, undefined)
  })
})

test('language switcher keeps the audience and marks the current locale', () => {
  forEachPage((code, html, locale, audience) => {
    assert.ok(
      html.includes(`<span class="lang-opt active" aria-current="true">${locale.short}</span>`),
      `${pageName(code, audience)}: current locale not marked`,
    )
    for (const other of LOCALE_CODES.filter((c) => c !== code)) {
      assert.ok(
        html.includes(`href="${pagePath(LOCALES[other], audience)}" hreflang="${other}"`),
        `${pageName(code, audience)}: no switcher link to ${other}`,
      )
    }
  })
})

test('the audience links reach both pages and mark the current one', () => {
  forEachPage((code, html, locale, audience) => {
    for (const other of AUDIENCES)
      assert.ok(
        html.includes(
          `href="${pagePath(locale, other)}"${other === audience ? ' aria-current="page"' : ''}>`,
        ),
        `${pageName(code, audience)}: link to ${other}`,
      )
  })
})

test('relative asset paths resolve from each page directory', () => {
  forEachPage((code, html, locale, audience) => {
    const prefix = '../'.repeat((locale.dir ? 1 : 0) + (audience === 'business' ? 1 : 0))
    assert.ok(html.includes(`href="${prefix}styles.css"`), `${code}: stylesheet path`)
    assert.ok(html.includes(`src="${prefix}main.js"`), `${code}: script path`)
    for (const src of html.match(/<img [^>]*src="([^"]+)"/g) ?? []) {
      assert.ok(
        src.includes(`${prefix}assets/`),
        `${code}: asset path not relative to locale dir — ${src}`,
      )
    }
  })
})

test('body content is in the HTML, not only built by JS', () => {
  forEachPage((code, html, locale, audience) => {
    const d = locale[audience]
    assert.ok(html.includes(d.steps[0].d), `${code}/${audience}: steps missing`)
    assert.ok(html.includes(d.features[0].d), `${code}/${audience}: features missing`)
    assert.ok(html.includes(d.chips[2]), `${code}/${audience}: hero chips missing`)
    assert.ok(html.includes(d.what.def), `${code}/${audience}: definition missing`)
    for (const [q, a] of d.faq.items) {
      assert.ok(
        html.includes(`<summary>${q}</summary><p>${a}</p>`),
        `${code}/${audience}: FAQ ${q}`,
      )
    }
    for (const id of ['stepsGrid', 'featuresGrid', 'heroChips']) {
      assert.doesNotMatch(html, new RegExp(`id="${id}">\\s*</div>`), `${code}: #${id} is empty`)
    }
  })
})

test('drivers pages answer what sPark is, name the cities and state the limits', () => {
  for (const code of LOCALE_CODES) {
    const html = pages[`${code}/drivers`]
    const d = LOCALES[code].drivers
    assert.ok(html.includes(d.what.note), `${code}: availability note`)
    for (const city of ['athens', 'thessaloniki'])
      assert.ok(html.includes(`id="${city}"`), `${code}: ${city} section`)
    for (const item of [...d.scope.does.items, ...d.scope.doesnt.items])
      assert.ok(html.includes(item), `${code}: scope item ${item}`)
  }
})

test('no dead placeholder links remain', () => {
  forEachPage((code, html) => {
    assert.doesNotMatch(html, /href="#"/, `${code}: dead href="#" left in markup`)
  })
})

test('every contact path uses the one company address', () => {
  forEachPage((code, html) => {
    const addresses = new Set([...html.matchAll(/href="mailto:([^?"]+)/g)].map((m) => m[1]))
    assert.deepEqual([...addresses], [CONTACT_EMAIL], `${code}: unexpected contact address`)
  })
})

const INTEREST_FIELDS = {
  drivers: ['email', 'full_name', 'city', 'os', 'notes', 'consent'],
  business: [
    'email',
    'business_name',
    'full_name',
    'phone',
    'city',
    'address',
    'spaces',
    'current_setup',
    'notes',
    'consent',
  ],
}

test('the only personal data a page collects is its interest form', () => {
  forEachPage((code, html, locale, audience) => {
    const label = pageName(code, audience)
    assert.equal((html.match(/<form\b/gi) ?? []).length, 1, `${label}: exactly one form`)
    assert.match(
      html,
      /<form class="interest-form" id="interestForm" method="post" novalidate data-reveal>/,
    )
    assert.doesNotMatch(
      html,
      /<(?:form|button|input)[^>]*\b(?:form)?action=/i,
      `${label}: the form must not post anywhere itself`,
    )
    const names = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*\bname="([^"]+)"/gi)].map(
      (m) => m[1],
    )
    assert.deepEqual(names, INTEREST_FIELDS[audience], `${label}: unexpected form fields`)
    assert.doesNotMatch(html, /type="(?:password|file|hidden)"/i, `${label}: unexpected input type`)
    assert.deepEqual(externalScriptSrcs(html), [UMAMI_SRC], `${label}: third-party script`)
  })
})

test('the form needs JavaScript and explicit consent before it can send anything', () => {
  forEachPage((code, html, locale) => {
    assert.match(
      html,
      /<button type="submit"[^>]*id="interestSubmit" disabled>/,
      `${code}: submit must start disabled so a no-JS submit cannot leak fields into a URL`,
    )
    assert.match(
      html,
      /<input type="checkbox" id="if-consent" name="consent" required>/,
      `${code}: consent box missing or optional`,
    )
    assert.ok(
      html.includes(`<a href="${legalPath(locale, 'privacy')}" target="_blank" rel="noopener">`),
      `${code}: consent must link to this locale's privacy policy`,
    )
    assert.match(html, /<noscript><p class="if-noscript">/, `${code}: no-JS fallback missing`)
  })
})

test('the form posts only to the configured endpoint, and Turnstile loads only on demand', () => {
  assert.equal(new URL(INTEREST.endpoint).origin, 'https://n8n.sparkparking.gr')
  assert.equal(new URL(INTEREST.turnstileScript).origin, 'https://challenges.cloudflare.com')
  forEachPage((code, html) => {
    const runtime = JSON.parse(html.match(/window\.__SPARK__ = (\{.*?\});<\/script>/s)[1])
    assert.equal(runtime.interest.endpoint, INTEREST.endpoint, `${code}: endpoint`)
    assert.equal(runtime.interest.siteKey, INTEREST.turnstileSiteKey, `${code}: site key`)
    assert.equal(runtime.interest.privacyVersion, LEGAL_VERSIONS.privacy, `${code}: version`)
    assert.doesNotMatch(
      html,
      /<(?:script|iframe|link)\b[^>]*challenges\.cloudflare\.com/i,
      `${code}: Turnstile must not load with the page`,
    )
  })
  assert.doesNotMatch(js, /addEventListener\('pointerdown'/, 'Turnstile must wait for a field')
  assert.match(
    js,
    /\(INPUT\|SELECT\|TEXTAREA\)[^\n]*loadTurnstile\(\)/,
    'Turnstile loads when a form field gets focus',
  )
  assert.doesNotMatch(js, /https?:\/\//, 'main.js must not hard-code any URL')
  assert.equal(js.split('fetch(').length - 1, 1, 'exactly one fetch() call')
  assert.ok(js.includes('fetch(cfg.endpoint'), 'the one fetch() targets the configured endpoint')
  assert.ok(js.includes("credentials: 'omit'"), 'the form request carries no cookies')
})

test('client code has no other way to transmit or store data', () => {
  for (const api of ['XMLHttpRequest', 'navigator.sendBeacon', 'WebSocket', 'EventSource']) {
    assert.ok(!js.includes(api), `${api} in main.js`)
  }
  const keys = [...js.matchAll(/localStorage\.\w+\('([^']+)'/g)].map((m) => m[1])
  assert.deepEqual([...new Set(keys)], ['spark-theme'])
  assert.ok(!js.includes('document.cookie'), 'no cookies')
  assert.ok(!js.includes('sessionStorage'), 'no sessionStorage')
})

test('every call to action leads to the interest form', () => {
  forEachPage((code, html) => {
    for (const id of ['navCta', 'heroCta1', 'ctaBtn'])
      assert.match(html, new RegExp(`id="${id}" href="#interest" data-cta>`), `${code}: ${id}`)
    assert.match(html, /<section class="section" id="interest">/)
  })
})

test('the privacy policy describes the interest form in every locale', () => {
  for (const code of LOCALE_CODES) {
    const section = LEGAL[code].privacy.sections.find((s) => s.id === 'interest-form')
    assert.ok(section, `${code}: privacy policy has no interest-form section`)
    const text = JSON.stringify(section.body)
    assert.match(text, /Turnstile/, `${code}: Turnstile not disclosed`)
    assert.match(text, /Resend/, `${code}: Resend not disclosed`)
  }
})

test('the company address is shown as readable text', () => {
  forEachPage((code, html) => {
    assert.ok(html.includes(`class="footer-email"`), `${code}: no footer email element`)
    assert.ok(html.includes(`>${CONTACT_EMAIL}</a>`), `${code}: address not rendered as text`)
  })
})

test('metadata is present and descriptions fit search results', () => {
  forEachPage((code, html) => {
    for (const tag of [
      'og:title',
      'og:description',
      'og:image',
      'og:url',
      'og:site_name',
      'twitter:card',
    ]) {
      assert.ok(meta(html, tag), `${code}: missing ${tag}`)
    }
    assert.equal(meta(html, 'og:locale'), code)
    const description = meta(html, 'description')
    assert.ok(
      description.length >= 70 && description.length <= 165,
      `${code}: meta description is ${description.length} chars, outside ~70-165`,
    )
  })
})

test('social card is large-image and dimensions match the file', async () => {
  const png = await readFile(`${dist}/assets/og-cover.png`)
  forEachPage((code, html) => {
    assert.equal(meta(html, 'twitter:card'), 'summary_large_image', code)
    assert.equal(Number(meta(html, 'og:image:width')), png.readUInt32BE(16), code)
    assert.equal(Number(meta(html, 'og:image:height')), png.readUInt32BE(20), code)
  })
})

test('social image is absolute and the file exists', async () => {
  for (const key of Object.keys(pages)) {
    for (const tag of ['og:image', 'twitter:image']) {
      const url = meta(pages[key], tag)
      assert.ok(url.startsWith('https://'), `${key}: ${tag} must be absolute`)
      await assert.doesNotReject(
        access(`${dist}/${url.replace(`${SITE}/`, '')}`),
        `${key}: ${tag} file missing`,
      )
    }
  }
})

test('exactly one h1 per page, and headings do not skip levels', () => {
  forEachPage((code, html) => {
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${code}: h1 count`)
    let deepest = 0
    for (const [, level] of html.matchAll(/<h([1-6])\b/g)) {
      assert.ok(Number(level) <= deepest + 1, `${code}: heading jumps to h${level}`)
      deepest = Math.max(deepest, Number(level))
    }
  })
})

test('structured data is valid JSON, localized and canonical', () => {
  forEachPage((code, html, locale, audience) => {
    const label = pageName(code, audience)
    const graph = ldGraph(html)
    const type = (name) => graph.find((n) => n['@type'] === name)
    assert.equal(type('WebSite').inLanguage, code, `${label}: WebSite inLanguage`)
    assert.equal(type('WebPage').inLanguage, code, `${label}: WebPage inLanguage`)
    assert.equal(type('WebPage').dateModified, LAST_UPDATED, `${label}: dateModified`)
    assert.equal(type('WebPage').url, `${SITE}${pagePath(locale, audience)}`)
    for (const node of graph) {
      for (const url of [node.url, node.logo].filter(Boolean)) {
        assert.ok(url.startsWith(SITE), `${label}: ${url} must use the canonical origin`)
      }
    }
    assert.ok(type('Organization'), `${label}: Organization`)
    if (audience === 'drivers') assert.ok(type('MobileApplication'), `${label}: MobileApplication`)
    else {
      assert.ok(type('Service'), `${label}: Service`)
      assert.equal(type('BreadcrumbList').itemListElement.length, 2)
    }
    assert.doesNotMatch(JSON.stringify(graph), /aggregateRating|reviewCount|ratingValue/)
  })
})

test('FAQPage structured data is the visible FAQ, word for word', () => {
  forEachPage((code, html, locale, audience) => {
    const faq = ldGraph(html).find((n) => n['@type'] === 'FAQPage')
    const items = locale[audience].faq.items
    assert.equal(faq.mainEntity.length, items.length)
    faq.mainEntity.forEach((entity, i) => {
      assert.equal(entity.name, items[i][0])
      assert.equal(entity.acceptedAnswer.text, items[i][1])
      assert.ok(
        html.includes(`<summary>${entity.name}</summary><p>${entity.acceptedAnswer.text}</p>`),
      )
    })
  })
})

test('every page shows when it was last updated', () => {
  forEachPage((code, html) => {
    assert.ok(html.includes(`<time datetime="${LAST_UPDATED}">`), `${code}: visible date`)
  })
})

test('llms.txt summarises the product for AI assistants', async () => {
  const llms = await readFile(`${dist}/llms.txt`, 'utf8')
  assert.match(llms, /^# sPark/)
  for (const code of LOCALE_CODES)
    for (const audience of AUDIENCES)
      assert.ok(
        llms.includes(`${SITE}${pagePath(LOCALES[code], audience)}`),
        `llms.txt: ${code}/${audience}`,
      )
  assert.ok(llms.includes(LOCALES.en.drivers.what.note))
})

test('fonts are self-hosted — no request reaches Google', () => {
  assert.doesNotMatch(css, /@import/, 'importing fonts in CSS delays first paint')
  assert.doesNotMatch(
    css,
    /fonts\.(googleapis|gstatic)\.com/,
    'stylesheet still references Google Fonts',
  )
  forEachPage((code, html) => {
    assert.doesNotMatch(
      html,
      /fonts\.(googleapis|gstatic)\.com/,
      `${code}: still requests Google Fonts`,
    )
    assert.match(html, /@font-face|assets\/fonts\//, `${code}: no local font reference`)
  })
})

test('every @font-face file exists and is preloaded where it is needed', async () => {
  const referenced = [...css.matchAll(/url\('assets\/fonts\/([^']+)'\)/g)].map((m) => m[1])
  assert.ok(referenced.length > 0, 'no @font-face rules found')
  for (const file of new Set(referenced)) {
    await assert.doesNotReject(access(`${dist}/assets/fonts/${file}`), `missing font file ${file}`)
  }
  forEachPage((code, html, locale, audience) => {
    const prefix = '../'.repeat((locale.dir ? 1 : 0) + (audience === 'business' ? 1 : 0))
    for (const file of locale.fonts) {
      assert.ok(referenced.includes(file), `${code} preloads ${file}, which no @font-face uses`)
      assert.ok(
        html.includes(
          `href="${prefix}assets/fonts/${file}" as="font" type="font/woff2" crossorigin`,
        ),
        `${code}: ${file} not preloaded correctly`,
      )
    }
  })
})

test('brand wordmark is a themeable mask, and the text stays in the DOM', async () => {
  await assert.doesNotReject(
    access(`${dist}/assets/spark-title.png`),
    'wordmark asset missing from build',
  )
  assert.match(
    css,
    /@supports \(\(mask-image:.*\) or \(-webkit-mask-image:.*\)\)/,
    'mask needs a support guard',
  )
  for (const prop of ['-webkit-mask:', 'mask:']) {
    assert.ok(css.includes(`${prop}url('assets/spark-title.png')`), `missing ${prop} declaration`)
  }
  assert.match(
    css,
    /\.nav-brand span \{[^}]*background-color:var\(--wm\)/,
    'nav wordmark must follow the theme token',
  )
  assert.match(
    css,
    /\.footer-brand-row span \{[^}]*background-color:var\(--footerInk\)/,
    'footer wordmark must use the footer ink token',
  )
  forEachPage((code, html) => {
    assert.ok(
      html.includes('<span>sPark</span>'),
      `${code}: brand name must remain as text for screen readers`,
    )
    assert.match(
      html,
      /<img src="[^"]*logo-68\.png" alt=""/,
      `${code}: logo must be decorative — the adjacent text already names the brand`,
    )
  })
})

test('the dashboard mockup uses the wordmark too', () => {
  forEachPage((code, html, locale, audience) => {
    const sidebar = html.match(/<img src="[^"]*spark-title\.png"[^>]*>/g) ?? []
    if (audience === 'drivers') {
      assert.equal(sidebar.length, 0, `${code}: drivers page has no dashboard mock`)
      return
    }
    assert.equal(sidebar.length, 1, `${code}: expected exactly one wordmark <img> (the dashboard)`)
    assert.match(sidebar[0], /width="\d+" height="\d+"/, `${code}: wordmark image needs dimensions`)
    assert.doesNotMatch(
      html,
      />sPark<\/div>/,
      `${code}: dashboard sidebar renders the brand as text`,
    )
  })
})

test('the dashboard mock is not hidden, so none of its images is lazy', () => {
  for (const code of LOCALE_CODES) {
    const html = pages[`${code}/business`]
    const mock = html.match(/<div class="dash-mock"[\s\S]*?<\/section>/)?.[0] ?? ''
    assert.ok(mock.length > 0, `${code}: could not locate the dashboard mock`)
    assert.doesNotMatch(html, /id="dashMock"[^>]*display:none/)
    for (const tag of mock.match(/<img [^>]*>/g) ?? []) {
      assert.doesNotMatch(tag, /loading="lazy"/, `${code}: lazy image in the dashboard mock`)
    }
  }
})

test('visitors never download the full-size mark', () => {
  forEachPage((code, html) => {
    for (const tag of html.match(/<img [^>]*>/g) ?? []) {
      assert.doesNotMatch(
        tag,
        /spark-mark\.png/,
        `${code}: inline image still uses the 103 KB original — ${tag.slice(0, 60)}`,
      )
    }
    for (const tag of html.match(/<link rel="(icon|apple-touch-icon)"[^>]*>/g) ?? []) {
      assert.doesNotMatch(tag, /spark-mark\.png/, `${code}: icon still uses the 103 KB original`)
    }
    assert.ok(
      meta(html, 'og:image').endsWith('og-cover.png'),
      `${code}: og:image should be the social cover`,
    )
  })
})

test('every referenced image file exists in the build', async () => {
  for (const key of Object.keys(pages)) {
    const code = key.split('/')[0]
    const dir = LOCALES[code].dir
    const refs = [...pages[key].matchAll(/(?:src|href)="((?:\.\.\/)?assets\/[^"]+)"/g)].map(
      (m) => m[1],
    )
    for (const ref of new Set(refs)) {
      const path = `${dist}/${ref.replace('../', '')}`
      await assert.doesNotReject(
        access(path),
        `${key}: ${ref} missing from build (dir=${dir || '/'})`,
      )
    }
  }
})

test('self-hosted fonts ship with their OFL licenses', async () => {
  for (const family of ['Sora', 'Manrope']) {
    const path = `${dist}/assets/fonts/OFL-${family}.txt`
    await assert.doesNotReject(
      access(path),
      `${family} is self-hosted but its OFL license is missing`,
    )
    const text = await readFile(path, 'utf8')
    assert.match(text, /SIL Open Font License, Version 1\.1/, `${family}: not the OFL text`)
    assert.match(text, /^Copyright/, `${family}: missing copyright notice the OFL requires`)
  }
})

test('Greek pages use a display font that has Greek glyphs', () => {
  assert.match(
    css,
    /html\[lang="el"\] \{ --fontDisplay: 'Manrope'/,
    'Greek must not fall back to Sora',
  )
  const sora = css.match(/@font-face \{[^}]*'Sora'[\s\S]*?\}/g) ?? []
  assert.ok(sora.length > 0)
  for (const face of sora) {
    assert.doesNotMatch(face, /greek/, 'Sora ships no Greek subset — it must not claim one')
    assert.doesNotMatch(
      face,
      /U\+03(7[0-9A-F]|[89A-F][0-9A-F])/,
      'Sora has no Greek glyphs — declaring the Greek block would render tofu',
    )
  }
})

test('every image declares intrinsic dimensions to prevent layout shift', () => {
  forEachPage((code, html) => {
    for (const tag of html.match(/<img [^>]*>/g) ?? []) {
      assert.match(tag, /\bwidth="\d+"/, `${code}: missing width — ${tag.slice(0, 60)}`)
      assert.match(tag, /\bheight="\d+"/, `${code}: missing height — ${tag.slice(0, 60)}`)
    }
  })
})

const legalPages = Object.fromEntries(
  await Promise.all(
    LOCALE_CODES.flatMap((code) =>
      LEGAL_KINDS.map(async (kind) => [
        `${code}/${kind}`,
        await readFile(`${dist}${legalPath(LOCALES[code], kind)}index.html`, 'utf8'),
      ]),
    ),
  ),
)

const forEachLegal = (fn) => {
  for (const code of LOCALE_CODES)
    for (const kind of LEGAL_KINDS)
      fn(code, kind, legalPages[`${code}/${kind}`], LEGAL[code][kind], LOCALES[code])
}

test('legal documents match the schema the renderer expects', () => {
  forEachLegal((code, kind, html, doc) => {
    const label = `${code}/${kind}`
    assert.ok(doc.title && doc.description, `${label}: title/description`)
    assert.match(doc.updated, /^\d{4}-\d{2}-\d{2}$/, `${label}: updated must be YYYY-MM-DD`)
    assert.ok(doc.intro.length > 0 && doc.sections.length > 0, `${label}: empty document`)
    const ids = doc.sections.map((s) => s.id)
    assert.equal(new Set(ids).size, ids.length, `${label}: duplicate section ids`)
    for (const s of doc.sections) {
      assert.match(s.id, /^[a-z][a-z0-9-]*$/, `${label}: bad section id ${s.id}`)
      assert.ok(s.h && s.body.length > 0, `${label}: section ${s.id} is empty`)
    }
    assert.doesNotMatch(html, /\{\{/, `${label}: unresolved {{token}}`)
    assert.doesNotMatch(JSON.stringify(doc), /<[a-z/]/i, `${label}: HTML in plain-text content`)
  })
})

test('every locale has a document for every legal kind, with the same section ids', () => {
  for (const kind of LEGAL_KINDS) {
    const reference = LEGAL[DEFAULT_LOCALE][kind].sections.map((s) => s.id)
    for (const code of LOCALE_CODES) {
      assert.deepEqual(
        LEGAL[code][kind].sections.map((s) => s.id),
        reference,
        `${code}/${kind}: sections differ from ${DEFAULT_LOCALE}`,
      )
    }
  }
})

test('legal pages carry the right lang, canonical and a reciprocal hreflang set', () => {
  forEachLegal((code, kind, html, doc, locale) => {
    const label = `${code}/${kind}`
    assert.match(html, new RegExp(`<html lang="${code}">`), `${label}: lang`)
    assert.ok(
      html.includes(`<link rel="canonical" href="${SITE}${legalPath(locale, kind)}">`),
      `${label}: canonical`,
    )
    for (const other of LOCALE_CODES) {
      assert.ok(
        html.includes(`hreflang="${other}" href="${SITE}${legalPath(LOCALES[other], kind)}"`),
        `${label}: hreflang ${other}`,
      )
      if (other !== code)
        assert.ok(
          html.includes(`href="${legalPath(LOCALES[other], kind)}" hreflang="${other}"`),
          `${label}: switcher link to ${other}`,
        )
    }
    assert.ok(
      html.includes(
        `hreflang="x-default" href="${SITE}${legalPath(LOCALES[DEFAULT_LOCALE], kind)}"`,
      ),
      `${label}: x-default`,
    )
  })
})

test('legal pages resolve assets from their own depth and stay free of PII collection', () => {
  forEachLegal((code, kind, html, doc, locale) => {
    const prefix = '../'.repeat(locale.dir ? 2 : 1)
    assert.ok(html.includes(`href="${prefix}styles.css"`), `${code}/${kind}: stylesheet path`)
    assert.ok(html.includes(`src="${prefix}main.js"`), `${code}/${kind}: script path`)
    for (const src of html.match(/<img [^>]*src="([^"]+)"/g) ?? [])
      assert.ok(src.includes(`${prefix}assets/`), `${code}/${kind}: ${src}`)
    assert.doesNotMatch(html, /<(form|input|textarea)\b/i, `${code}/${kind}: collects input`)
    assert.deepEqual(externalScriptSrcs(html), [UMAMI_SRC], `${code}/${kind}: third-party script`)
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${code}/${kind}: h1 count`)
    assert.ok(html.includes(doc.title), `${code}/${kind}: title missing`)
  })
})

test('legal pages are linked from every page footer and listed in the sitemap', () => {
  forEachPage((code, html, locale) => {
    for (const kind of LEGAL_KINDS)
      assert.ok(html.includes(`href="${legalPath(locale, kind)}"`), `${code}: footer link ${kind}`)
  })
  for (const kind of LEGAL_KINDS)
    for (const code of LOCALE_CODES)
      assert.ok(
        sitemap.includes(`<loc>${SITE}${legalPath(LOCALES[code], kind)}</loc>`),
        `sitemap missing ${code}/${kind}`,
      )
})

test('publishes the legal versions the API must be configured with', async () => {
  const published = JSON.parse(await readFile(`${dist}/legal-versions.json`, 'utf8'))
  assert.deepEqual(published, LEGAL_VERSIONS)
  for (const version of Object.values(published)) assert.match(version, /^\d+\.\d+$/)
})

test('scroll reveal is progressive enhancement: content is hidden only once script opts in', async () => {
  const css = await readFile(`${dist}/styles.css`, 'utf8')
  const hiding = css.match(/[^{}]+\{[^}]*opacity:\s*0;[^}]*\}/g) ?? []
  const revealRules = hiding.filter((rule) => /data-reveal|data-stagger/.test(rule))
  assert.ok(revealRules.length > 0, 'no reveal rules found')
  for (const rule of revealRules) {
    assert.match(rule.trim(), /^\.reveal /, `ungated reveal rule: ${rule.slice(0, 60)}`)
  }
  forEachPage((code, html) => {
    assert.match(html, /classList\.add\('reveal'\)/, `${code}: reveal opt-in missing`)
    assert.match(html, /prefers-reduced-motion: reduce/, `${code}: reduced motion not honoured`)
    assert.ok(
      html.includes('data-reveal') && html.includes('data-stagger'),
      `${code}: nothing animates`,
    )
  })
})

test('social profiles are linked once, under the CTA band, and declared in the organization schema', () => {
  forEachPage((code, html) => {
    const row = html.slice(html.indexOf('class="social-row"'), html.indexOf('</main>'))
    assert.equal(
      html.split('class="footer-social"').length - 1,
      1,
      `${code}: socials should appear once`,
    )
    for (const { url } of SOCIALS) {
      const tag = row.match(new RegExp(`<a href="${url}"[^>]*>`))?.[0]
      assert.ok(tag, `${code}: link to ${url} missing`)
      assert.match(tag, /rel="noopener noreferrer me"/, `${code}: ${url} needs rel`)
      assert.match(tag, /aria-label="[^"]+"/, `${code}: ${url} needs an accessible name`)
    }
    const org = ldGraph(html).find((n) => n['@type'] === 'Organization')
    assert.deepEqual(
      org.sameAs,
      SOCIALS.map((n) => n.url),
      `${code}: sameAs`,
    )
  })
})
