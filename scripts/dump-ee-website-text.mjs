import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { config as loadEnv } from 'dotenv'

loadEnv({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function allRows(table, select = '*', order) {
  let q = supabase.from(table).select(select)
  if (order) q = q.order(order.col, { ascending: order.asc !== false })
  const { data, error } = await q
  if (error) return { error: error.message, data: [] }
  return { data: data || [] }
}

const h = (level, text) => `${'#'.repeat(level)} ${text}\n\n`
const p = (text) => {
  if (text == null || text === '') return ''
  return `${String(text).trim()}\n\n`
}
const kv = (obj) =>
  Object.entries(obj)
    .filter(([, v]) => v != null && String(v).trim() !== '')
    .map(([k, v]) => `- **${k}:** ${String(v).trim()}`)
    .join('\n') + '\n\n'
const codeblock = (lang, text) => '```' + lang + '\n' + String(text).trim() + '\n```\n\n'

const out = []

out.push(h(1, 'Leatex EE — täielik veebisaidi tekstikogu'))
out.push(p(`Genereeritud: ${new Date().toISOString()}`))
out.push(
  p(
    'Allikas: live Supabase sisu + repositooriumi staatiline/markdown sisu (Eesti turg). Hõlmab SEO, CMS-tekste, tooteid, blogi, teadmistebaasi, juriidilisi lehti ja avaliku UI koodi.'
  )
)
out.push(
  p(
    'Hinnad on näidatud andmebaasist (EUR, ilma käibemaksuta, nagu saidil). Admin-liidese sisemised tehnilised tekstid on peamiselt välja jäetud, välja arvatud avalikku sisu mõjutavad osad.'
  )
)

out.push(h(2, '1. Ettevõtte kontakt ja NAP'))
out.push(
  kv({
    Nimi: 'Leatex OÜ / Leatex',
    Domeen: 'https://www.leatex.ee',
    Email: 'pavel@leatex.ee',
    Telefon: '+37259197172',
    Aadress: 'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald',
  })
)

out.push(h(2, '2. SEO metaandmed'))
const seo = await allRows('seo_metadata')
out.push(h(3, '2.1 Andmebaasist (seo_metadata)'))
if (seo.error) out.push(p(`DB viga: ${seo.error}`))
for (const row of seo.data) {
  out.push(h(4, String(row.page_slug || row.page || row.slug || row.id || 'page')))
  out.push(
    kv({
      title: row.title,
      description: row.description,
      keywords: row.keywords,
      og_title: row.og_title,
      og_description: row.og_description,
      canonical: row.canonical_url || row.canonical,
      robots: row.robots,
      updated_at: row.updated_at,
      raw_json: JSON.stringify(row),
    })
  )
}

out.push(h(3, '2.2 Koodi PAGE_FALLBACKS + seo.ts'))
out.push(codeblock('ts', fs.readFileSync('src/lib/seo.ts', 'utf8')))
out.push(h(3, '2.3 site.ts'))
out.push(codeblock('ts', fs.readFileSync('src/lib/site.ts', 'utf8')))
out.push(h(3, '2.4 Teadmistebaasi ülevaate meta + layout'))
out.push(codeblock('tsx', fs.readFileSync('src/app/teadmistebaas/page.tsx', 'utf8')))
out.push(codeblock('tsx', fs.readFileSync('src/app/layout.tsx', 'utf8')))

out.push(h(2, '3. CMS / website_content (kõik võtmed)'))
const wc = await allRows('website_content')
if (wc.error) out.push(p(`DB viga: ${wc.error}`))
const byPage = {}
for (const row of wc.data) {
  const page = row.page || 'unknown'
  byPage[page] = byPage[page] || []
  byPage[page].push(row)
}
for (const page of Object.keys(byPage).sort()) {
  out.push(h(3, `Leht/grupp: \`${page}\``))
  for (const row of byPage[page].sort((a, b) => String(a.key).localeCompare(String(b.key)))) {
    out.push(h(4, `\`${row.key}\``))
    out.push(p(row.value || ''))
    if (row.link) out.push(p(`Link/väli link: ${row.link}`))
    out.push(kv({ id: row.id, page: row.page, updated_at: row.updated_at }))
  }
}

out.push(h(2, '4. Garantiid / eelised (guarantees)'))
const gu = await allRows('guarantees', '*', { col: 'id' })
if (gu.error) out.push(p(`DB viga: ${gu.error}`))
for (const g of gu.data) {
  out.push(h(3, g.title || g.name || `Guarantee ${g.id}`))
  out.push(kv(g))
}

for (const table of ['faqs', 'faq', 'ordering_faqs', 'product_faqs', 'category_faqs']) {
  const res = await allRows(table)
  if (!res.error && res.data.length) {
    out.push(h(2, `FAQ tabel: ${table}`))
    for (const row of res.data) {
      out.push(h(3, row.question || row.title || String(row.id)))
      out.push(p(row.answer || row.content || ''))
      out.push(kv(row))
    }
  }
}

out.push(h(2, '5. Portfoolio'))
const port = await allRows('portfolio')
if (port.error) out.push(p(`DB viga: ${port.error}`))
for (const item of port.data) {
  out.push(h(3, item.title || item.name || `Portfolio ${item.id}`))
  out.push(kv(item))
}

out.push(h(2, '6. Blogi'))
for (const table of ['blog_content', 'blog_settings']) {
  const res = await allRows(table)
  if (!res.error && res.data.length) {
    out.push(h(3, `Tabel: ${table}`))
    for (const row of res.data) {
      out.push(h(4, row.key || String(row.id)))
      out.push(p(row.value || row.content || ''))
      out.push(kv(row))
    }
  }
}
const posts = await allRows('blog_posts')
out.push(h(3, 'Blogipostitused'))
if (posts.error) out.push(p(`DB viga: ${posts.error}`))
for (const post of posts.data) {
  out.push(h(4, post.title || post.slug))
  out.push(
    kv({
      slug: post.slug,
      excerpt: post.excerpt,
      seo_title: post.seo_title,
      seo_description: post.seo_description,
      seo_keywords: post.seo_keywords,
      published_at: post.published_at || post.created_at,
      updated_at: post.updated_at,
      status: post.status,
      author: post.author,
    })
  )
  if (post.content) {
    out.push(h(5, 'Sisu'))
    out.push(p(post.content))
  }
}
const featuredBlog = await allRows('featured_blog_posts')
if (!featuredBlog.error && featuredBlog.data.length) {
  out.push(h(3, 'Esiletoodud blogipostitused'))
  for (const row of featuredBlog.data) out.push(kv(row))
}

out.push(h(2, '7. Tooted (products)'))
const products = await allRows('products')
if (products.error) out.push(p(`DB viga: ${products.error}`))
out.push(p(`Kokku tooteid: ${products.data.length}`))
for (const prod of products.data.sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'et'))) {
  out.push(h(3, prod.name || prod.slug))
  const copy = { ...prod }
  // stringify nested objects for readability
  for (const key of Object.keys(copy)) {
    if (copy[key] && typeof copy[key] === 'object') {
      copy[key] = JSON.stringify(copy[key], null, 2)
    }
  }
  out.push(kv(copy))
}

