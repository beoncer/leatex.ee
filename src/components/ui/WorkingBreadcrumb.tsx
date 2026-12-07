'use client'

import Link from 'next/link'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { toRelativeHref } from '@/lib/site'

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
      <BreadcrumbSchema items={items} />
      <nav
        className={`mb-6 flex flex-wrap items-center gap-1 text-sm text-muted ${className}`}
        aria-label="Breadcrumb"
      >
        {items.map((item, index) => {
          const href = toRelativeHref(item.url)
          const isLast = index === items.length - 1
          return (
            <div key={`${item.url}-${index}`} className="flex items-center gap-1">
              {index > 0 && (
                <span className="mx-1 text-line" aria-hidden>
                  /
                </span>
              )}
              {isLast ? (
                <span className="font-medium text-ink" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={href} className="hover:text-accent">
                  {item.name}
                </Link>
              )}
            </div>
          )
        })}
      </nav>
    </>
  )
}
