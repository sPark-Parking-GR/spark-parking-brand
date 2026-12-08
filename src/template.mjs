import {
  SITE,
  CONTACT_EMAIL,
  SOCIALS,
  PRIVACY_EMAIL,
  LOCALES,
  DEFAULT_LOCALE,
  INTEREST,
  LAST_UPDATED,
  AUDIENCES,
  pagePath,
} from './content.mjs'
import { LEGAL, LEGAL_KINDS, LEGAL_VERSIONS, tokensFor, legalPath } from './legal.mjs'

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const mailto = (subject) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

const formatDate = (code, iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(code, { dateStyle: 'long', timeZone: 'UTC' })

const CHECK =
  '<svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="8.5" fill="var(--blue)"/><path d="M4.8 8.7l2.3 2.3 5-5.2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const FEAT_ICONS = [
  '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="4" rx="2" fill="var(--pAvail)"/><rect x="3" y="11" width="18" height="4" rx="2" fill="var(--blue)"/><rect x="3" y="17" width="11" height="4" rx="2" fill="var(--pAvail)"/></svg>',
  '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" fill="none" stroke="var(--blue)" stroke-width="2"/><circle cx="12" cy="10" r="2.5" fill="var(--blue)"/></svg>',
  '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 18-8-4-8 4z" fill="var(--blue)"/></svg>',
  '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--blue)" stroke-width="2"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="var(--blue)" stroke-width="1.6"/></svg>',
]

const UMAMI = {
  src: 'https://cloud.umami.is/script.js',
  websiteId: '71d7d560-2dc5-4afe-a257-6d1bed30c04a',
}

const assetAt = (depth, file) => '../'.repeat(depth) + file
const depthOf = (locale, audience) => (locale.dir ? 1 : 0) + (audience === 'business' ? 1 : 0)

const preloads = (locale, depth) =>
  locale.fonts
    .map(
      (file) =>
        `<link rel="preload" href="${assetAt(depth, `assets/fonts/${file}`)}" as="font" type="font/woff2" crossorigin>`,
    )
    .join('\n')

const faqNode = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

function structuredData(t, audience) {
  const image = `${SITE}/assets/spark-mark.png`
  const url = `${SITE}${pagePath(t, audience)}`
  const orgRef = { '@id': `${SITE}/#organization` }
  const shared = [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'sPark',
      url: `${SITE}/`,
      logo: image,
      slogan: t.footer.tag,
      email: CONTACT_EMAIL,
      sameAs: SOCIALS.map((n) => n.url),
      areaServed: { '@type': 'Country', name: t.meta.country },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'sPark',
      description: t.meta.siteDescription,
      publisher: orgRef,
      inLanguage: t.code,
    },
  ]
  const page = (name, description) => ({
    '@type': 'WebPage',
    '@id': url,
    url,
    name,
    description,
    inLanguage: t.code,
    dateModified: LAST_UPDATED,
    isPartOf: { '@id': `${SITE}/#website` },
  })

  if (audience === 'drivers') {
    return [
      ...shared,
      {
        '@type': 'MobileApplication',
        name: 'sPark',
        url: `${SITE}/`,
        description: t.meta.appDescription,
        operatingSystem: 'iOS, Android',
        applicationCategory: 'TravelApplication',
        inLanguage: t.code,
        areaServed: [
          { '@type': 'Country', name: t.meta.country },
          ...t.meta.cities.map((name) => ({ '@type': 'City', name })),
        ],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        publisher: orgRef,
      },
      page(t.meta.driversPageName, t.drivers.meta.description),
      faqNode(t.drivers.faq.items),
    ]
  }

  return [
    ...shared,
    {
      '@type': 'Service',
      name: t.meta.serviceName,
      serviceType: t.meta.serviceType,
      provider: orgRef,
      areaServed: { '@type': 'Country', name: t.meta.country },
      audience: { '@type': 'BusinessAudience', name: t.meta.audienceName },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'EUR',
        description: t.meta.trialOffer,
      },
    },
    page(t.meta.businessPageName, t.business.meta.description),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.meta.home, item: `${SITE}${t.path}` },
        { '@type': 'ListItem', position: 2, name: t.nav.business, item: url },
      ],
    },
    faqNode(t.business.faq.items),
  ]
}

function head(locale, page) {
  const t = locale
  const url = `${SITE}${page.path(t)}`
  const image = `${SITE}/assets/og-cover.png`
  const alternates = Object.values(LOCALES)
    .map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE}${page.path(l)}">`)
    .join('\n')

  const ld = page.graph
    ? `<script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.graph }, null, 2)}
</script>
`
    : ''

  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${SITE}${page.path(LOCALES[DEFAULT_LOCALE])}">