out.push(h(2, '8. Kategooriad ja seotud tabelid'))
for (const table of [
  'category_pages',
  'categories',
  'product_categories',
  'product_types',
  'pricing_rules',
  'print_types',
  'colors',
  'materials',
]) {
  const res = await allRows(table)
  if (!res.error && res.data.length) {
    out.push(h(3, `Tabel: ${table}`))
    for (const row of res.data) {
      out.push(h(4, String(row.name || row.slug || row.title || row.id)))
      const copy = { ...row }
      for (const key of Object.keys(copy)) {
        if (copy[key] && typeof copy[key] === 'object') copy[key] = JSON.stringify(copy[key], null, 2)
      }
      out.push(kv(copy))
    }
  }
}
if (fs.existsSync('src/lib/categoryData.ts')) {
  out.push(h(3, 'categoryData.ts'))
  out.push(codeblock('ts', fs.readFileSync('src/lib/categoryData.ts', 'utf8')))
}
if (fs.existsSync('src/lib/categoryImages.ts')) {
  out.push(h(3, 'categoryImages.ts'))
  out.push(codeblock('ts', fs.readFileSync('src/lib/categoryImages.ts', 'utf8')))
}
if (fs.existsSync('src/lib/pageData.ts')) {
  out.push(h(3, 'pageData.ts (fallbackid + CMS mapping)'))
  out.push(codeblock('ts', fs.readFileSync('src/lib/pageData.ts', 'utf8')))
}

