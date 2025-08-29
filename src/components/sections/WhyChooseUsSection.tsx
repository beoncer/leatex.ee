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

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'check':
        return (
          <svg className="h-8 w-8 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'dollar':
        return (
          <svg className="h-8 w-8 text-[#d32f3f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
        )
      case 'users':
        return (
          <svg className="h-8 w-8 text-[#ea384c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        )
      default:
        return (
          <svg className="h-8 w-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
    }
  }

  if (loading) {
    return (
      <section className="section-padding bg-gradient-to-br from-[#f7f2f3] to-white">
        <div className="container-custom">
          <div className="animate-pulse">
            <div className="h-10 sm:h-12 bg-gray-300 rounded mb-3 sm:mb-4 max-w-2xl mx-auto"></div>
            <div className="h-5 sm:h-6 bg-gray-300 rounded mb-12 sm:mb-16 max-w-xl mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="text-center">
                  <div className="h-12 w-12 sm:h-16 sm:w-16 bg-gray-300 rounded-full mx-auto mb-3 sm:mb-4"></div>
                  <div className="h-5 sm:h-6 bg-gray-300 rounded mb-2 sm:mb-3"></div>
                  <div className="h-3 sm:h-4 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gradient-to-br from-[#f7f2f3] to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 sm:w-64 sm:h-64 bg-[#ea384c] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-96 sm:h-96 bg-[#d32f3f] rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-12 sm:mb-16">
                  <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-[#ea384c]/10 text-[#ea384c] rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
          <span className="w-2 h-2 bg-[#ea384c] rounded-full mr-2"></span>
          Meie eelised
        </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            {content?.title || 'Miks just meie'}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
            Pakume parimat kvaliteeti, konkurentsivõimelisi hindu ja personaalset teenindust
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {content?.features?.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 border border-gray-100 relative overflow-hidden">
                {/* Background accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#ea384c]/10 to-[#d32f3f]/10 rounded-full -translate-y-16 translate-x-16 opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#ea384c]/10 to-[#d32f3f]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {getIcon(feature.icon)}
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 text-center group-hover:text-[#ea384c] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-center">
                    {feature.description}
                  </p>
                </div>

                {/* Hover effect border */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#ea384c]/20 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16 px-4 sm:px-0">
          <div className="inline-flex flex-col sm:flex-row items-center px-4 sm:px-6 py-3 bg-white rounded-full shadow-lg border border-gray-200 gap-2 sm:gap-0">
            <span className="text-gray-600 mr-0 sm:mr-3 text-sm sm:text-base">Kas soovid rohkem teada?</span>
            <a href="/contact" className="btn-primary text-xs sm:text-sm px-3 sm:px-4 py-2">
              Võta ühendust
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
