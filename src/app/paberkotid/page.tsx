import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import PaperBagsClient from './PaperBagsClient'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata('paper-bags');
}

export default function PaperBagsPage() {
  return <PaperBagsClient />
}