<meta name="theme-color" content="#F4F0E8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#020C14">
<meta property="og:type" content="website">
<meta property="og:site_name" content="sPark">
<meta property="og:locale" content="${t.code}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.ogDescription)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="${esc(t.meta.imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.ogDescription)}">
<meta name="twitter:image" content="${image}">
${preloads(t, page.depth)}
<link rel="stylesheet" href="${assetAt(page.depth, 'styles.css')}">
<link rel="icon" href="${assetAt(page.depth, 'assets/spark-mark.ico')}">
<link rel="apple-touch-icon" href="${assetAt(page.depth, 'assets/spark-mark.ico')}">
${ld}<script>
  var root = document.documentElement, nav = '';
  try {
    var entry = performance.getEntriesByType('navigation')[0];
    var ref = entry && entry.type === 'navigate' && document.referrer ? new URL(document.referrer) : null;
    var home = function (p) { return ['/', '/business/', '/en/', '/en/business/'].indexOf(p) >= 0; };
    var lang = function (p) { return p.indexOf('/en/') === 0 ? 'en' : 'el'; };
    if (ref && ref.origin === location.origin && home(ref.pathname) && home(location.pathname) && ref.pathname !== location.pathname) {
      if (lang(ref.pathname) !== lang(location.pathname)) nav = 'lang';
    }
  } catch (e) {}
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('reveal');
    if (nav === 'lang') root.dataset.nav = nav;
  }
  try {
    var stored = localStorage.getItem('spark-theme');
    if (stored === 'dark' || stored === 'light') document.documentElement.dataset.theme = stored;
  } catch (e) {}
