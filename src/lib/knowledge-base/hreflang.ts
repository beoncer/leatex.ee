import { SITE_URL } from '@/lib/site'
import { knowledgeBaseHref, marketForLocale } from './i18n'
import type { KnowledgeArticle, KnowledgeLocale } from './types'
import { getAllArticles } from './loadArticles'
import { getContentLocale, getHreflangLang } from '@/lib/market'

/**
 * Self-referencing language tags only (separate country domains — no cross-domain hreflang).
 */
export function hreflangForTranslationKey(translationKey: string): Record<string, string> {
  const locale = getContentLocale() as KnowledgeLocale
  const article = getAllArticles({ includeDrafts: false, locale }).find(
    (a) => a.translationKey === translationKey
  )
  if (!article) return {}

  const market = marketForLocale(locale)
  const url = `${SITE_URL}/${market.knowledgeBasePath}/${article.slug}`
  const lang = getHreflangLang()
  return {
    [lang]: url,
    'x-default': url,
  }
}

export function hreflangForKnowledgeBaseOverview(
  _availableLocales: KnowledgeLocale[] = ['et']
): Record<string, string> {
  const locale = getContentLocale() as KnowledgeLocale
  const url = `${SITE_URL}${knowledgeBaseHref(locale)}`
  const lang = getHreflangLang()
  return {
    [lang]: url,
    'x-default': url,
  }
}

export function publishedLocalesForArticle(article: KnowledgeArticle): KnowledgeLocale[] {
  return getAllArticles({ includeDrafts: false })
    .filter((a) => a.translationKey === article.translationKey)
    .map((a) => a.locale)
}
