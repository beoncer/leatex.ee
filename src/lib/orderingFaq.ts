import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'
import { localizeContentRows } from '@/lib/market'

export type OrderingFaq = {
  question: string
  answer: string
}

/** Localized ordering FAQs for product pages (server-side, request-memoized). */
export const getOrderingFaqs = cache(async (): Promise<OrderingFaq[]> => {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data, error } = await supabase
      .from('website_content')
      .select('key, value')
      .eq('page', 'product_faq')

    if (error || !data?.length) return []

    const rows = localizeContentRows(
      data.map((row) => ({
        ...row,
        page: 'product_faq',
      }))
    )

    const faqArr: OrderingFaq[] = []
    rows.forEach((row) => {
      const match = row.key.match(/^ordering_faq_(\d+)_(question|answer)$/)
      if (!match) return
      const idx = parseInt(match[1], 10)
      const type = match[2] as 'question' | 'answer'
      if (!faqArr[idx]) faqArr[idx] = { question: '', answer: '' }
      faqArr[idx][type] = row.value || ''
    })

    return faqArr.filter((faq) => faq.question || faq.answer)
  } catch {
    return []
  }
})
