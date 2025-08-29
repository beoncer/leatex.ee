'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Breadcrumb() {
  const pathname = usePathname()
  
  const generateBreadcrumbs = () => {
    const paths = pathname.split('/').filter(Boolean)
    const breadcrumbs = paths.map((path, index) => {
      const href = `/${paths.slice(0, index + 1).join('/')}`
      const label = path === 'tooted' ? 'Tooted' : 
                   path === 'riidest-kotid' ? 'Riidest kotid' :
                   path === 'paberkotid' ? 'Paberkotid' :
                   path === 'nooriga-kotid' ? 'Nööriga kotid' :
                   path === 'sussikotid' ? 'Sussikotid' :
                   path.charAt(0).toUpperCase() + path.slice(1)
      
      return { href, label, isLast: index === paths.length - 1 }
    })
    
    return breadcrumbs
  }

  const breadcrumbs = generateBreadcrumbs()

  if (breadcrumbs.length <= 1) return null

  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600">
      <Link href="/" className="hover:text-[#ea384c] transition-colors">
        Avaleht
      </Link>
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.href} className="flex items-center space-x-2">
          <span className="text-gray-400">/</span>
          {breadcrumb.isLast ? (
            <span className="text-gray-900 font-medium">{breadcrumb.label}</span>
          ) : (
            <Link 
              href={breadcrumb.href}
              className="hover:text-[#ea384c] transition-colors"
            >
              {breadcrumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
