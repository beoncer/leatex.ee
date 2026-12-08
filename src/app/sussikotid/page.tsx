import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import ShoeBagsClient from './ShoeBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('shoebags')
}

export default async function ShoeBagsPage() {
  const data = await getCategoryPageData('shoebag')
  const fi = isLocalizedMarket()
  const guides = fi ? getFiUi().knowledgeGuidesOnCategories : null

  return (
    <>
      <ShoeBagsClient
        initialProducts={data.products}
        initialHeader={data.header}
        initialHeaderHighlight={data.headerHighlight}
        initialDescription={data.description}
      />
      <KnowledgeGuidesSection
        productHref="/sussikotid"
        title={guides?.shoeTitle || 'Kasulikud nõuanded ja juhendid'}
        description={
          guides?.shoeDescription ||
          'Juhendid sussikottide valikuks koolidele, spordiklubidele ja üritustele.'
        }
      />
    </>
  )
}
