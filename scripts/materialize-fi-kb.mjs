/**
 * Splits i18n/translations/fi/1x-kb-*.md into content/teadmistebaas/fi/<slug>.md
 */
import fs from 'fs'
import path from 'path'

const ROOT = process.cwd()
const SRC = path.join(ROOT, 'i18n/translations/fi')
const OUT = path.join(ROOT, 'content/teadmistebaas/fi')
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/translations/fi-routes.json'), 'utf8'))
const coverByFi = Object.fromEntries(
  Object.entries(routes.knowledgeBase).map(([et, fi]) => [fi, et])
)

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })

const files = fs.readdirSync(SRC).filter((f) => /^1[2-7]-kb-.*\.md$/.test(f))
let count = 0

const articleRe =
  /## ARTICLE:\s*(\S+)\s*\n-+\s*\n+```yaml\n([\s\S]*?)\n```\s*\n([\s\S]*?)(?=\n---+|\n## ARTICLE:|\n# Knowledge|\s*$)/g

for (const file of files) {
  const raw = fs.readFileSync(path.join(SRC, file), 'utf8')
  let match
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

    const etSlug = coverByFi[slug]
    let coverImage = etSlug ? `/knowledge-base/covers/${etSlug}.webp` : `/knowledge-base/covers/${slug}.webp`
    const etFile = etSlug && path.join(ROOT, 'content/teadmistebaas/et', `${etSlug}.md`)
    let relatedArticles = []
    let relatedProductCategories = []
    let publishedAt = '2026-03-03'
    let updatedAt = '2026-12-06'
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

    const front = [
      '---',
      `id: ${id}`,
      `translationKey: ${get('translationKey') || id}`,
      'locale: fi',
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
      `  title: ${get('cta_label') || '"Pyydä tarjous"'}`,
      `  text: ${get('cta_label') || '"Pyydä tarjous"'}`,
      `  label: ${get('cta_label') || '"Pyydä tarjous"'}`,
      '---',
      '',
      body,
      '',
    ].filter((x) => x != null)

    fs.writeFileSync(path.join(OUT, `${slug}.md`), front.join('\n'))
    count++
  }
}

console.log(`Wrote ${count} FI articles to ${OUT}`)
