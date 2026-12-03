import { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import ProductCategoriesSection from '@/components/sections/ProductCategoriesSection'
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection'
import FeaturedProductsSection from '@/components/sections/FeaturedProductsSection'
import KnowledgeGuidesSection from '@/components/knowledge-base/KnowledgeGuidesSection'
import CTASection from '@/components/sections/CTASection'
import { generatePageMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('home')
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductCategoriesSection />
      <WhyChooseUsSection />
      <FeaturedProductsSection />
      <KnowledgeGuidesSection />
      <CTASection />
    </main>
  )
}