</script>
<script defer src="${UMAMI.src}" data-website-id="${UMAMI.websiteId}"></script>`
}

function langSwitch(locale, pathOf = (l) => l.path) {
  return Object.values(LOCALES)
    .map((l) =>
      l.code === locale.code
        ? `<span class="lang-opt active" aria-current="true">${l.short}</span>`
        : `<a class="lang-opt" href="${pathOf(l)}" hreflang="${l.code}" lang="${l.code}">${l.short}</a>`,
    )
    .join('')
}

const legalLinks = (t) =>
  `<nav class="footer-legal" aria-label="${esc(t.legal.footerLabel)}">${LEGAL_KINDS.map(
    (kind) => `<a href="${legalPath(t, kind)}">${esc(t.legal[kind])}</a>`,
  ).join('')}</nav>`

const chips = (list) =>
  list.map((c) => `<div class="chip">${CHECK}<span>${esc(c)}</span></div>`).join('\n          ')

const steps = (list) =>
  list
    .map(
      (s) =>
        `<div class="step-card"><div class="step-num">${esc(s.n)}</div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`,
    )
    .join('\n        ')

const features = (list, icons) =>
  list
    .map(
      (f, i) =>
        `<div class="feat-card">${icons ? `<div class="feat-icon">${icons[i]}</div>` : ''}<h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></div>`,
    )
    .join('\n        ')

const bullets = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

const SOCIAL_ICONS = {
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  tiktok:
    '<path d="M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
}

const socialLinks = (t) =>
  `<div class="footer-social">${SOCIALS.map((n) => `<a href="${n.url}" target="_blank" rel="noopener noreferrer me" aria-label="${esc(`${t.footer.followOn} ${n.name}`)}" title="${n.name}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL_ICONS[n.id]}</svg></a>`).join('')}</div>`

const sectionIntro = (eyebrow, title, sub) => `<div class="sec-intro" data-stagger>
        <div class="sec-eyebrow">${esc(eyebrow)}</div>
        <h2 class="sec-title"${sub ? ' style="margin-bottom:12px"' : ''}>${esc(title)}</h2>${sub ? `\n        <p class="sec-sub">${esc(sub)}</p>` : ''}
      </div>`

const STORE_BADGES = {
  appStore:
    '<svg width="18" height="22" viewBox="0 0 20 24" aria-hidden="true"><path fill="#fff" d="M16.4 12.7c0-2.6 2.1-3.9 2.2-4-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4zM13.9 5.1c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>',
  googlePlay:
    '<svg width="18" height="20" viewBox="0 0 20 22" aria-hidden="true"><path fill="#3bccff" d="M1 1l10 10L1 21c-.4-.2-.6-.6-.6-1.1V2.1C.4 1.6.6 1.2 1 1z"/><path fill="#48ff48" d="M14.3 7.7L11 11 1 1c.2-.1.5-.1.8.1z"/><path fill="#ff3a44" d="M14.3 14.3L1.8 20.9c-.3.2-.6.2-.8.1l10-10z"/><path fill="#ffd400" d="M18.4 9.9c.8.5.8 1.7 0 2.2l-4.1 2.2L11 11l3.3-3.3z"/></svg>',
}

const storeBadges = (b) =>
  `<div class="store-badges" role="group" aria-label="${esc(b.label)}">${['appStore', 'googlePlay']
    .map(
      (k) =>
        `<span class="store-badge">${STORE_BADGES[k]}<span><small>${esc(b.soon)}</small><b>${esc(b[k])}</b></span></span>`,
    )
    .join('')}</div>`

const PIN_STYLE = 'position:absolute;width:26px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.5))'

function phoneMock(t, depth) {
  const p = t.phone
  const logo = assetAt(depth, 'assets/logo-68.png')
  const tab = (label, i) =>
    i === 0
      ? `<div style="flex:1;text-align:center;white-space:nowrap;padding:8px 0;border-radius:10px;background:linear-gradient(180deg,var(--blue),var(--blue2));color:#fff;font-weight:700;font-size:11.5px">${esc(label)}</div>`
      : `<div style="flex:1;text-align:center;white-space:nowrap;padding:8px 0;border-radius:10px;background:var(--pSeg);color:var(--pMuted);font-weight:700;font-size:12px;border:1px solid var(--pSegBorder)">${esc(label)}</div>`
  const card = (place) => {
    const tag = place.paid
      ? `<span style="padding:2px 7px;border-radius:6px;font-size:10.5px;font-weight:800;color:var(--pPrice);background:rgba(30,136,199,0.14)">${esc(p.paid)}</span>`
      : `<span style="padding:2px 7px;border-radius:6px;font-size:10.5px;font-weight:800;color:var(--pAvail);background:var(--pAvailBg)">${esc(p.free)}</span>`
    return `<div style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;background:var(--pCard);border:1px solid var(--pCardBorder)"><div style="min-width:0"><div style="font-family:var(--fontDisplay);font-weight:700;font-size:13px;line-height:1.3;color:var(--pInk)">${esc(place.n)}</div><div style="display:flex;align-items:center;gap:7px;margin-top:3px">${tag}<span style="font-size:11px;color:var(--pMuted)">${esc(place.d)}</span></div></div><div style="margin-left:auto;flex:none;width:32px;height:32px;border-radius:9px;background:linear-gradient(180deg,var(--blue),var(--blue2));display:flex;align-items:center;justify-content:center"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 2l8 18-8-4-8 4z" fill="#fff"/></svg></div></div>`
  }
  return `<div class="phone-mock" role="img" aria-label="${esc(p.label)}">
          <div style="position:relative;border-radius:36px;overflow:hidden;height:604px;background:var(--pMap)">
            <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 32px,var(--pMapLine) 32px 33px),repeating-linear-gradient(90deg,transparent 0 32px,var(--pMapLine) 32px 33px)"></div>
            <div style="position:absolute;top:-60px;left:150px;width:30px;height:760px;background:var(--pRoad);transform:rotate(22deg)"></div>
            <div style="position:absolute;top:120px;left:-90px;width:520px;height:22px;background:var(--pRoad);transform:rotate(-9deg)"></div>
            <div style="position:absolute;top:300px;left:60px;width:26px;height:520px;background:var(--pRoad);opacity:0.7;transform:rotate(-14deg)"></div>
            <img src="${logo}" alt="" width="26" height="34" decoding="async" style="${PIN_STYLE};top:104px;left:72px"/>
            <img src="${logo}" alt="" width="26" height="34" decoding="async" style="${PIN_STYLE};top:138px;left:122px"/>
            <img src="${logo}" alt="" width="24" height="32" decoding="async" style="${PIN_STYLE};top:156px;left:208px;opacity:0.5;filter:grayscale(1) drop-shadow(0 3px 6px rgba(0,0,0,0.5))"/>
            <div style="position:absolute;top:206px;left:120px;width:16px;height:16px;border-radius:999px;background:var(--pAccent);border:3px solid var(--pMap);box-shadow:0 0 0 4px rgba(36,158,217,0.25)"></div>
            <div style="position:absolute;top:16px;left:14px;right:14px;display:flex;align-items:center;gap:9px;height:42px;padding:0 13px;border-radius:13px;background:var(--pSheet);box-shadow:0 4px 14px rgba(12,27,42,0.12);font-weight:600;font-size:12.5px;color:var(--pInk)"><svg width="15" height="15" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="2"/><path d="M11 11l4 4" stroke="currentColor" stroke-width="2"/></svg>${esc(p.search)}</div>
            <div style="position:absolute;left:0;right:0;bottom:0;background:var(--pSheet);border-top-left-radius:26px;border-top-right-radius:26px;padding:12px 15px 18px;box-shadow:0 -16px 40px rgba(0,0,0,0.22)">
              <div style="width:40px;height:4px;border-radius:2px;background:var(--pHandle);opacity:0.4;margin:0 auto 12px"></div>
              <div style="display:flex;align-items:center;margin-bottom:11px"><span style="font-family:var(--fontDisplay);font-weight:700;font-size:15px;color:var(--pInk)">${esc(p.areas)}</span><span style="margin-left:auto;font-size:12px;color:var(--pMuted)">${esc(p.swipe)}</span></div>
              <div style="display:flex;gap:7px;margin-bottom:11px">${p.tabs.map(tab).join('')}</div>
              <div style="display:grid;gap:8px">${p.places.map(card).join('')}</div>
            </div>
          </div>
        </div>`
}

const DASH_ICONS = [
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.3"/></svg>',
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 12.5V4l4-2.5V12.5M6 12.5V6l6 2.5v4" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M1 12.5h12" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7.2 1.5H12.5V6.8L6.8 12.5 1.5 7.2 7.2 1.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><circle cx="9.7" cy="4.3" r="1" fill="currentColor"/></svg>',
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 2.5h8M3 5.5h8M3 8.5h5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><rect x="1" y="10.5" width="3" height="2.4" rx="0.6" stroke="currentColor" stroke-width="1.1"/></svg>',
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="4.3" r="2.3" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 12c0-2.3 2-4 4.5-4s4.5 1.7 4.5 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
  '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.5 12.5h11" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><rect x="2.5" y="7" width="2.4" height="4" fill="currentColor"/><rect x="5.8" y="4.5" width="2.4" height="6.5" fill="currentColor"/><rect x="9.1" y="2" width="2.4" height="9" fill="currentColor"/></svg>',
]

const KPI_ICONS = [
  [
    'rgba(30,136,199,0.14)',
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.5 13.5V4.5l5-3v12M7.5 13.5V7l6 3v3.5" stroke="#2AA3DE" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  ],
  [
    'rgba(31,157,85,0.16)',
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" stroke="#28B265" stroke-width="1.3" stroke-linejoin="round"/><circle cx="8" cy="8" r="2" stroke="#28B265" stroke-width="1.3"/></svg>',
  ],
  [
    'rgba(217,137,40,0.18)',
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5l5.5 12.5L8 11l-5.5 3z" stroke="#E0982F" stroke-width="1.3" stroke-linejoin="round"/></svg>',
  ],
]

function dashMock(t, depth) {
  const d = t.dash
  const nav = d.nav
    .map((label, i) =>
      i === 0
        ? `<div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.09);color:#fff;font-size:12px;font-weight:700">${DASH_ICONS[i]}${esc(label)}</div>`
        : `<div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;color:#8CA0B2;font-size:12px;font-weight:600">${DASH_ICONS[i]}${esc(label)}</div>`,
    )
    .join('\n              ')
  const kpis = d.kpis
    .map(
      (
        k,
        i,
      ) => `<div style="padding:13px;border-radius:12px;background:var(--dCard);border:1px solid var(--dCardBorder);box-shadow:var(--dCardShadow)">
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:11px"><div style="width:30px;height:30px;flex:none;border-radius:8px;background:${KPI_ICONS[i][0]};display:flex;align-items:center;justify-content:center">${KPI_ICONS[i][1]}</div><span style="font-size:11px;font-weight:600;line-height:1.25;color:var(--dMuted)">${esc(k.l)}</span></div>
                    <div style="font-family:var(--fontDisplay);font-weight:800;font-size:22px;color:var(--dInk)">${esc(k.v)}</div>
                  </div>`,
    )
    .join('\n                  ')
  const bar = (h, on) =>
    `<div style="flex:1;height:${h}%;border-radius:4px 4px 0 0;background:${on ? 'linear-gradient(180deg,#249ED9,#0D80B6)' : 'var(--dChartTrack)'}"></div>`
  const bars = [
    [38, 0],
    [52, 0],
    [45, 0],
    [63, 0],
    [58, 0],
    [82, 1],
    [96, 1],
  ]
    .map(([h, on]) => bar(h, on))
    .join('\n                    ')

  return `<div class="dash-mock-wrap" role="img" aria-label="${esc(d.label)}">
        <div class="dash-mock">
          <div style="height:38px;display:flex;align-items:center;gap:7px;padding:0 14px;background:var(--dChrome);border-bottom:1px solid var(--dChromeBorder)">
            <div style="width:11px;height:11px;border-radius:999px;background:#E8695D"></div>
            <div style="width:11px;height:11px;border-radius:999px;background:#E6B24C"></div>
            <div style="width:11px;height:11px;border-radius:999px;background:#54B968"></div>
          </div>
          <div style="display:grid;grid-template-columns:140px 1fr">
            <div style="background:linear-gradient(180deg,#0C1B2A,#08121D);padding:15px 11px;display:flex;flex-direction:column;gap:2px">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:15px;padding:0 4px"><img src="${assetAt(depth, 'assets/logo-68.png')}" alt="" width="17" height="22" decoding="async" style="height:22px"/><div><img src="${assetAt(depth, 'assets/spark-title.png')}" alt="" width="63" height="15" decoding="async" style="display:block"/></div></div>
              ${nav}
            </div>
            <div style="background:var(--dMain)">
              <div style="padding:13px 18px;border-bottom:1px solid var(--dHeadBorder)"><span style="font-family:var(--fontDisplay);font-weight:700;font-size:14px;color:var(--dInk)">${esc(d.title)}</span></div>
              <div style="padding:18px">
                <div style="font-family:var(--fontDisplay);font-weight:800;font-size:23px;color:var(--dInk);margin-bottom:3px">${esc(d.overview)}</div>
                <div style="font-size:12px;color:var(--dMuted);margin-bottom:16px">${esc(d.snapshot)}</div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-bottom:14px">
                  ${kpis}
                </div>
                <div style="padding:15px;border-radius:12px;background:var(--dCard);border:1px solid var(--dCardBorder);box-shadow:var(--dCardShadow)">
                  <div style="display:flex;align-items:center;margin-bottom:13px"><span style="font-family:var(--fontDisplay);font-weight:700;font-size:12px;color:var(--dInk)">${esc(d.chart)}</span><span style="margin-left:auto;font-size:11px;font-weight:700;color:#28B265">+18%</span></div>
                  <div style="display:flex;align-items:flex-end;gap:9px;height:52px">
                    ${bars}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`
}

