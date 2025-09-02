import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import ShoeBagsClient from './ShoeBagsClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('shoebags');
}

export default function ShoeBagsPage() {
  return <ShoeBagsClient />
}
