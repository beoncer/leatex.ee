import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import PaperBagsClient from './PaperBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('paper-bags')
}

export default async function PaperBagsPage() {
  const data = await getCategoryPageData('paper_bag')
  const fi = isLocalizedMarket()
  const guides = fi ? getFiUi().knowledgeGuidesOnCategories : null

  return (
    <>
      <PaperBagsClient
        initialProducts={data.products}
        initialHeader={data.header}
        initialHeaderHighlight={data.headerHighlight}
        initialDescription={data.description}
      />
      <KnowledgeGuidesSection
        productHref="/paberkotid"
        title={guides?.paperTitle || 'Kasulikud nõuanded ja juhendid'}
        description={
          guides?.paperDescription ||
          'Loe, kuidas valida paberkoti suurust, sangasid, paberitüüpi ja trükilahendust.'
        }
      />
    </>
  )
}
