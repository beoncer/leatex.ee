import type { KnowledgeLocale } from './types'

export type MarketConfig = {
  locale: KnowledgeLocale
  /** Path segment for knowledge base overview, no leading slash */
  knowledgeBasePath: string
  htmlLang: string
  /** Optional country-specific domain for future expansion */
  domain?: string
  label: string
}

/**
 * Central locale/market map. Only `et` is routed today;
 * other markets are prepared for subdirectory or separate-domain launches.
 */
export const MARKETS: MarketConfig[] = [
  { locale: 'et', knowledgeBasePath: 'teadmistebaas', htmlLang: 'et', domain: 'https://www.leatex.ee', label: 'Eesti' },
  { locale: 'en', knowledgeBasePath: 'knowledge-base', htmlLang: 'en', label: 'English' },
  { locale: 'fi', knowledgeBasePath: 'tietopankki', htmlLang: 'fi', domain: 'https://www.leatex.fi', label: 'Suomi' },
  { locale: 'lv', knowledgeBasePath: 'zinasanu-baze', htmlLang: 'lv', label: 'Latviešu' },
  { locale: 'lt', knowledgeBasePath: 'zinynas', htmlLang: 'lt', label: 'Lietuvių' },
  { locale: 'sv', knowledgeBasePath: 'kunskapsbank', htmlLang: 'sv', domain: 'https://www.leatex.se', label: 'Svenska' },
  { locale: 'da', knowledgeBasePath: 'vidensbank', htmlLang: 'da', domain: 'https://www.leatex.dk', label: 'Dansk' },
  { locale: 'de', knowledgeBasePath: 'wissensdatenbank', htmlLang: 'de', domain: 'https://www.leatex.de', label: 'Deutsch' },
  { locale: 'fr', knowledgeBasePath: 'base-de-connaissances', htmlLang: 'fr', domain: 'https://www.leatex.fr', label: 'Français' },
  { locale: 'at', knowledgeBasePath: 'wissensdatenbank', htmlLang: 'de', domain: 'https://www.leatex.at', label: 'Österreich' },
  { locale: 'nl', knowledgeBasePath: 'kennisbank', htmlLang: 'nl', domain: 'https://www.leatex.nl', label: 'Nederlands' },
]

export const DEFAULT_LOCALE: KnowledgeLocale = 'et'

export function marketForLocale(locale: KnowledgeLocale = DEFAULT_LOCALE) {
  return MARKETS.find((m) => m.locale === locale) || MARKETS[0]
}

export function knowledgeBaseHref(locale: KnowledgeLocale = DEFAULT_LOCALE) {
  return `/${marketForLocale(locale).knowledgeBasePath}`
}

export function knowledgeArticleHref(slug: string, locale: KnowledgeLocale = DEFAULT_LOCALE) {
  return `${knowledgeBaseHref(locale)}/${slug}`
}
