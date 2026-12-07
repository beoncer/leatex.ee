/**
 * Builds a complete EE → translation-ready locale pack.
 * Source of truth: live Supabase + repository content/UI.
 */
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { config as loadEnv } from 'dotenv'

loadEnv({ path: '.env.local' })

const ROOT = process.cwd()
const OUT = path.join(ROOT, 'i18n', 'source', 'et')
const LOCALE = 'et'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function fetchTable(table) {
  const { data, error } = await supabase.from(table).select('*')
  if (error) return { table, ok: false, error: error.message, rows: [] }
  return { table, ok: true, error: null, rows: data || [] }
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function writeJson(rel, data) {
  const full = path.join(OUT, rel)
  ensureDir(path.dirname(full))
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n')
  return full
}

function writeText(rel, text) {
  const full = path.join(OUT, rel)
  ensureDir(path.dirname(full))
  fs.writeFileSync(full, text.endsWith('\n') ? text : text + '\n')
  return full
}

function clean(value) {
  if (value == null) return null
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') return value
  return value
}

/** Extract FAQ/hardcoded arrays from TSX source by simple section scraping */
function readFile(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8')
}

function extractQuotedStrings(source) {
  const found = []
  const re = /(['"`])((?:\\.|(?!\1)[^\\])*?)\1/gs
  let m
  while ((m = re.exec(source))) {
    let s = m[2]
    s = s
      .replace(/\\n/g, '\n')
      .replace(/\\'/g, "'")
      .replace(/\\"/g, '"')
      .replace(/\\`/g, '`')
      .trim()
    if (!s || s.length < 2) continue
    if (s.includes('${')) continue
    found.push(s)
  }
  return found
}

function isTranslatableUiString(s) {
  if (!s || s.length < 2 || s.length > 500) return false
  if (/^(https?:|\/|data:|#|[a-z]+-[\w-]+$)/i.test(s)) return false
  if (/^(flex|grid|text-|bg-|border-|w-|h-|p-|m-|gap-|rounded|font-|items-|justify-|absolute|relative|hidden|block|inline)/.test(s))
    return false
  if (/^[0-9._\-/:]+$/.test(s)) return false
  if (s.includes('className') || s.includes('supabase') || s.includes('px-') || s.includes('sm:')) return false
  // keep Estonian or known UI English labels that appear on EE site rarely
  const hasLetter = /[A-Za-zÄÖÜÕäöüõŠŽšž]/.test(s)
  return hasLetter
}

const manifest = {
  locale: LOCALE,
  generatedAt: new Date().toISOString(),
  currency: 'EUR',
  pricesExVat: true,
  sources: [],
  counts: {},
  files: [],
  gaps: [],
}

function track(file, count, source) {
  manifest.files.push({ file, count, source })
  manifest.counts[file] = count
}

// ---------- build ----------
ensureDir(OUT)

// 1) Company / NAP
const company = {
  brand: 'Leatex',
  legalName: 'Leatex OÜ',
  domain: 'https://www.leatex.ee',
  email: 'pavel@leatex.ee',
  phone: '+37259197172',
  address: 'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald',
  currency: 'EUR',
  pricesNote: 'Hinnad on indikatiivsed ja ei sisalda käibemaksu',
}
writeJson('company.json', company)
track('company.json', Object.keys(company).length, 'hardcoded NAP + business rules')

// 2) website_content — every key
{
  const res = await fetchTable('website_content')
  manifest.sources.push(res)
  const byPage = {}
  const flat = {}
  for (const row of res.rows) {
    const page = row.page || 'unknown'
    byPage[page] ||= {}
    byPage[page][row.key] = {
      value: clean(row.value),
      link: clean(row.link),
      id: row.id,
      updated_at: row.updated_at,
    }
    flat[`${page}::${row.key}`] = clean(row.value) ?? clean(row.link) ?? ''
  }
  writeJson('cms/website_content.by-page.json', byPage)
  writeJson('cms/website_content.flat.json', flat)
  writeJson('cms/website_content.raw.json', res.rows)
  track('cms/website_content.by-page.json', res.rows.length, 'supabase.website_content')
  track('cms/website_content.flat.json', Object.keys(flat).length, 'supabase.website_content')
}

// 3) SEO
{
  const res = await fetchTable('seo_metadata')
  manifest.sources.push(res)
  const pages = {}
  for (const row of res.rows) {
    const key = row.page || row.page_slug || row.id
    pages[key] = {
      title: clean(row.title),
      description: clean(row.description),
      keywords: clean(row.keywords),
      og_title: clean(row.og_title),
      og_description: clean(row.og_description),
      canonical: clean(row.canonical_url || row.canonical),
      robots: clean(row.robots),
    }
  }
  // code fallbacks
  const seoTs = readFile('src/lib/seo.ts')
  const fallbacks = {
    home: {
      title: 'Paberkotid ja riidest kotid logoga',
      description:
        'Leatex pakub kvaliteetseid paberkotte ja puuvillakotte logoga. Keskkonnasõbralikud ja bränditud pakendilahendused Eestis.',
      keywords: 'paberkotid, riidest kotid, logoga kotid, Leatex',
    },
    about: {
      title: 'Meist',
      description:
        'Leatex on Eesti ettevõte, mis pakub bränditavaid ja loodussõbralikke pakendilahendusi – paberkotid, puuvillakotid ja rohkem.',
      keywords: 'Leatex, meist, Eesti pakendid',
    },
    contact: {
      title: 'Kontakt - Leatex kotid ja pakendid',
      description:
        'Võta meiega ühendust ja küsi pakkumist kvaliteetsetele kottidele ja pakenditele. Kiire vastus ja personaalne teenindus.',
      keywords: 'kontakt, pakkumine, Leatex',
    },
    portfolio: {
      title: 'Portfoolio',
      description: 'Vaata Leatexi teostatud töid – bränditud kotid ja pakendid erinevatele ettevõtetele.',
      keywords: 'portfoolio, näidised, bränditud kotid',
    },
    products: {
      title: 'Keskkonnasõbralikud kotid ja pakendid ettevõtetele',
      description:
        'Leatex pakub ökoloogilisi paberkotte, puuvillakotte ja pakendilahendusi äriklientidele. Trükk sinu logo ja sõnumiga.',
      keywords: 'tooted, kotid, pakendid, ettevõtetele',
    },
    'paper-bags': {
      title: 'Paberkotid logoga',
      description: 'Kvaliteetsed paberkotid logoga – kraft ja värvilised lahendused bränditud pakendamiseks.',
      keywords: 'paberkotid, kraft, logoga kott',
    },
    'cotton-bags': {
      title: 'Riidest kottide müük',
      description: 'Riidest kotid logoga alates väikestest kogustest. Vastupidavad ja loodussõbralikud puuvillakotid.',
      keywords: 'riidest kotid, puuvillakotid, tote',
    },
    'drawstring-bags': {
      title: 'Nööriga kotid',
      description: 'Mugavad nööriga kotid logoga – ideaalsed üritustele, spordiks ja kinkepakendiks.',
      keywords: 'nööriga kotid, drawstring, paelaga kotid',
    },
    shoebags: {
      title: 'Sussikotid',
      description: 'Puuvillased sussikotid lastele ja täiskasvanutele – nöörkinnitusega ja bränditavad.',
      keywords: 'sussikotid, kingakotid, lastele',
    },
    knowledge_base: {
      title: 'Teadmistebaas – nõuanded kottidele ja trükile',
      description:
        'Praktilised nõuanded ja juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta. Leia oma ettevõttele sobiv lahendus.',
    },
    product_not_found: {
      title: 'Toodet ei leitud',
      description: 'Kahjuks ei leidnud me otsitud toodet. Proovige vaadata teisi kvaliteetseid kotte ja pakendeid.',
    },
  }
  writeJson('seo/db.json', pages)
  writeJson('seo/fallbacks.json', fallbacks)
  writeText('seo/seo.ts.source.txt', seoTs)
  track('seo/db.json', Object.keys(pages).length, 'supabase.seo_metadata')
  track('seo/fallbacks.json', Object.keys(fallbacks).length, 'src/lib/seo.ts')
}

// 4) Products
{
  const res = await fetchTable('products')
  manifest.sources.push(res)
  const index = []
  for (const prod of res.rows.sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'et'))) {
    const slug = prod.slug || prod.id
    const entry = {
      id: prod.id,
      slug,
      name: clean(prod.name),
      type: clean(prod.type),
      model: clean(prod.model || prod.model_number),
      description: clean(prod.description),
      long_description: clean(prod.long_description || prod.content),
      seo_title: clean(prod.seo_title),
      seo_description: clean(prod.seo_description),
      seo_keywords: clean(prod.seo_keywords),
      material: clean(prod.material),
      sizes: prod.sizes ?? null,
      colors: prod.colors ?? null,
      color_images: prod.color_images ?? null,
      badges: prod.badges ?? null,
      base_price: prod.base_price ?? null,
      technical_details: prod.technical_details ?? null,
      print_options: prod.print_options ?? null,
      main_color: clean(prod.main_color),
      priority: prod.priority ?? null,
      visible: prod.visible ?? null,
      image: clean(prod.image || prod.image_url),
      updated_at: prod.updated_at,
      created_at: prod.created_at,
      raw: prod,
    }
    writeJson(`products/${slug}.json`, entry)
    index.push({
      slug,
      name: entry.name,
      type: entry.type,
      seo_title: entry.seo_title,
      description: entry.description,
    })
  }
  writeJson('products/_index.json', index)
  track('products/*', res.rows.length, 'supabase.products')
}

// 5) Portfolio
{
  const res = await fetchTable('portfolio')
  manifest.sources.push(res)
  const items = res.rows.map((row) => ({
    id: row.id,
    title: clean(row.title || row.name),
    description: clean(row.description),
    client: clean(row.client),
    category: clean(row.category),
    alt: clean(row.alt || row.image_alt),
    visible: row.visible,
    order: row.order,
    image: clean(row.image || row.image_url),
    raw: row,
  }))
  writeJson('portfolio/items.json', items)
  track('portfolio/items.json', items.length, 'supabase.portfolio')
}

// 6) Guarantees / benefits
{
  const res = await fetchTable('guarantees')
  manifest.sources.push(res)
  writeJson(
    'guarantees.json',
    res.rows.map((g) => ({
      id: g.id,
      title: clean(g.title || g.name),
      description: clean(g.description || g.text || g.content),
      icon: clean(g.icon),
      raw: g,
    }))
  )
  track('guarantees.json', res.rows.length, 'supabase.guarantees')
}

// 7) Blog
{
  const posts = await fetchTable('blog_posts')
  const featured = await fetchTable('featured_blog_posts')
  manifest.sources.push(posts, featured)
  const index = []
  for (const post of posts.rows) {
    const slug = post.slug || post.id
    const entry = {
      id: post.id,
      slug,
      title: clean(post.title),
      excerpt: clean(post.excerpt),
      content: clean(post.content),
      seo_title: clean(post.seo_title),
      seo_description: clean(post.seo_description),
      seo_keywords: clean(post.seo_keywords),
      author: clean(post.author),
      status: clean(post.status),
      published_at: post.published_at || post.created_at,
      updated_at: post.updated_at,
      raw: post,
    }
    writeJson(`blog/posts/${slug}.json`, entry)
    writeText(`blog/posts/${slug}.md`, `# ${entry.title || slug}\n\n${entry.excerpt || ''}\n\n${entry.content || ''}\n`)
    index.push({ slug, title: entry.title, seo_title: entry.seo_title, excerpt: entry.excerpt })
  }
  writeJson('blog/_index.json', index)
  writeJson('blog/featured.json', featured.rows)
  track('blog/posts/*', posts.rows.length, 'supabase.blog_posts')
}

// 8) Site settings
{
  const res = await fetchTable('site_settings')
  manifest.sources.push(res)
  writeJson('site_settings.json', res.rows)
  track('site_settings.json', res.rows.length, 'supabase.site_settings')
}

// 9) Knowledge base articles — full structured + markdown
{
  const kbDir = path.join(ROOT, 'content/teadmistebaas/et')
  const files = fs.readdirSync(kbDir).filter((f) => f.endsWith('.md')).sort()
  const index = []
  for (const file of files) {
    const raw = fs.readFileSync(path.join(kbDir, file), 'utf8')
    const parsed = matter(raw)
    const slug = parsed.data.slug || file.replace(/\.md$/, '')
    const entry = {
      ...parsed.data,
      body: parsed.content.trim(),
      sourceFile: `content/teadmistebaas/et/${file}`,
    }
    writeJson(`knowledge-base/articles/${slug}.json`, entry)
    writeText(`knowledge-base/articles/${slug}.md`, raw)
    index.push({
      id: parsed.data.id,
      translationKey: parsed.data.translationKey,
      slug,
      title: parsed.data.title,
      seoTitle: parsed.data.seoTitle,
      seoDescription: parsed.data.seoDescription,
      category: parsed.data.category,
      status: parsed.data.status,
      featured: parsed.data.featured,
      priority: parsed.data.priority,
    })
  }
  writeJson('knowledge-base/_index.json', index)
  writeJson('knowledge-base/categories.json', JSON.parse(JSON.stringify({
    note: 'Package category IDs used in article frontmatter + UI labels',
    packageToUi: {
      cotton: 'riidest-kotid',
      paper: 'paberkotid',
      drawstring: 'nooriga-kotid',
      backpack: 'sussikotid',
      printing: 'trykk',
      environment: 'keskkond',
      sustainability: 'keskkond',
      business: 'ariklient',
    },
    uiLabels: {
      'riidest-kotid': 'Riidest kotid',
      paberkotid: 'Paberkotid',
      'nooriga-kotid': 'Nööriga kotid',
      sussikotid: 'Sussikotid',
      trykk: 'Trükk ja personaliseerimine',
      keskkond: 'Keskkond ja jätkusuutlikkus',
      ariklient: 'Ärikliendi nõuanded',
      all: 'Kõik artiklid',
    },
  })))
  // overview page copy
  writeJson('knowledge-base/overview.json', {
    eyebrow: 'Nõuanded ja juhendid',
    title: 'Teadmistebaas',
    description:
      'Praktilised nõuanded ja põhjalikud juhendid kottide, trükitehnoloogiate ning pakendilahenduste kohta. Leia oma ettevõttele sobiv lahendus.',
    featuredHeading: 'Esiletoodud',
    articlesHeading: 'Artiklid',
    searchPlaceholder: 'Otsi pealkirja, teema või märksõna järgi…',
    resultsLabel: 'tulemust',
    empty: 'Artikleid ei leitud. Proovi teist otsingut või kategooriat.',
    clearFilters: 'Tühjenda filtrid',
    backLink: '← Tagasi teadmistebaasi',
    homepageSection: {
      eyebrow: 'Nõuanded ja juhendid',
      title: 'Kasulikku lugemist',
      description:
        'Praktilised nõuanded, mis aitavad valida sinu ettevõttele sobivad kotid ja trükilahendused.',
      cta: 'Vaata teadmistebaasi →',
    },
  })
  track('knowledge-base/articles/*', files.length, 'content/teadmistebaas/et')
}

// 10) Legal pages full text
{
  for (const rel of ['src/app/privaatsus/page.tsx', 'src/app/ostutingimused/page.tsx']) {
    const src = readFile(rel)
    const name = path.basename(path.dirname(rel))
    writeText(`legal/${name}.source.tsx`, src)
    // extract visible text-ish JSX string literals
    const strings = extractQuotedStrings(src).filter(isTranslatableUiString)
    writeJson(`legal/${name}.strings.json`, strings)
    track(`legal/${name}.source.tsx`, strings.length, rel)
  }
}

// 11) UI dictionary — curated + exhaustive extracted strings
{
  const curated = {
    nav: {
      home: 'Avaleht',
      products: 'Tooted',
      portfolio: 'Portfoolio',
      knowledgeBase: 'Teadmistebaas',
      blog: 'Blogi',
      about: 'Meist',
      contact: 'Kontakt',
      requestQuote: 'Küsi pakkumist',
    },
    footer: {
      servicesHeading: 'Teenused',
      legalHeading: 'Õiguslik',
      quickLinksHeading: 'Kiirlingid',
      privacy: 'Privaatsuspoliitika',
      terms: 'Ostutingimused',
      copyright: '© {year} Leatex. Kõik õigused kaitstud.',
      blurb: 'Kvaliteetsed trükiteenused ja pakendilahendused. Pakume professionaalset teenust ja kõrge kvaliteeti.',
      cottonBags: 'Riidest kotid',
      paperBags: 'Paberkotid',
      drawstringBags: 'Nööriga kotid',
      shoeBags: 'Sussikotid',
    },
    common: {
      breadcrumbHome: 'Avaleht',
      loading: 'Laadimine…',
      notFoundProductTitle: 'Toodet ei leitud',
      notFoundProductBody: 'Kahjuks ei leidnud me otsitud toodet.',
      viewProducts: 'Vaata tooteid',
      requestQuote: 'Küsi pakkumist',
      fromPrice: 'Alates €{price}',
      askPrice: 'Küsi pakkumist',
      filtersClear: 'Tühjenda filtrid',
      search: 'Otsi',
      previous: 'Eelmine',
      next: 'Järgmine',
      readingTime: '{minutes} min lugemist',
      updated: 'Uuendatud {date}',
    },
    product: {
      size: 'Suurus',
      chooseSize: 'Vali suurus',
      color: 'Värv',
      chooseColor: 'Vali värv',
      calculatePrice: 'Arvuta hind',
      quantity: 'Kogus',
      printType: 'Trüki tüüp',
      noPrint: 'Ilma trükita',
      withPrint: 'Trükiga',
      pricePerItem: 'Hind/tk',
      total: 'Kokku',
      priceNote: '* Hinnad on indikatiivsed ja ei sisalda käibemaksu',
      addFiles: 'Lisa failid (logo, makett, joonis)',
      fileHint: 'PDF, PNG, JPG, WEBP, SVG, AI, EPS, ZIP, DOC/DOCX jt. Max 3 faili, kuni 4 MB / fail.',
      orderNote: 'Tellimus läheb töösse ainult peale pakkumise ja digitaalse mustandi kinnitust.',
      technicalDetails: 'Tehnilised andmed',
      material: 'Materjal',
      sizes: 'Suurused',
      colors: 'Värvid',
      badges: 'Märgised',
      model: 'Mudel',
      orderingFaq: 'Tellimisprotsessi KKK',
    },
    contactForm: {
      name: 'Nimi*',
      email: 'E-mail*',
      phone: 'Telefoninumber*',
      message: 'Lisainformatsioon*',
      submit: 'Küsi pakkumist',
      sendMessage: 'Saada sõnum',
    },
    catalog: {
      sortNewest: 'Uusimad',
      sortOldest: 'Vanimad',
      noProductsFilters: 'Tooteid ei leitud valitud filtritega',
      noProducts: 'Hetkel pole tooteid saadaval',
      productRangeCotton: 'Riidest kotid – tootevalik',
      productRangePaper: 'Paberkotid – tootevalik',
      productRangeDrawstring: 'Nööriga kotid – tootevalik',
      productRangeShoe: 'Sussikotid – tootevalik',
    },
    knowledgeGuidesOnCategories: {
      cottonTitle: 'Kasulikud nõuanded ja juhendid',
      cottonDescription: 'Loe, kuidas valida grammkaalu, trükki ja sobivat puuvillakotti oma brändile.',
      paperTitle: 'Kasulikud nõuanded ja juhendid',
      paperDescription: 'Loe, kuidas valida paberkoti suurust, sangasid, paberitüüpi ja trükilahendust.',
      drawstringTitle: 'Kasulikud nõuanded ja juhendid',
      drawstringDescription: 'Praktilised nõuanded nööriga kottide materjalide, kasutusvõimaluste ja trüki kohta.',
      shoeTitle: 'Kasulikud nõuanded ja juhendid',
      shoeDescription: 'Juhendid sussikottide valikuks koolidele, spordiklubidele ja üritustele.',
    },
  }

  // Extract from key public UI files
  const uiFiles = [
    'src/components/Navigation.tsx',
    'src/components/Footer.tsx',
    'src/components/TopBar.tsx',
    'src/components/sections/HeroSection.tsx',
    'src/components/sections/ProductCategoriesSection.tsx',
    'src/components/sections/WhyChooseUsSection.tsx',
    'src/components/sections/FeaturedProductsSection.tsx',
    'src/components/sections/CTASection.tsx',
    'src/components/sections/FAQSection.tsx',
    'src/components/sections/GuaranteesSection.tsx',
    'src/components/sections/BannerSection.tsx',
    'src/components/BenefitsPanel.tsx',
    'src/components/seo/OrderingFAQSection.tsx',
    'src/components/seo/OrderingFAQStructuredData.tsx',
    'src/components/seo/LocalBusinessSchema.tsx',
    'src/app/kontakt/ContactClient.tsx',
    'src/app/meist/MeistClient.tsx',
    'src/app/tooted/TootedClient.tsx',
    'src/app/portfoolio/PortfolioClient.tsx',
    'src/app/tooted/[slug]/ProductDetailClient.tsx',
    'src/app/riidest-kotid/CottonBagsClient.tsx',
    'src/app/paberkotid/PaperBagsClient.tsx',
    'src/app/nooriga-kotid/DrawstringBagsClient.tsx',
    'src/app/sussikotid/ShoeBagsClient.tsx',
    'src/components/knowledge-base/KnowledgeBaseClient.tsx',
    'src/components/knowledge-base/ArticleCTA.tsx',
    'src/components/knowledge-base/KnowledgeGuidesSection.tsx',
    'src/components/blog/BlogListPage.tsx',
    'src/components/blog/BlogPostPage.tsx',
    'src/components/blog/BlogHeroSection.tsx',
    'src/components/blog/BlogCTA.tsx',
    'src/components/blog/BlogSearch.tsx',
    'src/components/ui/FileUploadField.tsx',
    'src/components/product/ProductTechnicalDetails.tsx',
    'src/lib/pageData.ts',
    'src/lib/email.ts',
    'src/app/api/inquiry/route.ts',
    'src/hooks/usePricing.ts',
  ]

  const extractedByFile = {}
  const allExtracted = new Set()
  for (const file of uiFiles) {
    if (!fs.existsSync(path.join(ROOT, file))) continue
    const strings = extractQuotedStrings(readFile(file)).filter(isTranslatableUiString)
    extractedByFile[file] = strings
    strings.forEach((s) => allExtracted.add(s))
  }

  // FAQ sections hardcoded
  const faqSection = readFile('src/components/sections/FAQSection.tsx')
  const orderingFaq = readFile('src/components/seo/OrderingFAQSection.tsx')
  writeText('ui/faq-section.source.tsx', faqSection)
  writeText('ui/ordering-faq.source.tsx', orderingFaq)

  writeJson('ui/curated.json', curated)
  writeJson('ui/extracted-by-file.json', extractedByFile)
  writeJson('ui/extracted-all.json', [...allExtracted].sort((a, b) => a.localeCompare(b, 'et')))
  track('ui/curated.json', Object.keys(curated).length, 'manual curated EE UI')
  track('ui/extracted-all.json', allExtracted.size, 'extracted from public UI source files')
}

// 12) Email / inquiry templates
{
  writeText('email/email.ts.source.txt', readFile('src/lib/email.ts'))
  writeText('email/inquiry-route.ts.source.txt', readFile('src/app/api/inquiry/route.ts'))
  track('email/*', 2, 'inquiry + email templates')
}

// 13) Page route map for translators
{
  const routes = [
    { path: '/', name: 'Avaleht' },
    { path: '/tooted', name: 'Tooted' },
    { path: '/riidest-kotid', name: 'Riidest kotid' },
    { path: '/paberkotid', name: 'Paberkotid' },
    { path: '/nooriga-kotid', name: 'Nööriga kotid' },
    { path: '/sussikotid', name: 'Sussikotid' },
    { path: '/teadmistebaas', name: 'Teadmistebaas' },
    { path: '/teadmistebaas/[slug]', name: 'Teadmistebaasi artikkel' },
    { path: '/tooted/[slug]', name: 'Toote detail' },
    { path: '/portfoolio', name: 'Portfoolio' },
    { path: '/meist', name: 'Meist' },
    { path: '/kontakt', name: 'Kontakt' },
    { path: '/blogi', name: 'Blogi' },
    { path: '/blogi/[slug]', name: 'Blogipostitus' },
    { path: '/privaatsus', name: 'Privaatsuspoliitika' },
    { path: '/ostutingimused', name: 'Ostutingimused' },
  ]
  writeJson('routes.json', routes)
  track('routes.json', routes.length, 'public route map')
}

// Completeness checks
{
  const expected = {
    website_content: 192,
    products: 38,
    kb_articles: 25,
    portfolio: 27,
    guarantees: 6,
    blog_posts: 2,
    seo_rows: 13,
  }
  const actual = {
    website_content: manifest.counts['cms/website_content.by-page.json'] || 0,
    products: manifest.counts['products/*'] || 0,
    kb_articles: manifest.counts['knowledge-base/articles/*'] || 0,
    portfolio: manifest.counts['portfolio/items.json'] || 0,
    guarantees: manifest.counts['guarantees.json'] || 0,
    blog_posts: manifest.counts['blog/posts/*'] || 0,
    seo_rows: manifest.counts['seo/db.json'] || 0,
  }
  for (const [k, exp] of Object.entries(expected)) {
    if (actual[k] < exp) manifest.gaps.push(`${k}: expected >= ${exp}, got ${actual[k]}`)
  }
  // ensure every product/kb file exists
  const prodIndex = JSON.parse(fs.readFileSync(path.join(OUT, 'products/_index.json'), 'utf8'))
  for (const p of prodIndex) {
    if (!fs.existsSync(path.join(OUT, `products/${p.slug}.json`))) manifest.gaps.push(`missing product file ${p.slug}`)
  }
  const kbIndex = JSON.parse(fs.readFileSync(path.join(OUT, 'knowledge-base/_index.json'), 'utf8'))
  for (const a of kbIndex) {
    if (!fs.existsSync(path.join(OUT, `knowledge-base/articles/${a.slug}.json`))) {
      manifest.gaps.push(`missing kb file ${a.slug}`)
    }
  }
  manifest.completeness = { expected, actual, ok: manifest.gaps.length === 0 }
}

const i18nRoot = path.join(ROOT, 'i18n')
ensureDir(i18nRoot)
fs.writeFileSync(path.join(i18nRoot, '_manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
fs.writeFileSync(path.join(OUT, '..', '_manifest.json'), JSON.stringify(manifest, null, 2) + '\n')

// Root README for translators
const readme = `# Leatex translation source pack (ET)

Generated: ${manifest.generatedAt}

This pack contains **all public Estonian website text** needed to localize Leatex to other markets.

## Business constants (all markets)
- Currency: **EUR**
- Prices shown **without VAT** (ex-VAT / net)
- Keep price numerals unless a market has different commercial pricing

## Structure
- \`source/et/company.json\` — NAP / brand
- \`source/et/cms/\` — every \`website_content\` key (by page + flat + raw)
- \`source/et/seo/\` — DB SEO + code fallbacks
- \`source/et/products/\` — all products (38), one JSON each + index
- \`source/et/portfolio/\` — portfolio items
- \`source/et/guarantees.json\` — guarantees/benefits
- \`source/et/blog/\` — blog posts (JSON + Markdown)
- \`source/et/knowledge-base/\` — 25 articles (JSON + Markdown), categories, overview UI
- \`source/et/legal/\` — privacy + terms source
- \`source/et/ui/\` — curated UI dictionary + exhaustive extracted strings
- \`source/et/email/\` — enquiry/email templates
- \`source/et/routes.json\` — public route map
- \`_manifest.json\` — completeness report
- \`locales/{en,fi,lv,lt,sv,de}/\` — empty stubs for target markets

## How to translate
1. Copy \`source/et/\` → \`locales/<lang>/\` (or translate in place under locales).
2. Translate values only. Keep keys / ids / translationKey stable.
3. Knowledge Base: keep \`translationKey\` identical across locales; localize \`slug\`, title, body, SEO, FAQ, CTA, alt text.
4. Do not publish thin machine translations. Localize commercial/legal details per market.
5. Re-run \`node scripts/build-translation-pack.mjs\` after CMS/product changes, then re-diff.

## Completeness
See \`_manifest.json\`. Status: **${manifest.completeness.ok ? 'OK' : 'GAPS FOUND'}**
`

fs.writeFileSync(path.join(i18nRoot, 'README.md'), readme)
fs.writeFileSync(path.join(OUT, '..', 'README.md'), readme)

// Also create empty locale stubs for planned markets
for (const loc of ['en', 'fi', 'lv', 'lt', 'sv', 'de']) {
  const stub = path.join(ROOT, 'i18n', 'locales', loc, 'README.md')
  ensureDir(path.dirname(stub))
  fs.writeFileSync(
    stub,
    `# ${loc}\n\nCopy and translate from \`i18n/source/et/\`.\n\nKeep EUR + ex-VAT pricing rules.\n`
  )
}

console.log(JSON.stringify(manifest.completeness, null, 2))
console.log('Wrote pack to', path.join(ROOT, 'i18n'))
console.log('files', manifest.files.length, 'gaps', manifest.gaps)
