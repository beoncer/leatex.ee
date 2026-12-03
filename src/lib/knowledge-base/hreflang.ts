import { SITE_URL } from '@/lib/site'
import { MARKETS, marketForLocale } from './i18n'
import type { KnowledgeArticle, KnowledgeLocale } from './types'
import { getAllArticles } from './loadArticles'

/**
 * Build reciprocal hreflang map for a translation key.
 * Only includes locales that have a published equivalent article.
 */
export function hreflangForTranslationKey(translationKey: string): Record<string, string> {
  const published = getAllArticles({ includeDrafts: false }).filter(
    (a) => a.translationKey === translationKey
  )

  const languages: Record<string, string> = {}

  for (const article of published) {
    const market = marketForLocale(article.locale)
    const origin = market.domain || SITE_URL
    const url = `${origin}/${market.knowledgeBasePath}/${article.slug}`
    languages[article.locale] = url
    if (article.locale === 'et') {
      languages['x-default'] = url
    }
  }

  return languages
}

export function hreflangForKnowledgeBaseOverview(
  availableLocales: KnowledgeLocale[] = ['et']
): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const locale of availableLocales) {
    const market = MARKETS.find((m) => m.locale === locale)
    if (!market) continue
    const origin = market.domain || SITE_URL
    languages[locale] = `${origin}/${market.knowledgeBasePath}`
    if (locale === 'et') languages['x-default'] = languages[locale]
  }
  return languages
}

export function publishedLocalesForArticle(article: KnowledgeArticle): KnowledgeLocale[] {
  return getAllArticles({ includeDrafts: false })
    .filter((a) => a.translationKey === article.translationKey)
    .map((a) => a.locale)
}
