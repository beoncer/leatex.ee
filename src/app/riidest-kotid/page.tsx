import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import CottonBagsClient from './CottonBagsClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('cotton-bags');
}

export default function CottonBagsPage() {
  return <CottonBagsClient />
}
