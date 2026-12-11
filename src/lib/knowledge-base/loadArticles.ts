import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type {
  ArticlePriority,
  KnowledgeArticle,
  KnowledgeArticleMeta,
  KnowledgeCategoryId,
  KnowledgeCta,
  KnowledgeFaq,
  KnowledgeLocale,
} from './types'
import { extractHeadings, readingTimeMinutes } from './toc'
import { DEFAULT_LOCALE } from './i18n'
import {
  coverFallback,
  normalizeCategory,
  normalizeLocale,
  normalizeProductCategories,
  stripEmbeddedFaq,
} from './mapping'

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'teadmistebaas')

function asStringArray(value: unknown): string[] {
  if (!value) return []
  if (Array.isArray(value)) return value.map(String)
  return String(value)
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean)
}

function parseFaq(value: unknown): KnowledgeFaq[] | undefined {
  if (!value) return undefined
  if (typeof value === 'string') {
    try {
      return parseFaq(JSON.parse(value))
    } catch {
      return undefined
    }
  }
  if (!Array.isArray(value)) return undefined
  const items = value
    .map((item) => {
      if (!item || typeof item !== 'object') return null
      const row = item as { question?: string; answer?: string }
      if (!row.question || !row.answer) return null
      return { question: String(row.question), answer: String(row.answer) }
    })
    .filter((item): item is KnowledgeFaq => Boolean(item))
  return items.length ? items : undefined
}

function parseCta(value: unknown): KnowledgeCta | undefined {
  if (!value) return undefined
  if (typeof value === 'string') {
    try {
      return parseCta(JSON.parse(value))
    } catch {
      return undefined
    }
  }
  if (typeof value !== 'object') return undefined
  const row = value as { title?: string; text?: string; label?: string }
  if (!row.title || !row.text || !row.label) return undefined
  return { title: String(row.title), text: String(row.text), label: String(row.label) }
}

function validateMeta(data: Record<string, unknown>, filePath: string): KnowledgeArticleMeta {
  const required = ['id', 'translationKey', 'slug', 'title', 'excerpt', 'seoTitle', 'seoDescription', 'category', 'author', 'status'] as const
  for (const key of required) {
    if (!data[key] && data[key] !== 0) {
      throw new Error(`Knowledge article missing "${key}" in ${filePath}`)
    }
  }

  const status = data.status === 'published' ? 'published' : 'draft'
  const { category, packageCategory } = normalizeCategory(data.category)
  const publishedAt = data.publishedAt ? String(data.publishedAt) : undefined

  if (status === 'published' && !publishedAt) {
    throw new Error(`Published article requires publishedAt in ${filePath}`)
  }

  return {
    id: String(data.id),
    translationKey: String(data.translationKey || data.id),
    locale: normalizeLocale(data.locale),
    slug: String(data.slug),
    title: String(data.title),
    excerpt: String(data.excerpt),
    seoTitle: String(data.seoTitle),
    seoDescription: String(data.seoDescription),
    category,
    packageCategory,
    tags: asStringArray(data.tags),
    primaryKeyword: data.primaryKeyword ? String(data.primaryKeyword) : undefined,
    secondaryKeywords: asStringArray(data.secondaryKeywords),
    coverImage: coverFallback(category, data.coverImage ? String(data.coverImage) : null),
    coverImageAlt: String(data.coverImageAlt || data.title),
    publishedAt,
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    author: String(data.author),
    reviewedBy: data.reviewedBy ? String(data.reviewedBy) : undefined,
    featured: Boolean(data.featured),
    priority: data.priority === 'launch' ? 'launch' : data.priority === 'later' ? 'later' : undefined,
    status,
    relatedProductCategories: normalizeProductCategories(data.relatedProductCategories),
    relatedArticles: asStringArray(data.relatedArticles),
    faq: parseFaq(data.faq),
    cta: parseCta(data.cta),
    sources: asStringArray(data.sources),
  }
}

function parseArticleFile(filePath: string): KnowledgeArticle {
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const meta = validateMeta(data as Record<string, unknown>, filePath)
  const body = stripEmbeddedFaq(content.trim())
  return {
    ...meta,
    content: body,
    readingTimeMinutes: readingTimeMinutes(body),
    headings: extractHeadings(body),
  }
}

