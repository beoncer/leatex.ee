'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

interface FooterContent {
  companyName: string
  companyDescription: string
  logoUrl: string
  quickLinks: Array<{
    name: string
    href: string
  }>
  services: Array<{
    name: string
    href: string
  }>
  contactInfo: {
    address: string
    phone: string
    email: string
  }
}

export default function Footer() {
  const [content, setContent] = useState<FooterContent | null>(null)
  const [loading, setLoading] = useState(true)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    async function fetchFooterContent() {
      try {

        // Fetch company info
        const { data: companyNameData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'company_name')
          .single()

        const { data: companyDescData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'footer_company_description')
          .single()

        const { data: logoData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'navbar_logo_url')
          .single()

        // Fetch contact info
        const { data: addressData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'footer_address')
          .single()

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
          companyName: companyNameData?.value || 'Leatex',
          companyDescription: companyDescData?.value || 'Kvaliteetsed trükiteenused ja pakendilahendused. Pakume professionaalset teenust ja kõrge kvaliteeti.',
          logoUrl: logoData?.value || '',
          quickLinks: [
            { name: 'Avaleht', href: '/' },
            { name: 'Tooted', href: '/tooted' },
            { name: 'Portfoolio', href: '/portfoolio' },
            { name: 'Meist', href: '/meist' },
            { name: 'Kontakt', href: '/kontakt' },
          ],
          services: [
            { name: 'Riidest kotid', href: '/riidest-kotid' },
            { name: 'Paberkotid', href: '/paberkotid' },
            { name: 'Nööriga kotid', href: '/nooriga-kotid' },
            { name: 'Sussikotid', href: '/sussikotid' },
          ],
          contactInfo: {
            address: addressData?.value || 'Kookon Tabasalu 1. Lillemäe tee 1, 76906, Rannamõisa küla, Harku vald',
            phone: phoneData?.value || '+37259197172',
            email: emailData?.value || 'pavel@leatex.ee'
          }
        })
      } catch (error) {
        console.error('Error in footer content fetch:', error)
        // Use fallback content in Estonian
        setContent({
          companyName: 'Leatex',
          companyDescription: 'Kvaliteetsed trükiteenused ja pakendilahendused. Pakume professionaalset teenust ja kõrge kvaliteeti.',
          logoUrl: '',
          quickLinks: [
            { name: 'Avaleht', href: '/' },
            { name: 'Tooted', href: '/tooted' },
            { name: 'Portfoolio', href: '/portfoolio' },
            { name: 'Meist', href: '/meist' },
            { name: 'Kontakt', href: '/kontakt' },
          ],
          services: [
            { name: 'Riidest kotid', href: '/riidest-kotid' },
            { name: 'Paberkotid', href: '/paberkotid' },
            { name: 'Nööriga kotid', href: '/nooriga-kotid' },
            { name: 'Sussikotid', href: '/sussikotid' },
          ],
          contactInfo: {
            address: 'Kookon Tabasalu 1. Lillemäe tee 1, 76906, Rannamõisa küla, Harku vald',
            phone: '+37259197172',
            email: 'pavel@leatex.ee'
          }
        })
      } finally {
        setLoading(false)
      }
    }

    fetchFooterContent()
  }, [])

  if (loading) {
    return (
      <footer className="bg-gray-900 text-white">
        <div className="container-custom py-16">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="h-10 w-32 bg-gray-700 rounded mb-6"></div>
                <div className="h-20 bg-gray-700 rounded mb-6"></div>
                <div className="h-6 w-24 bg-gray-700 rounded"></div>
              </div>
              <div className="h-32 bg-gray-700 rounded"></div>
              <div className="h-32 bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#ea384c]">
                Leatex<span className="text-white">.</span>
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              {content?.companyDescription}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <p className="text-gray-300 text-sm">{content?.contactInfo.address}</p>
              <p className="text-gray-300 text-sm">
                <a href={`tel:${content?.contactInfo.phone}`} className="hover:text-white transition-colors duration-200">
                  {content?.contactInfo.phone}
                </a>
              </p>
              <p className="text-gray-300 text-sm">
                <a href={`mailto:${content?.contactInfo.email}`} className="hover:text-white transition-colors duration-200">
                  {content?.contactInfo.email}
                </a>
              </p>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Kiirlingid</h3>
            <ul className="space-y-3">
              {content?.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Teenused</h3>
            <ul className="space-y-3">
              {content?.services.map((service, index) => (
                <li key={index}>
                  <Link href={service.href} className="text-gray-300 hover:text-white transition-colors duration-200">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} {content?.companyName}. Kõik õigused kaitstud.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privaatsus" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privaatsuspoliitika
              </Link>
              <Link href="/ostutingimused" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Ostutingimused
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
