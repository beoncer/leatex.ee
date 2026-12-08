import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import DrawstringBagsClient from './DrawstringBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'
import { getFiUi, isLocalizedMarket } from '@/lib/market'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('drawstring-bags')
}

export default async function DrawstringBagsPage() {
  const data = await getCategoryPageData('drawstring_bag')
  const fi = isLocalizedMarket()
  const guides = fi ? getFiUi().knowledgeGuidesOnCategories : null

  return (
    <>
      <DrawstringBagsClient
        initialProducts={data.products}
        initialHeader={data.header}
        initialHeaderHighlight={data.headerHighlight}
        initialDescription={data.description}
      />
      <KnowledgeGuidesSection
        productHref="/nooriga-kotid"
        title={guides?.drawstringTitle || 'Kasulikud nõuanded ja juhendid'}
        description={
          guides?.drawstringDescription ||
          'Praktilised nõuanded nööriga kottide materjalide, kasutusvõimaluste ja trüki kohta.'
        }
      />
    </>
  )
}
