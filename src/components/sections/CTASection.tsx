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

        // Use the real content from your database
        setContent({
          title: titleData?.value || 'Saa pakkumist ühe tööpäeva jooksul!',
          subtitle: descData?.value || 'Täida lühike päringuvorm ja anname sulle kiirelt personaalse hinna.',
          cta_text: buttonTextData?.value || 'Küsi hinnapakkumist',
          cta_link: buttonLinkData?.link || '/inquiry',
          secondary_cta_text: 'Vaata tooteid',
          secondary_cta_link: '/tooted'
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
          secondary_cta_link: '/tooted'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchCTAContent()
  }, [])

  if (loading) {
    return (
      <section className="section-padding bg-blue-600">
        <div className="container-custom">
          <div className="animate-pulse text-center">
            <div className="h-12 bg-blue-400 rounded mb-4 max-w-2xl mx-auto"></div>
            <div className="h-6 bg-blue-400 rounded mb-8 max-w-xl mx-auto"></div>
            <div className="h-12 bg-blue-400 rounded max-w-xs mx-auto"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-blue-600">
      <div className="container-custom text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          {content?.title || 'Saa pakkumist ühe tööpäeva jooksul!'}
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
          {content?.subtitle || 'Täida lühike päringuvorm ja anname sulle kiirelt personaalse hinna.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href={content?.cta_link || '/inquiry'} 
            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
          >
            {content?.cta_text || 'Küsi hinnapakkumist'}
          </a>
          <a 
            href={content?.secondary_cta_link || '/tooted'} 
            className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
          >
            {content?.secondary_cta_text || 'Vaata tooteid'}
          </a>
        </div>
      </div>
    </section>
  )
}
