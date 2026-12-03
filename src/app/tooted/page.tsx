import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getTootedPageData } from '@/lib/pageData'
import TootedClient from './TootedClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('products')
}

export default async function TootedPage() {
  const data = await getTootedPageData()
  return (
    <TootedClient
      initialPageContent={data.pageContent}
      initialCategories={data.categories}
      initialGuarantees={data.guarantees}
      initialBlogPosts={data.blogPosts}
    />
  )
}
