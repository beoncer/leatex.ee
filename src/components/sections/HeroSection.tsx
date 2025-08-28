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
      <section className="relative h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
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
    <section className="relative h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="container-custom text-center relative z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          {content?.title || 'Paberkotid ja puuvillakotid sinu brändile!'}
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
          {content?.subtitle || 'Vali keskkonnasõbralikud paberkotid ja kvaliteetsed puuvillakotid, mis sobivad ideaalselt ärikingitusteks, poekottideks ja reklaamiks.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href={content?.cta_link || '/contact'} 
            className="btn-primary text-lg px-8 py-4"
          >
            {content?.cta_text || 'Küsi pakkumist'}
          </a>
          
          <a 
            href={content?.secondary_cta_link || '/tooted'} 
            className="btn-secondary text-lg px-8 py-4"
          >
            {content?.secondary_cta_text || 'Tutvu lähemalt'}
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
