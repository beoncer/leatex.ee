'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { createClient } from '@supabase/supabase-js'

interface NavigationContent {
  logoUrl: string
  companyName: string
  navigationItems: Array<{
    name: string
    href: string
  }>
  ctaButtonText: string
  ctaButtonLink: string
}

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [content, setContent] = useState<NavigationContent | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNavigationContent() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        // Fetch logo and company name
        const { data: logoData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'navbar_logo_url')
          .single()

        const { data: companyNameData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'company_name')
          .single()

        // Fetch CTA button content
        const { data: ctaButtonData } = await supabase
          .from('website_content')
          .select('value')
          .eq('key', 'homepage_hero_button1')
          .single()

        // Use the real content from your database
        setContent({
          logoUrl: logoData?.value || '',
          companyName: companyNameData?.value || 'Leatex',
          navigationItems: [
            { name: 'Avaleht', href: '/' },
            { name: 'Tooted', href: '/tooted' },
            { name: 'Portfoolio', href: '/portfoolio' },
            { name: 'Meist', href: '/meist' },
            { name: 'Kontakt', href: '/kontakt' },
          ],
          ctaButtonText: ctaButtonData?.value || 'Küsi pakkumist',
          ctaButtonLink: '/inquiry'
        })
      } catch (error) {
        console.error('Error in navigation content fetch:', error)
        // Use fallback content in Estonian
        setContent({
          logoUrl: '',
          companyName: 'Leatex',
          navigationItems: [
            { name: 'Avaleht', href: '/' },
            { name: 'Tooted', href: '/tooted' },
            { name: 'Portfoolio', href: '/portfoolio' },
            { name: 'Meist', href: '/meist' },
            { name: 'Kontakt', href: '/kontakt' },
          ],
          ctaButtonText: 'Küsi pakkumist',
          ctaButtonLink: '/inquiry'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchNavigationContent()
  }, [])

  if (loading) {
    return (
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container-custom">
          <div className="flex justify-between items-center py-4">
            <div className="animate-pulse">
              <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-8 w-24 bg-gray-300 rounded"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-10 w-32 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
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
            <span className="text-2xl font-bold text-gray-900">{content?.companyName || 'Leatex'}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {content?.navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href={content?.ctaButtonLink || '/inquiry'}
              className="btn-primary"
            >
              {content?.ctaButtonText || 'Küsi pakkumist'}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors duration-200"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {content?.navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  href={content?.ctaButtonLink || '/inquiry'}
                  className="btn-primary w-full text-center block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {content?.ctaButtonText || 'Küsi pakkumist'}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
