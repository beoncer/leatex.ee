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
      <section className="relative h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100 flex items-center justify-center">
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
    <section className="relative h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100 flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-green-500 rounded-full blur-3xl"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-2 h-20 bg-gradient-to-b from-green-400 to-blue-500 rounded-full opacity-60"></div>
      <div className="absolute top-20 right-16 w-16 h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-60"></div>
      <div className="absolute bottom-32 right-10 w-2 h-16 bg-gradient-to-t from-blue-400 to-green-500 rounded-full opacity-60"></div>

      {/* Content */}
      <div className="container-custom text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-green-200 mb-8 shadow-lg">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
          <span className="text-sm font-medium text-green-700">Keskkonnasõbralikud tooted</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight bg-gradient-to-r from-green-600 via-blue-600 to-green-700 bg-clip-text text-transparent">
          {content?.title || 'Paberkotid ja puuvillakotid sinu brändile!'}
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
          {content?.subtitle || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a 
            href={content?.cta_link || '/contact'} 
            className="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            {content?.cta_text || 'Küsi pakkumist'}
          </a>
          
          <a 
            href={content?.secondary_cta_link || '/tooted'} 
            className="btn-secondary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            {content?.secondary_cta_text || 'Tutvu lähemalt'}
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Kiire tarne 3-4 päeva jooksul</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Tasuta ettevalmistus trükiks</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Parima hinna garantii</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-green-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
