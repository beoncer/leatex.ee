'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

interface WhyChooseUsContent {
  title: string
  features: Array<{
    title: string
    description: string
    icon: string
  }>
}

export default function WhyChooseUsSection() {
  const [content, setContent] = useState<WhyChooseUsContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchWhyChooseUsContent() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // Fetch the actual content keys that exist in your database
        const { data: titleData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_title')
          .single()

        const { data: feature1Title } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_1_title')
          .single()

        const { data: feature1Text } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_1_text')
          .single()

        const { data: feature2Title } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_2_title')
          .single()

        const { data: feature2Text } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_2_text')
          .single()

        const { data: feature3Title } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_3_title')
          .single()

        const { data: feature3Text } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'why_choose_us_3_text')
          .single()

        // Use the real content from your database
        setContent({
          title: titleData?.value || 'Miks just meie',
          features: [
            {
              title: feature1Title?.value || 'Kõrge kvaliteet ja kiire tarne',
              description: feature1Text?.value || 'Kasutame ainult kvaliteetseid materjale et tagada meie toodete vastupidavus ja esteetiline välimus.',
              icon: 'check'
            },
            {
              title: feature2Title?.value || 'Konkurentsivõimelised hinnad',
              description: feature2Text?.value || 'Pakume parimaid hindu säilitades samal ajal toote kõrge kvaliteedi ja klienditeeninduse.',
              icon: 'dollar'
            },
            {
              title: feature3Title?.value || 'Personaalne teenindus',
              description: feature3Text?.value || 'Iga klient on meile oluline. Pakume personaalset lähenemist ja professionaalset nõustamist.',
              icon: 'users'
            }
          ]
        })
      } catch (error) {
        console.error('Error in why choose us content fetch:', error)
        // Use fallback content in Estonian
        setContent({
          title: 'Miks just meie',
          features: [
            {
              title: 'Kõrge kvaliteet ja kiire tarne',
              description: 'Kasutame ainult kvaliteetseid materjale et tagada meie toodete vastupidavus ja esteetiline välimus.',
              icon: 'check'
            },
            {
              title: 'Konkurentsivõimelised hinnad',
              description: 'Pakume parimaid hindu säilitades samal ajal toote kõrge kvaliteedi ja klienditeeninduse.',
              icon: 'dollar'
            },
            {
              title: 'Personaalne teenindus',
              description: 'Iga klient on meile oluline. Pakume personaalset lähenemist ja professionaalset nõustamist.',
              icon: 'users'
            }
          ]
        })
      } finally {
        setLoading(false)
      }
    }

    fetchWhyChooseUsContent()
  }, [])

  if (loading) {
    return (
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-300 rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-gray-300 rounded mb-16 max-w-xl mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="text-center">
                  <div className="h-16 w-16 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <div className="h-6 bg-gray-300 rounded mb-3"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {content?.title || 'Miks just meie'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content?.features?.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
