'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { cmsValue, getFiUi, isLocalizedMarket, localizeContentRows, localizeGuarantees } from '@/lib/market'

interface Guarantee {
  id: number
  title: string
  description: string
  order: number
}

const GuaranteesSection: React.FC = () => {
  const [guarantees, setGuarantees] = useState<Guarantee[]>([])
  const [guaranteesHeading, setGuaranteesHeading] = useState("")
  const [guaranteesDescription, setGuaranteesDescription] = useState("")
  const [loading, setLoading] = useState(true)
  const [contentLoading, setContentLoading] = useState(true)

  const iconList = [
    (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
      </svg>
    ),
    (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    (props: any) => (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    )
  ]

  useEffect(() => {
    const fetchGuarantees = async () => {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from("guarantees")
          .select("*")
          .order("order", { ascending: true })

        if (error) throw error
        setGuarantees(localizeGuarantees(data || []))
      } catch (error) {
        console.error('Error fetching guarantees:', error)
      } finally {
        setLoading(false)
      }
    }

    const fetchContent = async () => {
      setContentLoading(true)
      try {
        const { data, error } = await supabase
          .from("website_content")
          .select("key, value")
          .eq("page", "tooted")
          .in("key", ["guarantees_heading", "guarantees_description"])

        if (error) throw error

        if (data) {
          const localized = isLocalizedMarket()
          const ui = localized ? getFiUi().catalog : null
          if (localized) {
            // Prefer CMS/UI packs — never Estonian DB leftovers.
            setGuaranteesHeading(
              cmsValue('tooted', 'guarantees_heading', '') || ui?.guaranteesHeading || ''
            )
            setGuaranteesDescription(
              cmsValue('tooted', 'guarantees_description', '') || ui?.guaranteesDescription || ''
            )
          } else {
            const rows = localizeContentRows(data.map((row: any) => ({ ...row, page: 'tooted' })))
            setGuaranteesHeading(
              rows.find((row: any) => row.key === 'guarantees_heading')?.value || 'Meie garantii'
            )
            setGuaranteesDescription(
              rows.find((row: any) => row.key === 'guarantees_description')?.value ||
                'Pakume kõrge kvaliteeti ja usaldusväärset teenindust igale kliendile'
            )
          }
        }
      } catch (error) {
        console.error('Error fetching guarantees content:', error)
      } finally {
        setContentLoading(false)
      }
    }

    fetchGuarantees()
    fetchContent()
  }, [])

  return (
    <section className="mt-12 mb-10 md:mt-14 md:mb-12">
      <div className="rounded-3xl border border-line bg-canvas px-5 py-8 md:px-8 md:py-10">
        <p className="section-eyebrow">
          {isLocalizedMarket() ? getFiUi().catalog.guaranteesEyebrow : 'Usaldus'}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {guaranteesHeading || (isLocalizedMarket() ? getFiUi().catalog.guaranteesHeading : 'Meie garantii')}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
          {guaranteesDescription ||
            (isLocalizedMarket()
              ? getFiUi().catalog.guaranteesDescription
              : 'Pakume kõrge kvaliteeti ja usaldusväärset teenindust igale kliendile')}
        </p>

        {!loading && guarantees.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {guarantees.map((guarantee, index) => {
              const Icon = iconList[index % iconList.length]
              return (
                <div
                  key={guarantee.id}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-white/70 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink">{guarantee.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{guarantee.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default GuaranteesSection
