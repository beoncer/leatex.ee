import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import CottonBagsClient from './CottonBagsClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('cotton-bags')
}

export default async function CottonBagsPage() {
  const data = await getCategoryPageData('cotton_bag')
  return (
    <CottonBagsClient
      initialProducts={data.products}
      initialHeader={data.header}
      initialHeaderHighlight={data.headerHighlight}
      initialDescription={data.description}
    />
  )
}
