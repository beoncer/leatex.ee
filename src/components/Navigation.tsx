'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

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
        const showBlog = process.env.NEXT_PUBLIC_SHOW_BLOG === 'true'
        
        const navigationItems = [
          { name: 'Avaleht', href: '/' },
          { name: 'Tooted', href: '/tooted' },
          ...(showBlog ? [{ name: 'Blogi', href: '/blogi' }] : []),
          { name: 'Portfoolio', href: '/portfoolio' },
          { name: 'Meist', href: '/meist' },
          { name: 'Kontakt', href: '/kontakt' },
        ]
        
        setContent({
          logoUrl: logoData?.value || '',
          companyName: companyNameData?.value || 'Leatex',
          navigationItems,
          ctaButtonText: ctaButtonData?.value || 'Küsi pakkumist',
          ctaButtonLink: '/kontakt'
        })
      } catch (error) {
        console.error('Error in navigation content fetch:', error)
        // Use fallback content in Estonian
        const showBlog = process.env.NEXT_PUBLIC_SHOW_BLOG === 'true'
        
        const fallbackNavigationItems = [
          { name: 'Avaleht', href: '/' },
          { name: 'Tooted', href: '/tooted' },
          ...(showBlog ? [{ name: 'Blogi', href: '/blogi' }] : []),
          { name: 'Portfoolio', href: '/portfoolio' },
          { name: 'Meist', href: '/meist' },
          { name: 'Kontakt', href: '/kontakt' },
        ]
        
        setContent({
          logoUrl: '',
          companyName: 'Leatex',
          navigationItems: fallbackNavigationItems,
          ctaButtonText: 'Küsi pakkumist',
          ctaButtonLink: '/kontakt'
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
        <div className="flex justify-between items-center py-3 md:py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#ea384c]">
              Leatex<span className="text-black">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {content?.navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-[#ea384c] font-medium transition-colors duration-200 text-sm xl:text-base whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block flex-shrink-0">
            <Link
              href={content?.ctaButtonLink || '/kontakt'}
              className="btn-primary text-sm xl:text-base px-4 xl:px-6 py-2 xl:py-3"
            >
              {content?.ctaButtonText || 'Küsi pakkumist'}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[#ea384c] hover:bg-gray-100 transition-colors duration-200 flex-shrink-0"
            aria-label="Toggle mobile menu"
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
          <div className="lg:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-3">
              {content?.navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-[#ea384c] font-medium transition-colors duration-200 py-3 px-2 rounded-lg hover:bg-gray-50 text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  href={content?.ctaButtonLink || '/kontakt'}
                  className="btn-primary w-full text-center block py-3 text-base"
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
