'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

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
        console.log('Fetching FAQs for category:', category)
        
        // Map short category names to full category names used in Supabase
        const categoryMap: Record<string, string> = {
          'cotton': 'cotton_bag',
          'paper': 'paper_bag', 
          'drawstring': 'drawstring_bag',
          'shoebag': 'shoebag'
        }
        
        const fullCategory = categoryMap[category] || category
        
        const { data, error } = await supabase
          .from("website_content")
          .select("key, value")
          .eq("page", "product_pages")
          .like("key", `%${fullCategory}_faq_%`)
        
        if (error) throw error
        
        console.log('Raw FAQ data from Supabase:', data)

        // Process the FAQ data
        const faqArr: FAQ[] = []
        
        if (data) {
          data.forEach((row: any) => {
            const match = row.key.match(new RegExp(`^${fullCategory}_faq_(\\d+)_(question|answer)$`))
            if (match) {
              const idx = parseInt(match[1])
              const type = match[2] as 'question' | 'answer'
              if (!faqArr[idx]) faqArr[idx] = { question: "", answer: "" }
              faqArr[idx][type] = row.value
            }
          })
          
          setFaqs(faqArr.filter(faq => faq && (faq.question || faq.answer)))
        }
      } catch (error) {
        console.error('Error fetching FAQs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFAQs()
  }, [category])

  // Don't render if no FAQs or still loading
  if (loading) {
    return (
      <section className="mt-20 mb-16">
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Korduma kippuvad küsimused</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-16 bg-gray-100 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (faqs.length === 0) {
    return null // Don't render section if no FAQs
  }

  return (
    <section className="mt-20 mb-16">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">Korduma kippuvad küsimused</h2>
        <div className="w-full">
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
    <div className="border-b">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline w-full text-left"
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

export default FAQSection
