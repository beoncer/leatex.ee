/**
 * Collapses i18n/source/et into ≤19 translator-facing files.
 * Run: node scripts/build-translator-handoff.mjs
 */
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const ROOT = process.cwd()
const SRC = path.join(ROOT, 'i18n', 'source', 'et')
const OUT = path.join(ROOT, 'i18n', 'for-translators')

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(SRC, rel), 'utf8'))
}

function writeJson(name, data) {
  const full = path.join(OUT, name)
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n')
  return full
}

function writeText(name, text) {
  const full = path.join(OUT, name)
  fs.writeFileSync(full, text.endsWith('\n') ? text : text + '\n')
  return full
}

function isProbablyUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim())
}

function isIconOrAssetKey(key) {
  return /(_image|_icon|_url|image_url|color_images|size_images)$/i.test(key) ||
    /(^|::).*(_image|_icon)$/i.test(key)
}

/** Convert legal page.tsx prose into readable Markdown for translators */
function legalTsxToMarkdown(tsxPath, title) {
  const raw = fs.readFileSync(tsxPath, 'utf8')
  const metaTitle = raw.match(/legalPageMetadata\(\s*"[^"]+"\s*,\s*"([^"]+)"/)?.[1]
  const metaDesc = raw.match(/legalPageMetadata\(\s*"[^"]+"\s*,\s*"[^"]+"\s*,\s*"([^"]+)"/)?.[1]

  const returnMatch = raw.match(/return\s*\(\s*([\s\S]*?)\s*\);\s*\}\s*;?\s*export default/)
  let body = returnMatch ? returnMatch[1] : raw

  body = body
    .replace(/<WorkingBreadcrumb[\s\S]*?\/>/gi, '')
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, '') // title already in H1 of file
    .replace(/<p className="section-eyebrow">([\s\S]*?)<\/p>/gi, '\n_$1_\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, t) => `\n\n## ${t.trim()}\n`)
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, t) => `\n\n### ${t.trim()}\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${t.replace(/<\/?[^>]+>/g, '').trim()}`)
    .replace(/<\/?(ul|ol)[^>]*>/gi, '\n')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, t) => `\n\n${t.replace(/<\/?[^>]+>/g, '').trim()}\n`)
    .replace(/<\/?[^>]+>/g, '')
    .replace(/\{[^}]*\}/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  const lines = [
    `# ${title}`,
    '',
    '> Translate the body text. Keep company legal identity accurate for the target market.',
    '',
  ]
  if (metaTitle) {
    lines.push(`SEO title: ${metaTitle}`)
    lines.push(`SEO description: ${metaDesc || ''}`)
    lines.push('')
  }
  lines.push(body)
  return lines.join('\n')
}

