import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import DrawstringBagsClient from './DrawstringBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('drawstring-bags')
}

export default async function DrawstringBagsPage() {
  const data = await getCategoryPageData('drawstring_bag')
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
        title="Kasulikud nõuanded ja juhendid"
        description="Praktilised nõuanded nööriga kottide materjalide, kasutusvõimaluste ja trüki kohta."
      />
    </>
  )
}