function listMarkdownFiles(locale: KnowledgeLocale) {
  const dir = path.join(CONTENT_ROOT, locale)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => path.join(dir, f))
}

let cache: KnowledgeArticle[] | null = null

export function getAllArticles(options?: {
  locale?: KnowledgeLocale
  includeDrafts?: boolean
}): KnowledgeArticle[] {
  // Avoid stale listings in `next dev` after Markdown edits
  if (process.env.NODE_ENV !== 'production') {
    cache = null
  }

  if (!cache) {
    const locales: KnowledgeLocale[] = ['et', 'en', 'fi', 'lv', 'lt', 'sv', 'da', 'de', 'fr', 'at', 'nl']
    cache = locales.flatMap((locale) => listMarkdownFiles(locale).map(parseArticleFile))
  }

  const locale = options?.locale ?? DEFAULT_LOCALE
  const includeDrafts = options?.includeDrafts ?? false

  return cache
    .filter((a) => a.locale === locale)
    .filter((a) => (includeDrafts ? true : a.status === 'published'))
    .sort((a, b) => {
      const aTime = a.publishedAt ? +new Date(a.publishedAt) : 0
      const bTime = b.publishedAt ? +new Date(b.publishedAt) : 0
      return bTime - aTime || a.title.localeCompare(b.title, 'et')
    })
}

export function getArticleBySlug(
  slug: string,
  locale: KnowledgeLocale = DEFAULT_LOCALE,
  includeDrafts = false
) {
  return getAllArticles({ locale, includeDrafts }).find((a) => a.slug === slug) || null
}

export function getArticleById(id: string, locale?: KnowledgeLocale, includeDrafts = false) {
  return (
    getAllArticles({ locale: locale ?? DEFAULT_LOCALE, includeDrafts }).find(
      (a) => a.id === id || a.translationKey === id
    ) || null
  )
}

export function getFeaturedArticles(locale: KnowledgeLocale = DEFAULT_LOCALE, limit = 3) {
  const featured = getAllArticles({ locale }).filter((a) => a.featured)
  if (featured.length >= limit) return featured.slice(0, limit)
  const rest = getAllArticles({ locale }).filter((a) => !a.featured)
  return [...featured, ...rest].slice(0, limit)
}

export function getRelatedArticles(article: KnowledgeArticle, limit = 3) {
  const all = getAllArticles({ locale: article.locale })
  const byId = new Map<string, KnowledgeArticle>()
  for (const item of all) {
    byId.set(item.id, item)
    byId.set(item.translationKey, item)
  }

  const explicit = article.relatedArticles
    .map((key) => byId.get(key))
    .filter((a): a is KnowledgeArticle => Boolean(a) && a.id !== article.id)

  if (explicit.length >= limit) return explicit.slice(0, limit)

  const fallback = all.filter(
    (a) => a.id !== article.id && a.category === article.category && !explicit.some((e) => e.id === a.id)
  )
  return [...explicit, ...fallback].slice(0, limit)
}

export function searchArticles(
  query: string,
  locale: KnowledgeLocale = DEFAULT_LOCALE,
  category?: KnowledgeCategoryId | 'all'
) {
  const q = query.trim().toLocaleLowerCase('et')
  return getAllArticles({ locale }).filter((article) => {
    if (category && category !== 'all' && article.category !== category) return false
    if (!q) return true
    const haystack = [
      article.title,
      article.excerpt,
      article.seoDescription,
      article.category,
      article.primaryKeyword,
      ...(article.secondaryKeywords || []),
      ...article.tags,
      article.content,
    ]
      .join(' ')
      .toLocaleLowerCase('et')
    return haystack.includes(q)
  })
}

export function getArticlesForProductCategory(
  productHref: KnowledgeArticle['relatedProductCategories'][number],
  locale: KnowledgeLocale = DEFAULT_LOCALE,
  limit = 3
) {
  return getAllArticles({ locale })
    .filter((a) => a.relatedProductCategories.includes(productHref))
    .slice(0, limit)
}

export function getLaunchPriorityArticles(locale: KnowledgeLocale = DEFAULT_LOCALE) {
  return getAllArticles({ locale, includeDrafts: true }).filter(
    (a) => (a.priority as ArticlePriority | undefined) === 'launch'
  )
}

export function clearKnowledgeCache() {
  cache = null
}
