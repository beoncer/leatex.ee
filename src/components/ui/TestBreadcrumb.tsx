'use client'

import Link from 'next/link'

interface TestBreadcrumbItem {
  name: string
  url: string
}

interface TestBreadcrumbProps {
  items: TestBreadcrumbItem[]
}

export default function TestBreadcrumb({ items }: TestBreadcrumbProps) {
  return (
    <div className="bg-green-200 p-4 border-2 border-green-500">
      <div className="text-green-800 font-bold mb-2">TEST BREADCRUMB COMPONENT</div>
      <nav className="flex items-center space-x-2 text-sm">
        {items.map((item, index) => (
          <div key={item.url} className="flex items-center">
            {index > 0 && <span className="mx-2 text-gray-400">&gt;</span>}
            {index === items.length - 1 ? (
              <span className="text-gray-900 font-medium">{item.name}</span>
            ) : (
              <Link href={item.url.replace('https://www.leatex.ee', '')} className="hover:text-blue-600">
                {item.name}
              </Link>
            )}
          </div>
        ))}
      </nav>
    </div>
  )
}
