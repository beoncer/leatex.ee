type KbEventName =
  | 'knowledge_base_view'
  | 'article_view'
  | 'article_search'
  | 'article_category_filter'
  | 'article_product_click'
  | 'article_cta_click'
  | 'article_quote_start'
  | 'article_quote_submit'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Fire a GA4 custom event when gtag is available (respects existing consent setup). */
export function trackEvent(
  name: KbEventName | string,
  params?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  const cleaned = Object.fromEntries(
    Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
  )
  window.gtag('event', name, cleaned)
}