const optionalTag = (f) => ` <span class="if-opt">(${esc(f.optional)})</span>`

function inputField(f, { id, name, label, type = 'text', required = false, attrs = '' }) {
  return `<div class="if-field"><label for="if-${id}">${esc(label)}${required ? '' : optionalTag(f)}</label><input id="if-${id}" name="${name}" type="${type}"${required ? ' required' : ''} ${attrs}></div>`
}

function textField(f, { id, name, label }) {
  return `<div class="if-field if-full"><label for="if-${id}">${esc(label)}${optionalTag(f)}</label><textarea id="if-${id}" name="${name}" rows="3" maxlength="2000"></textarea></div>`
}

function interestFields(f, audience) {
  const l = f.fields
  if (audience === 'business') {
    return [
      inputField(f, {
        id: 'email',
        name: 'email',
        label: l.email,
        type: 'email',
        required: true,
        attrs: 'autocomplete="email" inputmode="email" maxlength="254"',
      }),
      inputField(f, {
        id: 'business-name',
        name: 'business_name',
        label: l.businessName,
        required: true,
        attrs: 'autocomplete="organization" maxlength="200"',
      }),
      inputField(f, {
        id: 'name',
        name: 'full_name',
        label: l.fullName,
        attrs: 'autocomplete="name" maxlength="200"',
      }),
      inputField(f, {
        id: 'phone',
        name: 'phone',
        label: l.phone,
        type: 'tel',
        required: true,
        attrs: 'autocomplete="tel" maxlength="40" pattern="[0-9+ \\(\\)\\.\\-]{5,40}"',
      }),
      inputField(f, {
        id: 'city',
        name: 'city',
        label: l.city,
        attrs: 'autocomplete="address-level2" maxlength="120"',
      }),
      inputField(f, {
        id: 'address',
        name: 'address',
        label: l.address,
        attrs: 'autocomplete="street-address" maxlength="300"',
      }),
      inputField(f, {
        id: 'spaces',
        name: 'spaces',
        label: l.spaces,
        type: 'number',
        attrs: 'inputmode="numeric" min="0" max="100000" step="1"',
      }),
      textField(f, { id: 'setup', name: 'current_setup', label: l.currentSetup }),
      textField(f, { id: 'notes', name: 'notes', label: l.notes }),
    ].join('\n          ')
  }
  return [
    inputField(f, {
      id: 'email',
      name: 'email',
      label: l.email,
      type: 'email',
      required: true,
      attrs: 'autocomplete="email" inputmode="email" maxlength="254"',
    }),
    inputField(f, {
      id: 'name',
      name: 'full_name',
      label: l.fullName,
      attrs: 'autocomplete="name" maxlength="200"',
    }),
    inputField(f, {
      id: 'city',
      name: 'city',
      label: l.city,
      attrs: 'autocomplete="address-level2" maxlength="120"',
    }),
    `<div class="if-field"><label for="if-os">${esc(l.os)}${optionalTag(f)}</label><select id="if-os" name="os"><option value="">${esc(l.osNone)}</option><option value="android">${esc(l.osAndroid)}</option><option value="ios">${esc(l.osIos)}</option><option value="both">${esc(l.osBoth)}</option></select></div>`,
    textField(f, { id: 'notes', name: 'notes', label: l.notes }),
  ].join('\n          ')
}