out.push(h(2, '9. Teadmistebaas'))
out.push(h(3, '9.1 Kategooriad / i18n / CTA / overview UI'))
for (const file of [
  'src/lib/knowledge-base/categories.ts',
  'src/lib/knowledge-base/i18n.ts',
  'src/components/knowledge-base/ArticleCTA.tsx',
  'src/components/knowledge-base/KnowledgeBaseClient.tsx',
  'src/components/knowledge-base/KnowledgeGuidesSection.tsx',
  'src/components/knowledge-base/RelatedArticles.tsx',
  'src/components/knowledge-base/ArticleToc.tsx',
  'src/components/knowledge-base/ArticleCard.tsx',
  'src/app/teadmistebaas/[slug]/page.tsx',
]) {
  if (fs.existsSync(file)) {
    out.push(h(4, file))
    out.push(codeblock(file.endsWith('.ts') ? 'ts' : 'tsx', fs.readFileSync(file, 'utf8')))
  }
}

const kbDir = 'content/teadmistebaas/et'
const kbFiles = fs.readdirSync(kbDir).filter((f) => f.endsWith('.md')).sort()
out.push(h(3, `9.2 Artiklid (${kbFiles.length})`))
for (const file of kbFiles) {
  const raw = fs.readFileSync(path.join(kbDir, file), 'utf8')
  const parsed = matter(raw)
  out.push(h(4, parsed.data.title || file))
  out.push(
    kv({
      fail: file,
      id: parsed.data.id,
      translationKey: parsed.data.translationKey,
      slug: parsed.data.slug,
      locale: parsed.data.locale,
      status: parsed.data.status,
      priority: parsed.data.priority,
      featured: parsed.data.featured,
      category: parsed.data.category,
      primaryKeyword: parsed.data.primaryKeyword,
      secondaryKeywords: Array.isArray(parsed.data.secondaryKeywords)
        ? parsed.data.secondaryKeywords.join(', ')
        : parsed.data.secondaryKeywords,
      tags: Array.isArray(parsed.data.tags) ? parsed.data.tags.join(', ') : parsed.data.tags,
      seoTitle: parsed.data.seoTitle,
      seoDescription: parsed.data.seoDescription,
      excerpt: parsed.data.excerpt,
      author: parsed.data.author,
      publishedAt: parsed.data.publishedAt,
      updatedAt: parsed.data.updatedAt,
      coverImage: parsed.data.coverImage,
      coverImageAlt: parsed.data.coverImageAlt,
      relatedProductCategories: Array.isArray(parsed.data.relatedProductCategories)
        ? parsed.data.relatedProductCategories.join(', ')
        : parsed.data.relatedProductCategories,
      relatedArticles: Array.isArray(parsed.data.relatedArticles)
        ? parsed.data.relatedArticles.join(', ')
        : parsed.data.relatedArticles,
    })
  )
  if (parsed.data.faq?.length) {
    out.push(h(5, 'FAQ'))
    for (const item of parsed.data.faq) {
      out.push(p(`**K:** ${item.question}`))
      out.push(p(`**V:** ${item.answer}`))
    }
  }
  if (parsed.data.cta) {
    out.push(h(5, 'CTA'))
    out.push(kv(parsed.data.cta))
  }
  out.push(h(5, 'Artikli sisu'))
  out.push(parsed.content.trim() + '\n\n')
  out.push(h(5, 'Täielik markdown-fail'))
  out.push(codeblock('markdown', raw))
}

