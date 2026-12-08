'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { cmsValue, isLocalizedMarket } from '@/lib/market'

interface TopBarContent {
  leftText: string
  middleText: string
  openingHours: string
  email: string
  phone: string
}

export default function TopBar() {
  const [content, setContent] = useState<TopBarContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTopBarContent() {
      try {

        // Fetch the actual content keys that exist in your database
        const { data: leftTextData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_left_text')
          .single()

        const { data: middleTextData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_middle_text')
          .single()

        const { data: openingHoursData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_opening_hours')
          .single()

        const { data: emailData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_email')
          .single()

        const { data: phoneData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'topbar_phone')
          .single()

        const leftFallback = 'Tasuta ettevalmistus trükiks'
        const middleFallback = 'Tasuta tarne al.150 €+km tellimusest'
        const hoursFallback = 'E-R: 9:00 - 17:00'
        setContent({
          leftText: isLocalizedMarket()
            ? cmsValue('global', 'topbar_left_text', leftTextData?.value || leftFallback)
            : leftTextData?.value || leftFallback,
          middleText: isLocalizedMarket()
            ? cmsValue('global', 'topbar_middle_text', middleTextData?.value || middleFallback)
            : middleTextData?.value || middleFallback,
          openingHours: isLocalizedMarket()
            ? cmsValue('global', 'topbar_opening_hours', openingHoursData?.value || hoursFallback)
            : openingHoursData?.value || hoursFallback,
          email: emailData?.value || 'pavel@leatex.ee',
          phone: phoneData?.value || '+37259197172',
        })
      } catch (error) {
        console.error('Error in top bar content fetch:', error)
        // Use fallback content in Estonian
        setContent({
          leftText: 'Tasuta ettevalmistus trükiks',
          middleText: 'Tasuta tarne al.150 €+km tellimusest',
          openingHours: 'E-R: 9:00 - 17:00',
          email: 'pavel@leatex.ee',
          phone: '+37259197172'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchTopBarContent()
  }, [])

  if (loading) {
    return (
      <div className="bg-[#ea384c] text-white py-2">
        <div className="container-custom">
          <div className="flex justify-between items-center text-sm">
            <div className="animate-pulse">
              <div className="h-4 w-48 bg-[#d32f3f] rounded"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-4 w-32 bg-[#d32f3f] rounded"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-4 w-24 bg-[#d32f3f] rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#ea384c] text-white py-2">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-2 md:space-y-0">
          {/* Left side - Promotional text */}
          <div className="flex items-center space-x-4">
            <span>{content?.leftText}</span>
            <span className="hidden lg:inline">•</span>
            <span className="hidden lg:inline">{content?.middleText}</span>
          </div>

          {/* Right side - Contact info and hours */}
          <div className="flex items-center space-x-6">
            <span className="hidden md:inline">{content?.openingHours}</span>
            <a 
              href={`mailto:${content?.email}`}
              className="hover:text-white/80 transition-colors duration-200"
            >
              {content?.email}
            </a>
            <a 
              href={`tel:${content?.phone}`}
              className="hover:text-white/80 transition-colors duration-200"
            >
              {content?.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
