'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

interface FAQ {
  question: string
  answer: string
}

const OrderingFAQSection = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFAQs = async () => {
      setLoading(true)
      const { data } = await supabase
        .from("website_content")
        .select("key, value")
        .eq("page", "product_faq")

      if (data) {
        const faqArr: FAQ[] = []
        data.forEach((row: any) => {
          const match = row.key.match(/^ordering_faq_(\d+)_(question|answer)$/)
          if (match) {
            const idx = parseInt(match[1])
            const type = match[2] as 'question' | 'answer'
            if (!faqArr[idx]) faqArr[idx] = { question: "", answer: "" }
            faqArr[idx][type] = row.value
          }
        })
        setFaqs(faqArr.filter(faq => faq && (faq.question || faq.answer)))
      }
      setLoading(false)
    }
    fetchFAQs()
  }, [])

  return (
    <div className="mt-6 rounded-2xl border border-line bg-canvas p-4 md:p-5">
      <h3 className="text-base font-semibold text-ink">
        {isLocalizedMarket() ? getFiUi().product.orderingFaq : 'Tellimisprotsessi KKK'}
      </h3>
      {loading ? (
        <div className="mt-4 space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="mb-2 h-5 w-3/4 rounded bg-white/70" />
              <div className="h-12 w-full rounded bg-white/70" />
            </div>
          ))}
        </div>
      ) : faqs.length > 0 ? (
        <div className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted">Tellimisprotsessi KKK pole veel lisatud.</p>
      )}
    </div>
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
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-semibold text-ink transition-colors hover:text-accent"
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
        <div className="px-4 pb-4 pt-0 text-sm leading-relaxed text-ink-soft">
          {answer}
        </div>
      )}
    </div>
  )
}

export default OrderingFAQSection
