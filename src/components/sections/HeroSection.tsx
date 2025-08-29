'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

interface HeroContent {
  title: string
  subtitle: string
  cta_text: string
  cta_link: string
  secondary_cta_text: string
  secondary_cta_link: string
}

export default function HeroSection() {
  const [content, setContent] = useState<HeroContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchHeroContent() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // Fetch the actual content keys that exist in your database
        const { data: titleData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'homepage_title')
          .single()

        const { data: descData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'homepage_hero_description')
          .single()

        const { data: button1Data } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'homepage_hero_button1')
          .single()

        const { data: button2Data } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'homepage_hero_button2')
          .single()

        // Use the real content from your database
        setContent({
          title: titleData?.value || 'Paberkotid ja puuvillakotid sinu brändile!',
          subtitle: descData?.value || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
          cta_text: button1Data?.value || 'Küsi pakkumist',
          cta_link: '/contact',
          secondary_cta_text: button2Data?.value || 'Tutvu lähemalt',
          secondary_cta_link: '/tooted'
        })
      } catch (error) {
        console.error('Error in hero content fetch:', error)
        // Fallback content in Estonian
        setContent({
          title: 'Paberkotid ja puuvillakotid sinu brändile!',
          subtitle: 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.',
          cta_text: 'Küsi pakkumist',
          cta_link: '/contact',
          secondary_cta_text: 'Tutvu lähemalt',
          secondary_cta_link: '/tooted'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchHeroContent()
  }, [])

  if (loading) {
    return (
      <section className="relative h-screen bg-gradient-to-br from-[#f7f2f3] via-white to-[#f7f2f3] flex items-center justify-center">
        <div className="container-custom text-center">
          <div className="animate-pulse">
            <div className="h-16 bg-gray-300 rounded mb-6 max-w-4xl mx-auto"></div>
            <div className="h-8 bg-gray-300 rounded mb-8 max-w-2xl mx-auto"></div>
            <div className="h-12 bg-gray-300 rounded max-w-xs mx-auto"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
          <section className="relative h-screen bg-gradient-to-br from-[#f7f2f3] via-white to-[#f7f2f3] flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-16 h-16 sm:w-32 sm:h-32 bg-[#ea384c] rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-12 h-12 sm:w-24 sm:h-24 bg-[#d32f3f] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-20 h-20 sm:w-40 sm:h-40 bg-[#ea384c] rounded-full blur-3xl"></div>
        </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-1 sm:w-2 h-10 sm:h-20 bg-gradient-to-b from-[#ea384c] to-[#d32f3f] rounded-full opacity-60"></div>
      <div className="absolute top-20 right-16 w-8 sm:w-16 h-1 sm:h-2 bg-gradient-to-r from-[#ea384c] to-[#d32f3f] rounded-full opacity-60"></div>
      <div className="absolute bottom-32 right-10 w-1 sm:w-2 h-8 sm:h-16 bg-gradient-to-t from-[#d32f3f] to-[#ea384c] rounded-full opacity-60"></div>

      {/* Content */}
      <div className="container-custom text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#ea384c]/20 mb-6 sm:mb-8 shadow-lg mx-4 sm:mx-0">
          <span className="w-2 h-2 bg-[#ea384c] rounded-full mr-2 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-medium text-[#ea384c]">Keskkonnasõbralikud tooted</span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight gradient-text">
          {content?.title || 'Paberkotid ja puuvillakotid sinu brändile!'}
        </h1>
        
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mb-6 sm:mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0">
          {content?.subtitle || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8 px-4 sm:px-0">
          <a 
            href={content?.cta_link || '/contact'} 
            className="btn-primary text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
          >
            {content?.cta_text || 'Küsi pakkumist'}
          </a>
          
          <a 
            href={content?.secondary_cta_link || '/tooted'} 
            className="btn-secondary text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
          >
            {content?.secondary_cta_text || 'Tutvu lähemalt'}
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm text-gray-600 px-4 sm:px-0">
          <div className="flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea384c] mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Kiire tarne 3-4 päeva jooksul</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea384c] mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Tasuta ettevalmistus trükiks</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#ea384c] mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Parima hinna garantii</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-[#ea384c] rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-[#ea384c] rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
