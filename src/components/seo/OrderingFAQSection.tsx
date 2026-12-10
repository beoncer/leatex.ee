'use client'

import React, { useState } from 'react'
import { getFiUi, isLocalizedMarket } from '@/lib/market'
import type { OrderingFaq } from '@/lib/orderingFaq'

export default function OrderingFAQSection({ faqs = [] }: { faqs?: OrderingFaq[] }) {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-canvas p-4 md:p-5">
      <h3 className="text-base font-semibold text-ink">
        {isLocalizedMarket() ? getFiUi().product.orderingFaq : 'Tellimisprotsessi KKK'}
      </h3>
      {faqs.length > 0 ? (
        <div className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted">
          {isLocalizedMarket()
            ? getFiUi().product.orderingFaqEmpty
            : 'Tellimisprotsessi KKK pole veel lisatud.'}
        </p>
      )}
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <button
        type="button"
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
        <div className="px-4 pb-4 pt-0 text-sm leading-relaxed text-ink-soft">{answer}</div>
      )}
    </div>
  )
}
