import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import CottonBagsClient from './CottonBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

// Always fetch products at request time (avoids empty prerender when build-time DB fails)
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('cotton-bags')
}

export default async function CottonBagsPage() {
  const data = await getCategoryPageData('cotton_bag')
  const fi = isLocalizedMarket()
  const guides = fi ? getFiUi().knowledgeGuidesOnCategories : null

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
        title={guides?.cottonTitle || 'Kasulikud nõuanded ja juhendid'}
        description={
          guides?.cottonDescription ||
          'Loe, kuidas valida grammkaalu, trükki ja sobivat puuvillakotti oma brändile.'
        }
      />
    </>
  )
}
