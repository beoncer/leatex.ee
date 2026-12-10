/**
 * Build runtime market overlays + KB articles from translation packs.
 * Usage: node scripts/wire-market-overlays.mjs da|de|all
 */
import fs from 'fs'
import path from 'path'

const ROOT = process.cwd()
const arg = (process.argv[2] || 'all').toLowerCase()

const MARKETS = {
  da: {
    packDir: 'i18n/translations/da',
    routesFile: 'i18n/translations/dk-routes.json',
    outPrefix: 'dk',
    locale: 'da',
    kbOut: 'content/teadmistebaas/da',
    defaultCta: '"Bed om tilbud"',
    uiExtras: {
      aboutPage: {
        headerFallback: 'Om os',
        breadcrumb: 'Om os',
        eyebrow: 'Om os',
        promisesEyebrow: 'Løfter',
      },
      portfolioPage: {
        loadError: 'Kunne ikke indlæse referencer',
        headerFallback: 'Referencer',
        error: 'Fejl',
        tryAgain: 'Prøv igen',
        breadcrumb: 'Referencer',
        eyebrow: 'Arbejder',
        all: 'Alle',
        general: 'Generelt',
        viewImage: 'Se billede',
        emptyTitle: 'Ingen referencer fundet',
        emptyBody: 'Prøv at ændre filteret',
        showAll: 'Vis alle',
        achievements: 'Resultater',
        close: 'Luk',
      },
      productDetail: {
        sending: 'Sender…',
        relatedProducts: 'Relaterede produkter',
        validationName: 'Udfyld venligst alle felter.',
        validationEmail: 'Indtast en gyldig e-mailadresse.',
        validationPhone: 'Indtast et gyldigt telefonnummer.',
        validationMessage: 'Udfyld venligst alle felter.',
      },
    },
  },
  de: {
    packDir: 'i18n/translations/de',
    routesFile: 'i18n/translations/de-routes.json',
    outPrefix: 'de',
    locale: 'de',
    kbOut: 'content/teadmistebaas/de',
    defaultCta: '"Angebot anfordern"',
    uiExtras: {
      benefits: {
        title: 'Schneller und einfacher Service',
        fastDelivery: 'Schnelle Lieferung in 3–4 Tagen',
        bestPrice: 'Bestpreisgarantie',
      },
      home: {
        categoriesEyebrow: 'Produktkategorien',
        categoriesIntro: 'Entdecken Sie unser Sortiment: Taschen und Verpackungen mit Logodruck.',
        whyEyebrow: 'Unsere Vorteile',
        whyIntro: 'Wir bieten hohe Qualität, wettbewerbsfähige Preise und persönlichen Service.',
        featuredEyebrow: 'Beliebte Produkte',
        featuredTitle: 'Beliebte Produkte',
        featuredIntro: 'Eine Auswahl der Favoriten unserer Kunden.',
        featuredEmpty: 'Derzeit keine beliebten Produkte.',
        knowledgeEyebrow: 'Tipps und Guides',
        knowledgeTitle: 'Nützliche Lektüre',
        knowledgeDescription:
          'Praktische Tipps, die Ihnen helfen, die richtigen Taschen und den richtigen Druck für Ihr Unternehmen zu wählen.',
        knowledgeCta: 'Wissensdatenbank entdecken →',
        ctaEyebrow: 'Schnelle Antwort',
        ctaTitle: 'Angebot innerhalb eines Werktags!',
        ctaDescription: 'Füllen Sie eine kurze Anfrage aus und erhalten Sie schnell ein persönliches Angebot.',
        ctaButton: 'Angebot anfordern',
        heroTitle: 'Papiertaschen und Baumwolltaschen für Ihre Marke!',
        heroSubtitle: 'Umweltfreundliche Taschen mit Logodruck — Firmengeschenke, Shoppingtaschen und Werbung.',
        heroPrimary: 'Angebot anfordern',
        heroSecondary: 'Produkte ansehen',
        ecoBadge: 'Umweltfreundliche Produkte',
      },
      aboutPage: {
        headerFallback: 'Über uns',
        breadcrumb: 'Über uns',
        eyebrow: 'Über uns',
        promisesEyebrow: 'Versprechen',
      },
      portfolioPage: {
        loadError: 'Referenzen konnten nicht geladen werden',
        headerFallback: 'Referenzen',
        error: 'Fehler',
        tryAgain: 'Erneut versuchen',
        breadcrumb: 'Referenzen',
        eyebrow: 'Arbeiten',
        all: 'Alle',
        general: 'Allgemein',
        viewImage: 'Bild anzeigen',
        emptyTitle: 'Keine Referenzen gefunden',
        emptyBody: 'Versuchen Sie, den Filter zu ändern',
        showAll: 'Alle anzeigen',
        achievements: 'Ergebnisse',
        close: 'Schließen',
      },
      productDetail: {
        sending: 'Wird gesendet…',
        relatedProducts: 'Verwandte Produkte',
        validationName: 'Bitte füllen Sie alle Felder aus.',
        validationEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        validationPhone: 'Bitte geben Sie eine gültige Telefonnummer ein.',
        validationMessage: 'Bitte füllen Sie alle Felder aus.',
      },
      articleCta: {
        '/riidest-kotid': {
          title: 'Suchen Sie Baumwolltaschen mit Logo für Ihr Unternehmen?',
          body: 'Entdecken Sie unser Sortiment an Stofftaschen und fordern Sie ein maßgeschneidertes Angebot an.',
        },
        '/paberkotid': {
          title: 'Brauchen Sie Papiertaschen mit Logo?',
          body: 'Sehen Sie das Sortiment an Papiertaschen oder fordern Sie schnell einen Preis für Ihre Auflage an.',
        },
        '/nooriga-kotid': {
          title: 'Passen Kordelzugbeutel zu Ihnen?',
          body: 'Finden Sie bedruckbare Kordelzugbeutel für Geschenke, Events und Verpackung.',
        },
        '/sussikotid': {
          title: 'Turnbeutel mit Logo für Events oder Schulen?',
          body: 'Sehen Sie das Sortiment an Turnbeuteln und fordern Sie ein Angebot für Ihre Marke an.',
        },
      },
    },
  },
}

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))
}

