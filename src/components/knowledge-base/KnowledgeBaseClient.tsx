'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import ArticleCard from './ArticleCard'
import ArticleCTA from './ArticleCTA'
import {
  KNOWLEDGE_CATEGORIES,
  categoryLabel,
  knowledgeBaseHref,
  type KnowledgeArticle,
  type KnowledgeCategoryId,
  type KnowledgeLocale,
} from '@/lib/knowledge-base'
import { trackEvent } from '@/lib/analytics'
import { getFiKbUi, hrefPath } from '@/lib/market'

const PAGE_SIZE = 9

export default function KnowledgeBaseClient({
  articles,
  featured,
  locale = 'et',
}: {
  articles: KnowledgeArticle[]
  featured: KnowledgeArticle[]
  locale?: KnowledgeLocale
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<KnowledgeCategoryId | 'all'>('all')
  const [page, setPage] = useState(1)
  const fiUi = locale === 'fi' ? getFiKbUi().overview : null
  const kbBase = knowledgeBaseHref(locale)

  useEffect(() => {
    trackEvent('knowledge_base_view', { locale })
  }, [locale])

  useEffect(() => {
    if (!query.trim()) return
    const handle = window.setTimeout(() => {
      trackEvent('article_search', { query: query.trim().slice(0, 80), locale })
    }, 500)
    return () => window.clearTimeout(handle)
  }, [query, locale])

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale)
    return articles.filter((article) => {
      if (category !== 'all' && article.category !== category) return false
      if (!q) return true
      const hay = [article.title, article.excerpt, article.category, ...article.tags, article.content]
        .join(' ')
        .toLocaleLowerCase(locale)
      return hay.includes(q)
    })
  }, [articles, category, query, locale])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <div>
      {featured.length > 0 && category === 'all' && !query ? (
        <section className="mb-12 md:mb-14">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {fiUi?.featuredHeading || 'Esiletoodud'}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {featured.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      ) : null}

      <div className="mb-6 flex flex-col gap-4 md:mb-8">
        <label className="block">
          <span className="sr-only">Otsi artikleid</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder={fiUi?.searchPlaceholder || 'Otsi pealkirja, teema või märksõna järgi…'}
            className="field-input"
            autoComplete="off"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label={locale === 'fi' ? 'Artikkelikategoriat' : 'Artiklite kategooriad'}>
          <button
            type="button"
            onClick={() => {
              setCategory('all')
              setPage(1)
              trackEvent('article_category_filter', { category: 'all', locale })
            }}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              category === 'all'
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-line bg-white text-ink-soft hover:border-accent/40'
            }`}
          >
            {locale === 'fi' ? 'Kaikki artikkelit' : 'Kõik artiklid'}
          </button>
          {KNOWLEDGE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id)
                setPage(1)
                trackEvent('article_category_filter', { category: cat.id, locale })
              }}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                category === cat.id
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-line bg-white text-ink-soft hover:border-accent/40'
              }`}
            >
              {categoryLabel(cat.id, locale)}
            </button>
          ))}
        </div>
      </div>

      <section aria-live="polite">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {fiUi?.articlesHeading || 'Artiklid'}
          </h2>
          <p className="text-sm text-muted">
            {filtered.length} {fiUi?.resultsLabel || 'tulemust'}
          </p>
        </div>

        {pageItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {pageItems.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-canvas px-6 py-16 text-center">
            <p className="text-ink-soft">
              {fiUi?.empty || 'Artikleid ei leitud. Proovi teist otsingut või kategooriat.'}
            </p>
            <button
              type="button"
              className="mt-4 text-sm font-semibold text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onClick={() => {
                setQuery('')
                setCategory('all')
                setPage(1)
              }}
            >
              {fiUi?.clearFilters || 'Tühjenda filtrid'}
            </button>
          </div>
        )}

        {totalPages > 1 ? (
          <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label={locale === 'fi' ? 'Sivut' : 'Leheküljed'}>
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-xl border border-line px-3 py-2 text-sm disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {locale === 'fi' ? 'Edellinen' : 'Eelmine'}
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`min-w-10 rounded-xl border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  n === currentPage
                    ? 'border-accent bg-accent-soft font-semibold text-accent'
                    : 'border-line'
                }`}
                aria-current={n === currentPage ? 'page' : undefined}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-xl border border-line px-3 py-2 text-sm disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {locale === 'fi' ? 'Seuraava' : 'Järgmine'}
            </button>
          </nav>
        ) : null}
      </section>

      {/* Always-present crawlable index (filters are client-only and must not create URLs) */}
      <nav className="sr-only" aria-label={locale === 'fi' ? 'Kaikki tietopankin artikkelit' : 'Kõik teadmistebaasi artiklid'}>
        <ul>
          {articles.map((article) => (
            <li key={`crawl-${article.id}`}>
              <Link href={`${kbBase}/${article.slug}`}>{article.title}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-12 md:mt-14">
        <ArticleCTA productHref={hrefPath('/tooted')} placement="overview" />
      </div>
    </div>
  )
}