function interestSection(t, audience) {
  const f = t.interest
  const copy = f[audience]
  return `<section class="section" id="interest">
    <div class="container">
      <div class="sec-intro" data-stagger>
        <div class="sec-eyebrow">${esc(f.eyebrow)}</div>
        <h2 class="sec-title" style="margin-bottom:12px">${esc(copy.title)}</h2>
        <p class="sec-sub">${esc(copy.sub)}</p>
      </div>
      <form class="interest-form" id="interestForm" method="post" novalidate data-reveal>
        <div class="if-grid">
          ${interestFields(f, audience)}
        </div>
        <label class="if-consent"><input type="checkbox" id="if-consent" name="consent" required><span>${esc(f.consentBefore)}<a href="${legalPath(t, 'privacy')}" target="_blank" rel="noopener">${esc(f.consentLink)}</a>${esc(f.consentAfter)}</span></label>
        <div class="if-turnstile" id="interestTurnstile"></div>
        <div class="if-actions">
          <button type="submit" class="hero-cta1 if-submit" id="interestSubmit" disabled>${esc(copy.submit)}</button>
          <p class="if-status" id="interestStatus" role="status" aria-live="polite"></p>
        </div>
        <noscript><p class="if-noscript">${esc(f.noscript)} <a href="${mailto(t.footer.generalSubject)}">${CONTACT_EMAIL}</a></p></noscript>
      </form>
    </div>
  </section>`
}

