'use client'

import Link from 'next/link'

interface BreadcrumbItem {
  name: string
  url: string
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[]
  className?: string
}

export default function SimpleBreadcrumb({ items = [], className = '' }: BreadcrumbProps) {
  console.log('SimpleBreadcrumb called with:', { items, itemsLength: items.length })

  if (items.length === 0) {
    console.log('No items provided, returning null')
    return null
  }

  console.log('Rendering breadcrumbs with', items.length, 'items')
  
  return (
    <nav className={`flex items-center space-x-2 text-sm text-gray-500 bg-yellow-200 p-3 border-2 border-yellow-400 ${className}`} aria-label="Breadcrumb">
      <div className="text-red-600 font-bold">DEBUG: </div>
      {items.map((item, index) => (
        <div key={item.url} className="flex items-center">
          {index > 0 && (
            <span className="mx-2 text-gray-400">&gt;</span>
          )}
          {index === items.length - 1 ? (
            <span className="text-gray-900 font-medium" aria-current="page">
              {item.name}
            </span>
          ) : (
            <Link 
              href={item.url.replace('https://leatex.ee', '')}
              className="hover:text-blue-600 transition-colors"
            >
              {item.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
