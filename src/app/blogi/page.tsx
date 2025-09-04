import { Suspense } from 'react'
import { Metadata } from 'next'
import BlogListPage from '@/components/blog/BlogListPage'
import { getBlogContent } from '@/lib/blog'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const content = await getBlogContent()
    
    return {
      title: `${content.header} - Leatex`,
      description: content.description,
      keywords: 'blog, trükkimine, pakendid, brändimine, Estonia',
      openGraph: {
        title: `${content.header} - Leatex`,
        description: content.description,
        url: 'https://leatex.ee/blogi',
        siteName: 'Leatex',
        locale: 'et_EE',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${content.header} - Leatex`,
        description: content.description,
      },
    }
  } catch (error) {
    return {
      title: 'Blogi - Leatex',
      description: 'Uurige meie blogi, et saada teadmisi trükikvaliteedi, pakendidisaini ja brändimise kohta.',
    }
  }
}

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<div className="h-screen bg-gray-100 animate-pulse" />}>
        <BlogListPage />
      </Suspense>
    </main>
  )
}
