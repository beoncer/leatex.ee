'use client'

import Link from 'next/link'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'

interface WorkingBreadcrumbItem {
  name: string
  url: string
}

interface WorkingBreadcrumbProps {
  items: WorkingBreadcrumbItem[]
  className?: string
}

export default function WorkingBreadcrumb({ items, className = '' }: WorkingBreadcrumbProps) {
  return (
    <>
      {/* Structured Data for SEO */}
      <BreadcrumbSchema items={items} />
      
      {/* Visual Breadcrumb Navigation */}
      <nav className={`flex items-center space-x-2 text-sm text-gray-500 py-2 ${className}`} aria-label="Breadcrumb">
        {items.map((item, index) => (
          <div key={item.url} className="flex items-center">
            {index > 0 && (
              <svg className="flex-shrink-0 h-4 w-4 text-gray-300 mx-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            )}
            {index === items.length - 1 ? (
              <span className="text-gray-900 font-medium" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link 
                href={item.url.replace('https://leatex.ee', '')}
                className="hover:text-[#ea384c] transition-colors"
              >
                {item.name}
              </Link>
            )}
          </div>
        ))}
      </nav>
    </>
  )
}
