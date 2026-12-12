'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { cmsValue, isLocalizedMarket, marketPick } from '@/lib/market'

interface TopBarContent {
  leftText: string
  middleText: string
  openingHours: string
  email: string
  phone: string
}

const LEFT_FALLBACK = () =>
  marketPick(
    'Tasuta ettevalmistus trükiks',
    'Ilmainen painovalmistelu',
    'Fri tryckförberedelse',
    'Gratis trykforberedelse',
    'Kostenlose Druckvorbereitung',
    'Préparation d’impression gratuite',
    'Kostenlose Druckvorbereitung',
    'Gratis drukvoorbereiding'
  )

const MIDDLE_FALLBACK = () =>
  marketPick(
    'Tasuta tarne al.150 €+km tellimusest',
    'Ilmainen toimitus yli 150 € (alv 0 %) tilauksille',
    'Fri frakt från 150 € exkl. moms',
    'Gratis levering fra 150 € ekskl. moms',
    'Kostenlose Lieferung ab 150 € zzgl. MwSt.',
    'Livraison gratuite dès 150 € HT',
    'Kostenlose Lieferung ab 150 € zzgl. MwSt.',
    'Gratis levering vanaf 150 € excl. BTW'
  )

const HOURS_FALLBACK = () =>
  marketPick(
    'E-R: 9:00 - 17:00',
    'Ma–Pe: 9:00 – 17:00',
    'Mån–Fre: 9:00 – 17:00',
    'Man–fre: 9:00 – 17:00',
    'Mo–Fr: 9:00 – 17:00',
    'Lun–Ven : 9:00 – 17:00',
    'Mo–Fr: 9:00 – 17:00',
    'Ma–vr: 9:00 – 17:00'
  )

export default function TopBar() {
  const [content, setContent] = useState<TopBarContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTopBarContent() {
      const localized = isLocalizedMarket()
      try {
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

        setContent({
          leftText: localized
            ? cmsValue('global', 'topbar_left_text', '') || LEFT_FALLBACK()
            : leftTextData?.value || LEFT_FALLBACK(),
          middleText: localized
            ? cmsValue('global', 'topbar_middle_text', '') || MIDDLE_FALLBACK()
            : middleTextData?.value || MIDDLE_FALLBACK(),
          openingHours: localized
            ? cmsValue('global', 'topbar_opening_hours', '') || HOURS_FALLBACK()
            : openingHoursData?.value || HOURS_FALLBACK(),
          email: emailData?.value || 'pavel@leatex.ee',
          phone: phoneData?.value || '+37259197172',
        })
      } catch (error) {
        console.error('Error in top bar content fetch:', error)
        setContent({
          leftText: localized
            ? cmsValue('global', 'topbar_left_text', '') || LEFT_FALLBACK()
            : LEFT_FALLBACK(),
          middleText: localized
            ? cmsValue('global', 'topbar_middle_text', '') || MIDDLE_FALLBACK()
            : MIDDLE_FALLBACK(),
          openingHours: localized
            ? cmsValue('global', 'topbar_opening_hours', '') || HOURS_FALLBACK()
            : HOURS_FALLBACK(),
          email: 'pavel@leatex.ee',
          phone: '+37259197172',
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
