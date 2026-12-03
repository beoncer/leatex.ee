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
                   path === 'portfoolio' ? 'Portfoolio' :
                   path === 'privaatsus' ? 'Privaatsuspoliitika' :
                   path === 'ostutingimused' ? 'Ostutingimused' :
                   path.charAt(0).toUpperCase() + path.slice(1)

      return { href, label, isLast: index === paths.length - 1 }
    })

    return breadcrumbs
  }

  const breadcrumbs = generateBreadcrumbs()

  if (breadcrumbs.length === 0) return null

  return (
    <nav
      className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted"
      aria-label="Breadcrumb"
    >
      <Link href="/" className="hover:text-accent">
        Avaleht
      </Link>
      {breadcrumbs.map((breadcrumb) => (
        <div key={breadcrumb.href} className="flex items-center gap-1">
          <span className="mx-1 text-line" aria-hidden>/</span>
          {breadcrumb.isLast ? (
            <span className="font-medium text-ink" aria-current="page">
              {breadcrumb.label}
            </span>
          ) : (
            <Link href={breadcrumb.href} className="hover:text-accent">
              {breadcrumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
