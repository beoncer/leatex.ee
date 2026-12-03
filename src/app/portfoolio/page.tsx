import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getPortfolioPageData } from '@/lib/pageData'
import PortfolioClient from './PortfolioClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('portfolio')
}

export default async function PortfolioPage() {
  const data = await getPortfolioPageData()
  return (
    <PortfolioClient initialItems={data.items} initialPageContent={data.pageContent} />
  )
}
