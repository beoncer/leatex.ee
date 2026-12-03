'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

export default function ArticleViewTracker({
  articleId,
  category,
  locale = 'et',
}: {
  articleId: string
  category: string
  locale?: string
}) {
  useEffect(() => {
    trackEvent('article_view', {
      article_id: articleId,
      category,
      locale,
    })
  }, [articleId, category, locale])

  return null
}
