'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { createClient } from '@supabase/supabase-js'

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
  socialLinks: {
    facebook?: string
    linkedin?: string
    instagram?: string
  }
}

export default function Footer() {
  const [content, setContent] = useState<FooterContent | null>(null)
  const [loading, setLoading] = useState(true)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    async function fetchFooterContent() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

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
            address: addressData?.value || 'Tallinn, Eesti',
            phone: phoneData?.value || '+37259197172',
            email: emailData?.value || 'pavel@leatex.ee'
          },
          socialLinks: {
            facebook: 'https://facebook.com/leatex',
            linkedin: 'https://linkedin.com/company/leatex',
            instagram: 'https://instagram.com/leatex'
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
            address: 'Tallinn, Eesti',
            phone: '+37259197172',
            email: 'pavel@leatex.ee'
          },
          socialLinks: {
            facebook: 'https://facebook.com/leatex',
            linkedin: 'https://linkedin.com/company/leatex',
            instagram: 'https://instagram.com/leatex'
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
              {content?.logoUrl ? (
                <img 
                  src={content.logoUrl} 
                  alt={content.companyName}
                  className="w-10 h-10 object-contain"
                />
              ) : (
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">L</span>
                </div>
              )}
              <span className="text-2xl font-bold">{content?.companyName}</span>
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

            {/* Social Links */}
            <div className="flex space-x-4">
              {content?.socialLinks.facebook && (
                <a href={content.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              )}
              {content?.socialLinks.linkedin && (
                <a href={content.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              )}
              {content?.socialLinks.instagram && (
                <a href={content.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.928-.875-1.418-2.026-1.418-3.323s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.323z"/>
                  </svg>
                </a>
              )}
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
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privaatsuspoliitika
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Kasutustingimused
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