const whatSection = (w) => `<section class="section section--alt" id="what">
    <div class="container what-grid">
      <div data-stagger>
        <div class="sec-eyebrow">${esc(w.eyebrow)}</div>
        <h2 class="sec-title">${esc(w.title)}</h2>
        <p class="what-def">${esc(w.def)}</p>${w.note ? `\n        <p class="what-note">${esc(w.note)}</p>` : ''}
      </div>
      <dl class="facts" data-reveal aria-label="${esc(w.factsLabel)}">
        ${w.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('\n        ')}
      </dl>
    </div>
  </section>`

const faqSection = (faq) => `<section class="section section--alt" id="faq">
    <div class="container">
      ${sectionIntro(faq.eyebrow, faq.title)}
      <div class="faq-list" data-stagger>
        ${faq.items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </div>
  </section>`

const scopeCards = (s) =>
  `<div class="scope-grid" data-stagger>${[s.does, s.doesnt].map((c) => `<div class="info-card"><h3>${esc(c.t)}</h3>${bullets(c.items)}</div>`).join('')}</div>`

const trialBlock = (tr) => `<div class="trial" data-reveal>
        <div><h3>${esc(tr.t)}</h3><p>${esc(tr.d)}</p></div>
        <ol>${tr.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>`

const cityCard = (id, c) =>
  `<div class="info-card" id="${id}"><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p><ul class="city-chips">${c.chips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`

function pageSections(t, audience) {
  const d = t[audience]
  const how = `<section class="section" id="how">
    <div class="container">
      ${sectionIntro(d.stepsEyebrow, d.stepsTitle)}
      <div class="steps-grid" id="stepsGrid" data-stagger>
        ${steps(d.steps)}
      </div>
    </div>
  </section>`

  if (audience === 'drivers') {
    return `${whatSection(d.what)}

  ${how}

  <section class="section section--tint" id="features">
    <div class="container">
      ${sectionIntro(d.featEyebrow, d.featTitle, d.featSub)}
      <div class="features-grid" id="featuresGrid" data-stagger>
        ${features(d.features, FEAT_ICONS)}
      </div>
      ${scopeCards(d.scope)}
    </div>
  </section>

  <section class="section" id="cities">
    <div class="container">
      ${sectionIntro(d.cities.eyebrow, d.cities.title, d.cities.sub)}
      <div class="cities-grid" data-stagger>
        ${cityCard('athens', d.cities.athens)}
        ${cityCard('thessaloniki', d.cities.thessaloniki)}
      </div>
      <p class="cities-more" data-reveal>${esc(d.cities.more)}</p>
    </div>
  </section>

  ${faqSection(d.faq)}`
  }

  return `${whatSection(d.what)}

  ${how}

  <section class="section section--tint" id="features">
    <div class="container">
      ${sectionIntro(d.featEyebrow, d.featTitle)}
      <div class="features-grid" id="featuresGrid" data-stagger>
        ${features(d.features)}
      </div>
      ${trialBlock(d.trial)}
    </div>
  </section>

  ${faqSection(d.faq)}`
}

function footerLinks(t) {
  const link = (audience, hash, label) =>
    `<a href="${pagePath(t, audience)}#${hash}">${esc(label)}</a>`
  const dl = t.footer.driversLinks
  const bl = t.footer.businessLinks
  return {
    drivers: [
      link('drivers', 'interest', dl[0]),
      link('drivers', 'how', dl[1]),
      link('drivers', 'cities', dl[2]),
      link('drivers', 'faq', dl[3]),
    ].join(''),
    business: [
      link('business', 'how', bl[0]),
      link('business', 'interest', bl[1]),
      link('business', 'faq', bl[2]),
    ].join(''),
  }
}

