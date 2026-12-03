import { createClient } from '@supabase/supabase-js'

interface FAQ {
  question: string
  answer: string
}

async function getOrderingFaqs(): Promise<FAQ[]> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data } = await supabase
      .from('website_content')
      .select('key, value')
      .eq('page', 'product_faq')

    if (!data) return []

    const faqArr: FAQ[] = []
    data.forEach((row: { key: string; value?: string }) => {
      const match = row.key.match(/^ordering_faq_(\d+)_(question|answer)$/)
      if (!match) return
      const idx = parseInt(match[1], 10)
      const type = match[2] as 'question' | 'answer'
      if (!faqArr[idx]) faqArr[idx] = { question: '', answer: '' }
      faqArr[idx][type] = row.value || ''
    })

    return faqArr.filter((faq) => faq && (faq.question || faq.answer))
  } catch {
    return []
  }
}

export default async function OrderingFAQStructuredData() {
  const faqs = await getOrderingFaqs()
  if (!faqs.length) return null

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
