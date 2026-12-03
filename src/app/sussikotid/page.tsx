import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { getCategoryPageData } from '@/lib/categoryData'
import ShoeBagsClient from './ShoeBagsClient'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('shoebags')
}

export default async function ShoeBagsPage() {
  const data = await getCategoryPageData('shoebag')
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
        title="Kasulikud nõuanded ja juhendid"
        description="Juhendid sussikottide valikuks koolidele, spordiklubidele ja üritustele."
      />
    </>
  )
}
