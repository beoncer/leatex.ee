'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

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
    <div className="bg-gray-50 rounded-lg p-4 mt-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Tellimisprotsessi KKK
      </h3>
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-16 bg-gray-100 rounded w-full"></div>
            </div>
          ))}
        </div>
      ) : faqs.length > 0 ? (
        <div className="w-full">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Tellimisprotsessi KKK pole veel lisatud.</p>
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
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline w-full text-left text-gray-900 hover:text-gray-700"
      >
        <span>{question}</span>
        <svg 
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="overflow-hidden text-sm transition-all pb-4 pt-0">
          <div className="text-gray-600">
            {answer}
          </div>
        </div>
      )}
    </div>
  )
}

export default OrderingFAQSection
