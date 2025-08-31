import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import PortfolioClient from './PortfolioClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('portfolio');
}

export default function PortfolioPage() {
  return <PortfolioClient />
}
