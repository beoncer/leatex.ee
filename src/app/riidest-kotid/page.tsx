import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import CottonBagsClient from './CottonBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('cotton-bags')
}

export default async function CottonBagsPage() {
  const data = await getCategoryPageData('cotton_bag')
  return (
    <>
      <CottonBagsClient
        initialProducts={data.products}
        initialHeader={data.header}
        initialHeaderHighlight={data.headerHighlight}
        initialDescription={data.description}
      />
      <KnowledgeGuidesSection
        productHref="/riidest-kotid"
        title="Kasulikud nõuanded ja juhendid"
        description="Loe, kuidas valida grammkaalu, trükki ja sobivat puuvillakotti oma brändile."
      />
    </>
  )
}
