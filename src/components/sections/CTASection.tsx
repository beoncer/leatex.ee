'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

interface CTAContent {
  title: string
  subtitle: string
  cta_text: string
  cta_link: string
  secondary_cta_text: string
  secondary_cta_link: string
  contactInfo: {
    phone: string
    email: string
  }
}

export default function CTASection() {
  const [content, setContent] = useState<CTAContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCTAContent() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // Fetch the actual content keys that exist in your database
        const { data: titleData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'cta_title')
          .single()

        const { data: descData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'cta_description')
          .single()

        const { data: buttonTextData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'cta_button_text')
          .single()

        const { data: buttonLinkData } = await supabase
          .from('website_content')
          .select('link')
          .eq('key', 'cta_button_link')
          .single()

        // Fetch contact info
        const { data: phoneData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_phone')
          .single()

        const { data: emailData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_email')
          .single()

        // Use the real content from your database
        setContent({
          title: titleData?.value || 'Saa pakkumist ühe tööpäeva jooksul!',
          subtitle: descData?.value || 'Täida lühike päringuvorm ja anname sulle kiirelt personaalse hinna.',
          cta_text: buttonTextData?.value || 'Küsi hinnapakkumist',
          cta_link: buttonLinkData?.link || '/inquiry',
          secondary_cta_text: 'Vaata tooteid',
          secondary_cta_link: '/tooted',
          contactInfo: {
            phone: phoneData?.value || '+37259197172',
            email: emailData?.value || 'pavel@leatex.ee'
          }
        })
      } catch (error) {
        console.error('Error in CTA content fetch:', error)
        // Use fallback content in Estonian
        setContent({
          title: 'Saa pakkumist ühe tööpäeva jooksul!',
          subtitle: 'Täida lühike päringuvorm ja anname sulle kiirelt personaalse hinna.',
          cta_text: 'Küsi hinnapakkumist',
          cta_link: '/inquiry',
          secondary_cta_text: 'Vaata tooteid',
          secondary_cta_link: '/tooted',
          contactInfo: {
            phone: '+37259197172',
            email: 'pavel@leatex.ee'
          }
        })
      } finally {
        setLoading(false)
      }
    }

    fetchCTAContent()
  }, [])

  if (loading) {
    return (
      <section className="section-padding bg-gradient-to-br from-[#ea384c] via-[#d32f3f] to-[#b91c1c] relative overflow-hidden">
        <div className="container-custom">
          <div className="animate-pulse text-center">
            <div className="h-12 bg-[#ea384c] rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-[#ea384c] rounded mb-8 max-w-xl mx-auto"></div>
            <div className="h-12 bg-[#ea384c] rounded max-w-xs mx-auto"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gradient-to-br from-[#ea384c] via-[#d32f3f] to-[#b91c1c] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 sm:w-64 sm:h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-96 sm:h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-32 sm:h-32 bg-white rounded-full blur-3xl"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-1 h-16 sm:h-32 bg-gradient-to-b from-white/30 to-transparent rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-16 sm:w-32 h-1 bg-gradient-to-r from-transparent to-white/30 rounded-full"></div>
      <div className="absolute top-1/3 right-1/4 w-1 sm:w-2 h-8 sm:h-16 bg-gradient-to-t from-white/20 to-transparent rounded-full"></div>

      <div className="container-custom text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6 sm:mb-8 mx-4 sm:mx-0">
          <span className="w-2 h-2 bg-[#ea384c] rounded-full mr-2 animate-pulse"></span>
          <span className="text-xs sm:text-sm font-medium text-white">Kiire vastus</span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
          {content?.title || 'Saa pakkumist ühe tööpäeva jooksul!'}
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0">
          {content?.subtitle || 'Täida lühike päringuvorm ja anname sulle kiirelt personaalse hinna.'}
        </p>

        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 text-white px-4 sm:px-0">
          <div className="flex items-center">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full flex items-center justify-center mr-2">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#ea384c]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-medium text-sm sm:text-base">24h vastus</span>
          </div>
          <div className="flex items-center">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full flex items-center justify-center mr-2">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#ea384c]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-medium text-sm sm:text-base">Tasuta konsultatsioon</span>
          </div>
          <div className="flex items-center">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full flex items-center justify-center mr-2">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#ea384c]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-medium text-sm sm:text-base">Personaalne lähenemine</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-6 sm:mb-8 px-4 sm:px-0">
          <a 
            href={content?.cta_link || '/inquiry'} 
            className="bg-white text-[#ea384c] hover:bg-gray-50 font-semibold py-3 sm:py-4 md:py-5 px-6 sm:px-8 md:px-10 rounded-2xl transition-all duration-300 text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 w-full sm:w-auto"
          >
            {content?.cta_text || 'Küsi hinnapakkumist'}
          </a>
          
          <a 
            href={content?.secondary_cta_link || '/tooted'} 
            className="border-2 border-white text-white hover:bg-white hover:text-[#ea384c] font-semibold py-3 sm:py-4 md:py-5 px-6 sm:px-8 md:px-10 rounded-2xl transition-all duration-300 text-sm sm:text-base md:text-lg backdrop-blur-sm hover:shadow-lg transform hover:-translate-y-1 hover:scale-105 w-full sm:w-auto"
          >
            {content?.secondary_cta_text || 'Vaata tooteid'}
          </a>
        </div>

        {/* Additional Info */}
        <div className="text-center px-4 sm:px-0">
          <p className="text-white/80 text-xs sm:text-sm mb-3 sm:mb-4">
            Või võta meiega ühendust otse
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-white/80">
            <div className="flex items-center">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span className="text-xs sm:text-sm">{content?.contactInfo.email}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="text-xs sm:text-sm">{content?.contactInfo.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
