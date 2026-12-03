import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import PaperBagsClient from './PaperBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('paper-bags')
}

export default async function PaperBagsPage() {
  const data = await getCategoryPageData('paper_bag')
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
        title="Kasulikud nõuanded ja juhendid"
        description="Loe, kuidas valida paberkoti suurust, sangasid, paberitüüpi ja trükilahendust."
      />
    </>
  )
}