export function renderPage(code, audience = 'drivers') {
  const t = LOCALES[code]
  const d = t[audience]
  const depth = depthOf(t, audience)
  const isDrivers = audience === 'drivers'
  const links = footerLinks(t)

  const runtime = {
    locale: t.code,
    email: CONTACT_EMAIL,
    audience,
    interest: {
      endpoint: INTEREST.endpoint,
      siteKey: INTEREST.turnstileSiteKey,
      script: INTEREST.turnstileScript,
      privacyVersion: LEGAL_VERSIONS.privacy,
      copy: t.interest,
    },
  }

  const audienceLink = (a, cls) =>
    `<a${cls ? ` class="${cls}"` : ''} href="${pagePath(t, a)}"${a === audience ? ' aria-current="page"' : ''}>${esc(t.nav[a])}</a>`

  return `<!DOCTYPE html>
<html lang="${t.code}">
<head>
${head(t, {
  path: (l) => pagePath(l, audience),
  title: d.meta.title,
  description: d.meta.description,
  ogDescription: d.meta.ogDescription,
  depth,
  graph: structuredData(t, audience),
})}
</head>
<body>
<div class="shell">

  <header class="nav" data-enter>
    <a class="nav-brand" href="${t.path}" aria-label="${esc(t.legal.home)}">
      <img src="${assetAt(depth, 'assets/logo-68.png')}" alt="" width="24" height="32" decoding="async"/>
      <span>sPark</span>
    </a>
    <div class="nav-right">
      <nav class="nav-links" aria-label="${esc(t.audience.label)}">
        ${AUDIENCES.map((a) => audienceLink(a)).join('\n        ')}
      </nav>
      <div class="lang-switch" role="group" aria-label="${esc(t.langLabel)}">${langSwitch(t, (l) => pagePath(l, audience))}</div>
      <button class="theme-toggle" id="themeToggle" aria-label="${esc(t.themeToggle)}" title="${esc(t.themeToggle)}"></button>
      <a class="btn-primary" id="navCta" href="#interest" data-cta>${esc(d.cta1)}</a>
    </div>
  </header>

  <main>
  <section class="hero">
    <div class="hero-grid-bg"></div>
    <div class="hero-inner">
      <div data-stagger>
        <nav class="aud-toggle" aria-label="${esc(t.audience.label)}">
          ${AUDIENCES.map((a) => audienceLink(a, a === audience ? 'active' : '')).join('\n          ')}
        </nav>
        <div class="eyebrow">${esc(d.eyebrow)}</div>
        <h1>${esc(d.headline)}</h1>
        <p class="hero-sub">${esc(d.sub)}</p>
        <div class="hero-ctas">
          <a class="hero-cta1" id="heroCta1" href="#interest" data-cta>${esc(d.cta1)}</a>
          <a class="hero-cta2" href="#how">${esc(d.cta2)}</a>
        </div>
        ${isDrivers ? `${storeBadges(d.badges)}\n        ` : ''}<div class="hero-chips" id="heroChips">
          ${chips(d.chips)}
        </div>
      </div>

      <div class="hero-visual" data-reveal="scale">
        <div class="hero-device">
        ${isDrivers ? phoneMock(t, depth) : dashMock(t, depth)}
        <p class="mock-caption">${esc(isDrivers ? t.phone.caption : t.dash.caption)}</p>
        </div>
      </div>
    </div>
  </section>

  ${pageSections(t, audience)}

  ${interestSection(t, audience)}

  <section class="cta-section">
    <div class="cta-band" data-reveal="scale">
      <div class="cta-band-bg"></div>
      <div class="cta-row">
        <div class="cta-copy">
          <h2>${esc(d.ctaHead)}</h2>
          <p>${esc(d.ctaSub)}</p>
        </div>
        <a class="cta-btn" id="ctaBtn" href="#interest" data-cta>${esc(d.cta1)}</a>
      </div>
    </div>
    <div class="social-row" data-reveal>
      <span>${esc(t.footer.followTitle)}</span>
      ${socialLinks(t)}
    </div>
  </section>
  </main>

  <footer class="footer">
    <div class="footer-grid" data-stagger>
      <div>
        <div class="footer-brand-row"><img src="${assetAt(depth, 'assets/logo-68.png')}" alt="" width="23" height="30" loading="lazy" decoding="async"/><span>sPark</span></div>
        <p class="footer-desc">${esc(t.footer.desc)}</p>
      </div>
      <div>
        <div class="footer-col-title">${esc(t.footer.driversTitle)}</div>
        <div class="footer-links">${links.drivers}</div>
      </div>
      <div>
        <div class="footer-col-title">${esc(t.footer.businessTitle)}</div>
        <div class="footer-links">${links.business}</div>
      </div>
      <div>
        <div class="footer-col-title">${esc(t.footer.contactTitle)}</div>
        <div class="footer-links">
          <a class="footer-email" href="${mailto(t.footer.generalSubject)}">${CONTACT_EMAIL}</a>
          <span class="footer-note">${esc(t.footer.contactNote)}</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>${esc(t.footer.rights)} · ${esc(t.legal.updated)}: <time datetime="${LAST_UPDATED}">${esc(formatDate(code, LAST_UPDATED))}</time></span>
      ${legalLinks(t)}
      <span>${esc(t.footer.place)}</span>
    </div>
  </footer>

</div>
<script>window.__SPARK__ = ${JSON.stringify(runtime)};</script>
<script src="${assetAt(depth, 'main.js')}"></script>
</body>
</html>
`
}

