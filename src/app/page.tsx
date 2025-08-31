import { Suspense } from 'react'
import { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection'
import ProductCategoriesSection from '@/components/sections/ProductCategoriesSection'
import FeaturedProductsSection from '@/components/sections/FeaturedProductsSection'
import CTASection from '@/components/sections/CTASection'
import { generatePageMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('home');
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<div className="h-screen bg-gray-100 animate-pulse" />}>
        <HeroSection />
      </Suspense>
      
      <Suspense fallback={<div className="section-padding bg-gray-50 animate-pulse" />}>
        <WhyChooseUsSection />
      </Suspense>
      
      <Suspense fallback={<div className="section-padding bg-white animate-pulse" />}>
        <ProductCategoriesSection />
      </Suspense>
      
      <Suspense fallback={<div className="section-padding bg-gray-50 animate-pulse" />}>
        <FeaturedProductsSection />
      </Suspense>
      
      <Suspense fallback={<div className="section-padding bg-blue-600 animate-pulse" />}>
        <CTASection />
      </Suspense>
    </main>
  )
}