function extractEmailStrings(source) {
  const out = []
  const re = /(['"`])((?:\\.|(?!\1)[^\\])*?)\1/gs
  let m
  while ((m = re.exec(source))) {
    const s = m[2]
      .replace(/\\n/g, '\n')
      .replace(/\\'/g, "'")
      .replace(/\\"/g, '"')
      .replace(/\\`/g, '`')
    if (s.length < 3) continue
    if (/^(resend|with_print|without_print|text\/html|email)/i.test(s)) continue
    if (/^[a-z0-9_./@-]+$/i.test(s) && !/\s/.test(s)) continue
    // Keep Estonian / user-facing looking strings
    if (/[äöüõÄÖÜÕ]/.test(s) || /\s/.test(s)) {
      if (!out.includes(s)) out.push(s)
    }
  }
  return out
}

function slimProduct(p) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    type: p.type,
    model: p.model,
    description: p.description,
    long_description: p.long_description,
    seo_title: p.seo_title,
    seo_description: p.seo_description,
    seo_keywords: p.seo_keywords,
    material: p.material,
    sizes: p.sizes,
    colors: p.colors,
    badges: p.badges,
    base_price_eur_ex_vat: p.base_price,
    note: 'Keep EUR and ex-VAT price numerals unless commercial pricing differs by market. Translate name/descriptions/SEO/material/color labels. Keep id/slug stable unless localizing URLs.',
  }
}

function buildKbMarkdown(articles, categoryLabel) {
  const parts = [
    `# Knowledge Base — ${categoryLabel}`,
    '',
    'Translate each article block. Keep `id` and `translationKey` unchanged. You may localize `slug`, titles, SEO, FAQ, CTA, alt text, and body.',
    '',
  ]

  for (const article of articles) {
    const mdPath = path.join(SRC, 'knowledge-base', 'articles', `${article.slug}.md`)
    const raw = fs.readFileSync(mdPath, 'utf8')
    const parsed = matter(raw)
    const fm = parsed.data

    parts.push('------------------------------------------------------------')
    parts.push(`## ARTICLE: ${fm.translationKey || fm.id}`)
    parts.push('------------------------------------------------------------')
    parts.push('')
    parts.push('```yaml')
    parts.push(`id: ${fm.id}`)
    parts.push(`translationKey: ${fm.translationKey}`)
    parts.push(`slug: ${fm.slug}`)
    parts.push(`title: ${JSON.stringify(fm.title)}`)
    parts.push(`seoTitle: ${JSON.stringify(fm.seoTitle)}`)
    parts.push(`seoDescription: ${JSON.stringify(fm.seoDescription)}`)
    parts.push(`excerpt: ${JSON.stringify(fm.excerpt)}`)
    parts.push(`coverImageAlt: ${JSON.stringify(fm.coverImageAlt)}`)
    parts.push(`primaryKeyword: ${JSON.stringify(fm.primaryKeyword)}`)
    parts.push(`secondaryKeywords: ${JSON.stringify(fm.secondaryKeywords || [])}`)
    parts.push(`tags: ${JSON.stringify(fm.tags || [])}`)
    parts.push(`category: ${fm.category}`)
    if (fm.faq?.length) {
      parts.push('faq:')
      for (const item of fm.faq) {
        parts.push(`  - question: ${JSON.stringify(item.question)}`)
        parts.push(`    answer: ${JSON.stringify(item.answer)}`)
      }
    }
    if (fm.cta) {
      parts.push(`cta_label: ${JSON.stringify(fm.cta.label || fm.cta.text || '')}`)
      parts.push(`cta_href: ${JSON.stringify(fm.cta.href || '')}`)
    }
    parts.push('```')
    parts.push('')
    parts.push(parsed.content.trim())
    parts.push('')
  }

  return parts.join('\n')
}

function main() {
  if (!fs.existsSync(SRC)) {
    console.error('Missing i18n/source/et — run build-translation-pack.mjs first')
    process.exit(1)
  }

  fs.rmSync(OUT, { recursive: true, force: true })
  ensureDir(OUT)

  // 00 README
  writeText(
    '00-README.md',
    `# Leatex translator pack (Estonian source)

**Give the translator this folder only.** It contains **19 files** with all public website text.

## Rules
1. Translate **values / body text only**. Keep keys, ids, and \`translationKey\` unchanged.
2. Currency stays **EUR**. Prices stay **without VAT** (ex-VAT / net).
3. Do not invent missing pages. Translate what is here.
4. Return the same 19 filenames (or the same structure) for the target language.

## File map
| File | What it is |
|---|---|
| \`01-ui.json\` | Menu, footer, buttons, forms, product UI |
| \`02-cms-pages.json\` | Homepage / Meist / Kontakt / category CMS texts |
| \`03-seo.json\` | Page SEO titles & descriptions |
| \`04-products.json\` | All 38 products (names, descriptions, SEO) |
| \`05-portfolio.json\` | Portfolio titles & descriptions |
| \`06-guarantees.json\` | Benefits / guarantees |
| \`07-company-site.json\` | Company + site settings text |
| \`08-blog.md\` | Blog posts |
| \`09-legal-privacy.md\` | Privacy policy |
| \`10-legal-terms.md\` | Terms of sale |
| \`11-kb-ui.json\` | Knowledge Base page labels/categories |
| \`12-kb-cotton.md\` | KB articles — cotton bags |
| \`13-kb-paper.md\` | KB articles — paper bags |
| \`14-kb-printing.md\` | KB articles — printing |
| \`15-kb-business.md\` | KB articles — business advice |
| \`16-kb-drawstring-backpack.md\` | KB articles — drawstring + shoe bags |
| \`17-kb-environment.md\` | KB articles — environment |
| \`18-email-templates.json\` | Enquiry / email user-facing strings |

Generated: ${new Date().toISOString()}
`
  )

  // 01 UI
  writeJson('01-ui.json', {
    note: 'Translate string values. Keep object keys unchanged.',
    ...readJson('ui/curated.json'),
  })

  // 02 CMS — text-only flat map
  const cmsFlat = readJson('cms/website_content.flat.json')
  const cmsText = {}
  for (const [key, value] of Object.entries(cmsFlat)) {
    if (value == null) continue
    if (typeof value !== 'string') continue
    if (!value.trim()) continue
    if (isProbablyUrl(value)) continue
    if (isIconOrAssetKey(key)) continue
    if (/^(check|dollar|users|truck|star|heart|leaf)$/i.test(value.trim())) continue
    cmsText[key] = value
  }
  writeJson('02-cms-pages.json', {
    note: 'Keys look like page::field. Translate values only. Skip any value that is a URL if one appears.',
    strings: cmsText,
  })

  // 03 SEO
  writeJson('03-seo.json', {
    note: 'Translate title/description/keywords. Keep route keys stable.',
    db: readJson('seo/db.json'),
    fallbacks: readJson('seo/fallbacks.json'),
  })

  // 04 Products
  const productIndex = readJson('products/_index.json')
  const products = []
  for (const item of productIndex) {
    const slug = item.slug || item
    const file = path.join(SRC, 'products', `${slug}.json`)
    if (!fs.existsSync(file)) continue
    products.push(slimProduct(JSON.parse(fs.readFileSync(file, 'utf8'))))
  }
  writeJson('04-products.json', {
    note: 'All products in one file. Translate name, descriptions, SEO, material, color names. Keep id and prefer keeping slug.',
    currency: 'EUR',
    pricesExVat: true,
    products,
  })

  // 05 Portfolio
  writeJson('05-portfolio.json', {
    note: 'Translate titles/descriptions/captions. Keep ids.',
    items: readJson('portfolio/items.json'),
  })

  // 06 Guarantees
  writeJson('06-guarantees.json', {
    note: 'Translate visible titles/texts.',
    items: readJson('guarantees.json'),
  })

  // 07 Company + site
  writeJson('07-company-site.json', {
    note: 'Translate labels and public copy. Keep emails/phones unless market-specific. Currency EUR.',
    company: readJson('company.json'),
    site_settings: readJson('site_settings.json'),
  })

  // 08 Blog
  const blogFiles = fs
    .readdirSync(path.join(SRC, 'blog', 'posts'))
    .filter((f) => f.endsWith('.md'))
    .sort()
  const blogParts = [
    '# Blog posts',
    '',
    'Translate each post. Keep the ARTICLE slug line for matching.',
    '',
  ]
  for (const file of blogFiles) {
    const slug = file.replace(/\.md$/, '')
    const md = fs.readFileSync(path.join(SRC, 'blog', 'posts', file), 'utf8').trim()
    let meta = {}
    const jsonPath = path.join(SRC, 'blog', 'posts', `${slug}.json`)
    if (fs.existsSync(jsonPath)) meta = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
    blogParts.push('------------------------------------------------------------')
    blogParts.push(`## ARTICLE slug: ${slug}`)
    if (meta.title) blogParts.push(`Title: ${meta.title}`)
    if (meta.seo_title || meta.seoTitle) blogParts.push(`SEO title: ${meta.seo_title || meta.seoTitle}`)
    if (meta.seo_description || meta.seoDescription) {
      blogParts.push(`SEO description: ${meta.seo_description || meta.seoDescription}`)
    }
    blogParts.push('------------------------------------------------------------')
    blogParts.push('')
    blogParts.push(md)
    blogParts.push('')
  }
  writeText('08-blog.md', blogParts.join('\n'))

  // 09–10 Legal
  writeText(
    '09-legal-privacy.md',
    legalTsxToMarkdown(path.join(ROOT, 'src/app/privaatsus/page.tsx'), 'Privaatsuspoliitika')
  )
  writeText(
    '10-legal-terms.md',
    legalTsxToMarkdown(path.join(ROOT, 'src/app/ostutingimused/page.tsx'), 'Ostutingimused')
  )

  // 11 KB UI
  writeJson('11-kb-ui.json', {
    note: 'Knowledge Base UI labels and category names.',
    overview: readJson('knowledge-base/overview.json'),
    categories: readJson('knowledge-base/categories.json'),
  })

  // 12–17 KB by category
  const kbIndex = readJson('knowledge-base/_index.json')
  const byCat = {}
  for (const a of kbIndex) {
    ;(byCat[a.category] ||= []).push(a)
  }
  for (const list of Object.values(byCat)) {
    list.sort((a, b) => a.slug.localeCompare(b.slug))
  }

  const catLabels = readJson('knowledge-base/categories.json').uiLabels || {}

  writeText('12-kb-cotton.md', buildKbMarkdown(byCat.cotton || [], catLabels['riidest-kotid'] || 'Cotton'))
  writeText('13-kb-paper.md', buildKbMarkdown(byCat.paper || [], catLabels.paberkotid || 'Paper'))
  writeText('14-kb-printing.md', buildKbMarkdown(byCat.printing || [], catLabels.trykk || 'Printing'))
  writeText('15-kb-business.md', buildKbMarkdown(byCat.business || [], catLabels.ariklient || 'Business'))
  writeText(
    '16-kb-drawstring-backpack.md',
    buildKbMarkdown(
      [...(byCat.drawstring || []), ...(byCat.backpack || [])],
      'Nööriga kotid + Sussikotid'
    )
  )
  writeText(
    '17-kb-environment.md',
    buildKbMarkdown(
      [...(byCat.sustainability || []), ...(byCat.environment || [])],
      catLabels.keskkond || 'Environment'
    )
  )

  // 18 Email
  const emailSrc = fs.readFileSync(path.join(SRC, 'email/email.ts.source.txt'), 'utf8')
  const inquirySrc = fs.readFileSync(path.join(SRC, 'email/inquiry-route.ts.source.txt'), 'utf8')
  writeJson('18-email-templates.json', {
    note: 'User-facing email/enquiry strings extracted from templates. Translate Estonian phrases; leave code identifiers alone.',
    email_ts: extractEmailStrings(emailSrc),
    inquiry_route_ts: extractEmailStrings(inquirySrc),
  })

  const files = fs.readdirSync(OUT).sort()
  console.log(`Wrote ${files.length} files to i18n/for-translators/`)
  for (const f of files) {
    const size = fs.statSync(path.join(OUT, f)).size
    console.log(`  ${f} (${size} bytes)`)
  }
  if (files.length > 19) {
    console.error(`ERROR: expected ≤19 files, got ${files.length}`)
    process.exit(1)
  }
}

main()
