'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { getCategoryFaqsFromCms, getFiUi, isLocalizedMarket, localizeContentRows } from '@/lib/market'

interface FAQ {
  question: string
  answer: string
}

interface FAQSectionProps {
  category: string
}

const FAQSection: React.FC<FAQSectionProps> = ({ category }) => {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchFAQs = async () => {
      setLoading(true)
      try {
        const categoryMap: Record<string, 'cotton_bag' | 'paper_bag' | 'drawstring_bag' | 'shoebag'> = {
          cotton: 'cotton_bag',
          paper: 'paper_bag',
          drawstring: 'drawstring_bag',
          shoebag: 'shoebag',
        }

        const fullCategory = categoryMap[category] || (category as 'cotton_bag')

        // Localized markets: CMS pack is authoritative (avoids Estonian/Finnish hardcodes).
        if (isLocalizedMarket()) {
          const fromPack = getCategoryFaqsFromCms(fullCategory)
          if (fromPack.length) {
            setFaqs(fromPack)
            return
          }
        }

        const { data, error } = await supabase
          .from('website_content')
          .select('key, value')
          .eq('page', 'product_pages')
          .like('key', `%${fullCategory}_faq_%`)

        if (error) throw error

        const faqArr: FAQ[] = []
        const rows = localizeContentRows((data || []).map((row) => ({ ...row, page: 'product_pages' })))

        rows.forEach((row: any) => {
          const match = row.key.match(new RegExp(`^${fullCategory}_faq_(\\d+)_(question|answer)$`))
          if (match) {
            const idx = parseInt(match[1])
            const type = match[2] as 'question' | 'answer'
            if (!faqArr[idx]) faqArr[idx] = { question: '', answer: '' }
            faqArr[idx][type] = row.value
          }
        })

        setFaqs(faqArr.filter((faq) => faq && (faq.question || faq.answer)))
      } catch (error) {
        console.error('Error fetching FAQs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFAQs()
  }, [category])

  if (loading || faqs.length === 0) {
    return null
  }

  return (
    <section className="mt-12 mb-10 md:mt-14 md:mb-12">
      <div className="rounded-3xl border border-line bg-canvas px-5 py-8 md:px-8 md:py-10">
        <p className="section-eyebrow">
          {isLocalizedMarket() ? getFiUi().product.faqEyebrow : 'KKK'}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {isLocalizedMarket()
            ? getFiUi().product.faqHeading
            : 'Korduma kippuvad küsimused'}
        </h2>
        <div className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface FAQItemProps {
  question: string
  answer: string
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-ink transition-colors hover:text-accent md:px-5 md:text-base"
      >
        <span>{question}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-0 text-sm leading-relaxed text-ink-soft md:px-5">
          {answer}
        </div>
      )}
    </div>
  )
}

export default FAQSection