function writeJson(rel, data) {
  const out = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, JSON.stringify(data, null, 2) + '\n')
  console.log('wrote', rel)
}

function deepMerge(base, over) {
  if (Array.isArray(over)) return over.slice()
  if (over && typeof over === 'object') {
    const out = base && typeof base === 'object' && !Array.isArray(base) ? { ...base } : {}
    for (const [k, v] of Object.entries(over)) {
      out[k] = deepMerge(out[k], v)
    }
    return out
  }
  return over === undefined ? base : over
}

function materializeKb(cfg) {
  const SRC = path.join(ROOT, cfg.packDir)
  const OUT = path.join(ROOT, cfg.kbOut)
  const routes = readJson(cfg.routesFile)
  const coverByLocal = Object.fromEntries(
    Object.entries(routes.knowledgeBase || {}).map(([et, local]) => [local, et])
  )

  fs.rmSync(OUT, { recursive: true, force: true })
  fs.mkdirSync(OUT, { recursive: true })

  const files = fs.readdirSync(SRC).filter((f) => /^1[2-7]-kb-.*\.md$/.test(f))
  const articleRe =
    /## ARTICLE:\s*(\S+)\s*\n-+\s*\n+```yaml\n([\s\S]*?)\n```\s*\n([\s\S]*?)(?=\n---+|\n## ARTICLE:|\n# Knowledge|\s*$)/g

  let count = 0
  for (const file of files) {
    const raw = fs.readFileSync(path.join(SRC, file), 'utf8')
    let match
    articleRe.lastIndex = 0
    while ((match = articleRe.exec(raw))) {
      const translationKey = match[1]
      const yaml = match[2]
      const body = match[3].trim()
      const slug = yaml.match(/^slug:\s*(\S+)/m)?.[1]
      const id = yaml.match(/^id:\s*(\S+)/m)?.[1] || translationKey
      if (!slug) {
        console.warn('No slug for', translationKey)
        continue
      }

      const etSlug = coverByLocal[slug]
      let coverImage = etSlug
        ? `/knowledge-base/covers/${etSlug}.webp`
        : `/knowledge-base/covers/${slug}.webp`
      const etFile = etSlug && path.join(ROOT, 'content/teadmistebaas/et', `${etSlug}.md`)
      let relatedArticles = []
      let relatedProductCategories = []
      let publishedAt = '2026-03-03'
      let updatedAt = '2026-12-09'
      let priority = 'launch'
      let featured = false
      if (etFile && fs.existsSync(etFile)) {
        const et = fs.readFileSync(etFile, 'utf8')
        const c = et.match(/^coverImage:\s*(.+)$/m)?.[1]?.trim()
        if (c) coverImage = c.replace(/^['"]|['"]$/g, '')
        const p = et.match(/^publishedAt:\s*(.+)$/m)?.[1]?.trim()
        if (p) publishedAt = p.replace(/^['"]|['"]$/g, '')
        const u = et.match(/^updatedAt:\s*(.+)$/m)?.[1]?.trim()
        if (u) updatedAt = u.replace(/^['"]|['"]$/g, '')
        const pr = et.match(/^priority:\s*(\S+)/m)?.[1]
        if (pr) priority = pr
        featured = /featured:\s*true/.test(et)
        const rel = et.match(/^relatedArticles:\n((?:  - .+\n?)*)/m)
        if (rel) relatedArticles = [...rel[1].matchAll(/- (.+)/g)].map((m) => m[1].trim())
        const rpc = et.match(/^relatedProductCategories:\n((?:  - .+\n?)*)/m)
        if (rpc) relatedProductCategories = [...rpc[1].matchAll(/- (.+)/g)].map((m) => m[1].trim())
      }

      const get = (key) => yaml.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.trim()

      const faqLines = []
      const faqBlock = yaml.match(/^faq:\n((?:  .*\n?)*)/m)
      if (faqBlock) {
        faqLines.push('faq:')
        for (const line of faqBlock[1].split('\n')) {
          if (line.trim()) faqLines.push(line)
        }
      }

      const cta = get('cta_label') || cfg.defaultCta
      const front = [
        '---',
        `id: ${id}`,
        `translationKey: ${get('translationKey') || id}`,
        `locale: ${cfg.locale}`,
        `slug: ${slug}`,
        `title: ${get('title')}`,
        `seoTitle: ${get('seoTitle')}`,
        `seoDescription: ${get('seoDescription')}`,
        `excerpt: ${get('excerpt')}`,
        `category: ${get('category')}`,
        `tags: ${get('tags') || '[]'}`,
        `primaryKeyword: ${get('primaryKeyword')}`,
        `secondaryKeywords: ${get('secondaryKeywords') || '[]'}`,
        'status: published',
        `priority: ${priority}`,
        `featured: ${featured}`,
        `coverImage: ${coverImage}`,
        `coverImageAlt: ${get('coverImageAlt')}`,
        relatedProductCategories.length
          ? `relatedProductCategories:\n${relatedProductCategories.map((x) => `  - ${x}`).join('\n')}`
          : null,
        relatedArticles.length
          ? `relatedArticles:\n${relatedArticles.map((x) => `  - ${x}`).join('\n')}`
          : null,
        'author: Leatex',
        `publishedAt: '${publishedAt}'`,
        `updatedAt: '${updatedAt}'`,
        ...faqLines,
        'cta:',
        `  title: ${cta}`,
        `  text: ${cta}`,
        `  label: ${cta}`,
        '---',
        '',
        body,
        '',
      ].filter((x) => x != null)

      fs.writeFileSync(path.join(OUT, `${slug}.md`), front.join('\n'))
      count++
    }
  }
  console.log(`Wrote ${count} ${cfg.locale} KB articles to ${cfg.kbOut}`)
  return count
}

function wireOne(code) {
  const cfg = MARKETS[code]
  if (!cfg) throw new Error(`Unknown market ${code}`)
  const pack = cfg.packDir
  const prefix = cfg.outPrefix
  const dataDir = 'src/lib/market/data'

  // routes already drafted — keep in sync from translations copy
  writeJson(`${dataDir}/${prefix}-routes.json`, readJson(cfg.routesFile))

  writeJson(`${dataDir}/${prefix}-seo.json`, readJson(`${pack}/03-seo.json`))
  writeJson(`${dataDir}/${prefix}-cms.json`, readJson(`${pack}/02-cms-pages.json`))
  writeJson(`${dataDir}/${prefix}-products.json`, readJson(`${pack}/04-products.json`))
  writeJson(`${dataDir}/${prefix}-kb-ui.json`, readJson(`${pack}/11-kb-ui.json`))
  writeJson(`${dataDir}/${prefix}-guarantees.json`, readJson(`${pack}/06-guarantees.json`))

  const seUi = readJson('src/lib/market/data/se-ui.json')
  const packUi = readJson(`${pack}/01-ui.json`)
  const ui = deepMerge(deepMerge(seUi, packUi), {
    note: `${cfg.locale.toUpperCase()} UI chrome for NEXT_PUBLIC_MARKET=${prefix === 'dk' ? 'dk' : 'de'}`,
    ...cfg.uiExtras,
  })
  writeJson(`${dataDir}/${prefix}-ui.json`, ui)

  const n = materializeKb(cfg)
  if (n < 20) throw new Error(`${code}: expected ~25 KB articles, got ${n}`)
}

const targets =
  arg === 'all' ? ['da', 'de'] : arg === 'dk' ? ['da'] : arg === 'da' || arg === 'de' ? [arg] : null
if (!targets) {
  console.error('Usage: node scripts/wire-market-overlays.mjs da|de|dk|all')
  process.exit(1)
}

for (const t of targets) wireOne(t)
console.log('Done:', targets.join(', '))