out.push(h(2, '10. Staatiline UI / lehed / sektsioonid (kood)'))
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
  'src/components/ui/PageShell.tsx',
  'src/components/ui/WorkingBreadcrumb.tsx',
  'src/components/ui/FileUploadField.tsx',
  'src/app/page.tsx',
  'src/app/kontakt/ContactClient.tsx',
  'src/app/meist/MeistClient.tsx',
  'src/app/tooted/TootedClient.tsx',
  'src/app/portfoolio/PortfolioClient.tsx',
  'src/app/tooted/[slug]/ProductDetailClient.tsx',
  'src/app/riidest-kotid/CottonBagsClient.tsx',
  'src/app/riidest-kotid/page.tsx',
  'src/app/paberkotid/PaperBagsClient.tsx',
  'src/app/paberkotid/page.tsx',
  'src/app/nooriga-kotid/DrawstringBagsClient.tsx',
  'src/app/nooriga-kotid/page.tsx',
  'src/app/sussikotid/ShoeBagsClient.tsx',
  'src/app/sussikotid/page.tsx',
  'src/app/privaatsus/page.tsx',
  'src/app/ostutingimused/page.tsx',
  'src/components/blog/BlogListPage.tsx',
  'src/components/blog/BlogPostPage.tsx',
  'src/components/blog/BlogHeroSection.tsx',
  'src/components/blog/BlogCTA.tsx',
  'src/components/blog/BlogSearch.tsx',
  'src/components/blog/BlogPostsGrid.tsx',
  'src/components/product/ProductTechnicalDetails.tsx',
  'src/components/product/ProductBadge.tsx',
  'src/components/product/ColorPicker.tsx',
  'src/components/product/SizeIndicator.tsx',
  'src/lib/blog.ts',
  'src/lib/email.ts',
  'src/app/api/inquiry/route.ts',
  'src/app/robots.ts',
  'src/app/sitemap.ts',
  'src/hooks/usePricing.ts',
]
for (const file of uiFiles) {
  if (!fs.existsSync(file)) continue
  out.push(h(3, file))
  out.push(codeblock(file.endsWith('.ts') ? 'ts' : 'tsx', fs.readFileSync(file, 'utf8')))
}

out.push(h(2, '11. Lisa: eestikeelsed / avalikud stringid src/ all'))
const found = new Set()
const estChars = /[äöüõÄÖÜÕšžŠŽ]/
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.next', 'admin'].includes(ent.name)) continue
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) walk(full)
    else if (/\.(tsx?|jsx?)$/.test(ent.name)) {
      const text = fs.readFileSync(full, 'utf8')
      const re = /(['"`])((?:\\.|(?!\1).){2,400})\1/gs
      let m
      while ((m = re.exec(text))) {
        let s = m[2]
        s = s.replace(/\\n/g, ' ').replace(/\\'/g, "'").replace(/\\"/g, '"').trim()
        if (s.length < 2 || s.length > 400) continue
        if (s.includes('${')) continue
        if (s.startsWith('http') || s.startsWith('/') || s.includes('className')) continue
        if (estChars.test(s) || /^(Avaleht|Tooted|Portfoolio|Teadmistebaas|Meist|Kontakt|Küsi|Kogus|Trük|Hind|Kokku|Nimi|E-mail|Telefon|Vali |Arvuta|Materjal|Suurus|Värv|Märgis|Ilma |Pakkumine|Otsi|Artiklid|Esiletoodud)/.test(s)) {
          found.add(s)
        }
      }
    }
  }
}
walk('src')
out.push([...found].sort((a, b) => a.localeCompare(b, 'et')).map((s) => `- ${s}`).join('\n') + '\n\n')

const outPath = 'docs/LEATEX-EE-FULL-WEBSITE-TEXT.md'
fs.mkdirSync('docs', { recursive: true })
const content = out.join('')
fs.writeFileSync(outPath, content)
console.log(
  JSON.stringify(
    {
      outPath,
      bytes: fs.statSync(outPath).size,
      lines: content.split('\n').length,
      products: products.data.length,
      kb: kbFiles.length,
      website_content: wc.data.length,
      seo: seo.data.length,
      posts: posts.data.length,
      portfolio: port.data.length,
      guarantees: gu.data.length,
      estStrings: found.size,
    },
    null,
    2
  )
)