const resolveTokens = (text, code) =>
  Object.entries(tokensFor(code)).reduce(
    (out, [token, value]) => out.split(token).join(value),
    text,
  )

const linkify = (text, code) =>
  [CONTACT_EMAIL, PRIVACY_EMAIL].reduce(
    (out, email) => out.split(email).join(`<a href="mailto:${email}">${email}</a>`),
    esc(resolveTokens(text, code)),
  )

const cell = (tag, text, code) => `<${tag}>${linkify(text, code)}</${tag}>`

function legalBlock(block, code) {
  if (typeof block === 'string') return `<p>${linkify(block, code)}</p>`
  if (block.ul) return `<ul>${block.ul.map((i) => `<li>${linkify(i, code)}</li>`).join('')}</ul>`
  if (block.ol) return `<ol>${block.ol.map((i) => `<li>${linkify(i, code)}</li>`).join('')}</ol>`
  const { head: header, rows } = block.table
  return `<div class="legal-table"><table><thead><tr>${header.map((h) => cell('th', h, code)).join('')}</tr></thead><tbody>${rows
    .map((row) => `<tr>${row.map((c) => cell('td', c, code)).join('')}</tr>`)
    .join('')}</tbody></table></div>`
}

export function renderLegalPage(code, kind) {
  const t = LOCALES[code]
  const doc = LEGAL[code][kind]
  const depth = t.dir ? 2 : 1
  const pathOf = (l) => legalPath(l, kind)
  const updated = new Date(`${doc.updated}T00:00:00Z`).toLocaleDateString(code, {
    dateStyle: 'long',
    timeZone: 'UTC',
  })
  const navLink = (k) =>
    `<a href="${legalPath(t, k)}"${k === kind ? ' aria-current="page"' : ''}>${esc(t.legal[k])}</a>`

  return `<!DOCTYPE html>
<html lang="${t.code}">
<head>
${head(t, { path: pathOf, title: `${doc.title} — sPark`, description: doc.description, ogDescription: doc.description, depth })}
</head>
<body>
<div class="shell">

  <header class="nav">
    <a class="nav-brand" href="${t.path}" aria-label="${esc(t.legal.home)}">
      <img src="${assetAt(depth, 'assets/logo-68.png')}" alt="" width="24" height="32" decoding="async"/>
      <span>sPark</span>
    </a>
    <div class="nav-right">
      <nav class="nav-links" aria-label="${esc(t.legal.footerLabel)}">
        ${LEGAL_KINDS.map(navLink).join('\n        ')}
      </nav>
      <div class="lang-switch" role="group" aria-label="${esc(t.langLabel)}">${langSwitch(t, pathOf)}</div>
      <button class="theme-toggle" id="themeToggle" aria-label="${esc(t.themeToggle)}" title="${esc(t.themeToggle)}"></button>
    </div>
  </header>

  <main class="legal">
    <article class="legal-doc">
      <h1>${esc(doc.title)}</h1>
      <p class="legal-updated">${esc(t.legal.updated)}: <time datetime="${doc.updated}">${esc(updated)}</time></p>
      ${doc.intro.map((p) => `<p class="legal-intro">${linkify(p, code)}</p>`).join('\n      ')}
      <nav class="legal-toc" aria-label="${esc(t.legal.toc)}">
        <h2>${esc(t.legal.toc)}</h2>
        <ol>${doc.sections.map((s) => `<li><a href="#${s.id}">${esc(s.h)}</a></li>`).join('')}</ol>
      </nav>
      ${doc.sections
        .map(
          (s) => `<section id="${s.id}">
        <h2>${esc(s.h)}</h2>
        ${s.body.map((b) => legalBlock(b, code)).join('\n        ')}
      </section>`,
        )
        .join('\n      ')}
    </article>
  </main>

  <footer class="footer">
    <div class="footer-bottom">
      <span>${esc(t.footer.rights)}</span>
      ${legalLinks(t)}
      <a class="footer-email" href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>
    </div>
  </footer>

</div>
<script src="${assetAt(depth, 'main.js')}"></script>
</body>
</html>
`
}
